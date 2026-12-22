/**
 * ReconnectingSocket
 *
 * A small wrapper around the browser WebSocket that:
 *   - reconnects automatically, waiting longer after each failure (backoff),
 *   - stops for good when the server says the user is not logged in,
 *   - retries immediately when the browser comes back online,
 *   - only hands well-formed JSON messages ({ type: string, ... }) to the app.
 */

// --- Public types ------------------------------------------------------------

export type SocketStatus =
	| "connecting"
	| "open"
	| "reconnecting"
	| "closed"
	| "unauthenticated";

export type SocketMessage = { type: string; [key: string]: unknown };

export type SocketOptions = {
	onMessage?: (message: SocketMessage) => void;
	onStatus?: (status: SocketStatus) => void;
};

// --- Constants ---------------------------------------------------------------

/**
 * Close code sent by the backend when the user is not logged in (mirrors HTTP 401).
 *
 * The server must ACCEPT the WebSocket upgrade, then close with this code.
 * If it answers the handshake with a plain HTTP 401 instead, the browser only
 * sees code 1006 (network error) and the client keeps retrying.
 */

export const CLOSE_UNAUTHENTICATED = 4401;

const CLOSE_NORMAL = 1000;

const RECONNECT_BASE_DELAY_MS = 1_000;
const RECONNECT_MAX_DELAY_MS = 30_000;

const STABLE_CONNECTION_MS = 5_000;

// --- Helpers -----------------------------------------------------------------

/** Builds a ws:// or wss:// URL on the current host, e.g. "/ws/chat". */
export function socketUrl(path: string): string {
	let protocol = "ws:";
	if (window.location.protocol === "https:")
		protocol = "wss:";

	return `${protocol}//${window.location.host}${path}`;
}

/** Returns the message if `raw` is a JSON string with a string `type`, else null. */
function parseMessage(raw: unknown): SocketMessage | null {
	if (typeof raw !== "string")
		return null;

	let data: unknown;
	try {
		data = JSON.parse(raw);
	} catch {
		return null;
	}

	const hasStringType =
		typeof data === "object" &&
		data !== null &&
		typeof (data as { type?: unknown }).type === "string";

	if (!hasStringType)
		return null;

	return data as SocketMessage;
}

/** Delay before reconnection attempt number `attempt` (0, 1, 2, ...). */
function reconnectDelay(attempt: number): number {
	const ceiling = Math.min(
		RECONNECT_BASE_DELAY_MS * 2 ** attempt,
		RECONNECT_MAX_DELAY_MS,
	);
	return ceiling / 2 + Math.random() * (ceiling / 2);
}

/** Removes our handlers so an old socket can no longer affect the instance. */
function detachHandlers(ws: WebSocket): void {
	ws.onopen = null;
	ws.onmessage = null;
	ws.onclose = null;
}

// --- ReconnectingSocket ------------------------------------------------------

export class ReconnectingSocket {
	private readonly url: string;
	private readonly options: SocketOptions;

	private ws: WebSocket | null = null;
	private currentStatus: SocketStatus = "connecting";
	private failedAttempts = 0;

	private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
	private stableTimer: ReturnType<typeof setTimeout> | null = null;

	constructor(path: string, options: SocketOptions = {}) {
		this.url = socketUrl(path);
		this.options = options;
		window.addEventListener("online", this.handleBackOnline);
		this.connect();
	}

	// -- Public API -----------------------------------------------------------

	get status(): SocketStatus {
		return this.currentStatus;
	}

	/**
	 * Sends a message as JSON.
	 * Returns false if the socket is not open: the message is then dropped.
	 */
	send(message: SocketMessage): boolean {
		const ws = this.ws;
		if (ws === null || ws.readyState !== WebSocket.OPEN)
			return false;

		ws.send(JSON.stringify(message));
		return true;
	}

	/** Closes the connection for good. Calling it more than once is harmless. */
	close(): void {
		if (this.isStopped())
			return;
		this.stop("closed");
	}

	// -- Connection lifecycle -------------------------------------------------

	private connect(): void {
		this.setStatus("connecting");

		const ws = new WebSocket(this.url);
		ws.onopen = () => this.handleOpen();
		ws.onmessage = (event) => this.handleMessage(event);
		ws.onclose = (event) => this.handleClose(event);
		this.ws = ws;
	}

	private handleOpen(): void {
		this.setStatus("open");
		this.stableTimer = setTimeout(() => {
			this.stableTimer = null;
			this.failedAttempts = 0;
		}, STABLE_CONNECTION_MS);
	}

	private handleMessage(event: MessageEvent): void {
		const message = parseMessage(event.data);
		if (message !== null)
			this.options.onMessage?.(message);
	}

	private handleClose(event: CloseEvent): void {
		this.ws = null;
		this.clearTimers();

		if (event.code === CLOSE_UNAUTHENTICATED) {
			this.stop("unauthenticated");
			return;
		}

		this.scheduleReconnect();
	}

	// -- Reconnection ---------------------------------------------------------

	private scheduleReconnect(): void {
		this.setStatus("reconnecting");

		const delay = reconnectDelay(this.failedAttempts);
		this.failedAttempts += 1;

		this.reconnectTimer = setTimeout(() => {
			this.reconnectTimer = null;
			this.connect();
		}, delay);
	}

	private readonly handleBackOnline = (): void => {
		const isWaitingToReconnect = this.reconnectTimer !== null;
		if (!isWaitingToReconnect)
			return;

		this.clearTimers();
		this.failedAttempts = 0;
		this.connect();
	};

	// -- Shutdown -------------------------------------------------------------

	private isStopped(): boolean {
		return this.currentStatus === "closed" || this.currentStatus === "unauthenticated";
	}

	private stop(finalStatus: "closed" | "unauthenticated"): void {
		this.clearTimers();
		window.removeEventListener("online", this.handleBackOnline);

		const ws = this.ws;
		this.ws = null;
		if (ws !== null) {
			detachHandlers(ws);
			ws.close(CLOSE_NORMAL);
		}

		this.setStatus(finalStatus);
	}

	// -- Small utilities ------------------------------------------------------

	private setStatus(status: SocketStatus): void {
		this.currentStatus = status;
		this.options.onStatus?.(status);
	}

	private clearTimers(): void {
		if (this.reconnectTimer !== null)
			clearTimeout(this.reconnectTimer);
		if (this.stableTimer !== null)
			clearTimeout(this.stableTimer);
		this.reconnectTimer = null;
		this.stableTimer = null;
	}
}
