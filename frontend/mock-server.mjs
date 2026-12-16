
import http from "node:http";
import crypto from "node:crypto";

const PORT = 8000;

// Stockage temporaire des sessions
const sessions = new Map();

function getCookie(req, name) {
    const cookies = req.headers.cookie || "";

    const cookie = cookies
        .split(";")
        .map(c => c.trim())
        .find(c => c.startsWith(`${name}=`));

    return cookie ? cookie.substring(name.length + 1) : null;
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        let data = "";

        req.on("data", chunk => {
            data += chunk;
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(data));
            } catch (error) {
                reject(error);
            }
        });

        req.on("error", reject);
    });
}

function sendJSON(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {

    console.log(`${req.method} ${req.url}`);

    // 1. CSRF
    if (req.method === "GET" && req.url === "/api/auth/csrf/") {

        const csrfToken = crypto.randomBytes(32).toString("hex");

        res.setHeader("Set-Cookie",
            `csrftoken=${csrfToken}; Path=/; SameSite=Lax`
        );

        return sendJSON(res, 200, {
            message: "CSRF cookie created"
        });
    }

    // 2. LOGIN
    if (req.method === "POST" && req.url === "/api/auth/login/") {

        try {
            const csrfCookie = getCookie(req, "csrftoken");
            const csrfHeader = req.headers["x-csrftoken"];

            // Vérification CSRF
            if (!csrfCookie || csrfCookie !== csrfHeader) {
                return sendJSON(res, 403, {
                    error: "Invalid CSRF token"
                });
            }

            const body = await readBody(req);
            const { email, password } = body;

            // Identifiants de test
            if (email !== "test@test.com" || password !== "123456") {
                return sendJSON(res, 401, {
                    error: "Invalid credentials"
                });
            }

            // Création de la session
            const sessionId = crypto.randomBytes(32).toString("hex");

            sessions.set(sessionId, {
                email
            });

            // Cookie de session
            res.setHeader("Set-Cookie",
                `sessionid=${sessionId}; Path=/; HttpOnly; SameSite=Lax`
            );

            return sendJSON(res, 200, {
                message: "Login successful",
                email
            });

        } catch (error) {
            return sendJSON(res, 400, {
                error: "Invalid request body"
            });
        }
    }

    // 3. ROUTE INCONNUE
    return sendJSON(res, 404, {
        error: "Not found"
    });
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Mock backend listening on port ${PORT}`);
});
