import { useEffect, useRef, useState } from "react";
import { ReconnectingSocket, type SocketStatus } from "../ws/socket";

const MAX_LINES = 20;

function WsTest() {
	const socketRef = useRef<ReconnectingSocket | null>(null);
	const [status, setStatus] = useState<SocketStatus>("connecting");
	const [lines, setLines] = useState<string[]>([]);

	useEffect(() => {
		const log = (line: string) =>
			setLines((prev) => [...prev.slice(-(MAX_LINES - 1)), `${new Date().toLocaleTimeString()} ${line}`]);

		const socket = new ReconnectingSocket("/ws/ping/", {
			onStatus: (next) => {
				setStatus(next);
				log(`status: ${next}`);
				if (next === "open")
					socketRef.current?.send({ type: "ping" });
			},
			onMessage: (message) => log(`message: ${JSON.stringify(message)}`),
		});
		socketRef.current = socket;

		return () => {
			socketRef.current = null;
			socket.close();
		};
	}, []);

	return (
		<div className="flex flex-col gap-4 p-4">
			<h1>WebSocket test</h1>
			<p>Status: <strong>{status}</strong></p>
			<button
				type="button"
				className="w-fit rounded-lg border px-4 py-2 disabled:opacity-50"
				disabled={status !== "open"}
				onClick={() => socketRef.current?.send({ type: "ping" })}
			>
				Ping
			</button>
			<ul className="font-mono text-sm">
				{lines.map((line, i) => (
					<li key={i}>{line}</li>
				))}
			</ul>
		</div>
	);
}

export default WsTest;
