
import http from "node:http";
import crypto from "node:crypto";

const PORT = 8000;

const server = http.createServer((req, res) => {

    console.log(`${req.method} ${req.url}`);

    if (req.method === "GET" && req.url === "/api/auth/csrf/") {

        const csrfToken = crypto.randomBytes(32).toString("hex");

        res.setHeader(
            "Set-Cookie",
            `csrftoken=${csrfToken}; Path=/; SameSite=Lax`
        );

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "CSRF cookie created"
        }));

        return;
    }

    res.writeHead(404, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        error: "Not found"
    }));
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Mock backend listening on port ${PORT}`);
});
