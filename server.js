const http = require("http");
const resourceService = require("./services/ResourceService");

const PORT = 3000;

// read json from request body
function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk.toString();
        });
        req.on("end", () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (err) {
                reject(new Error("Invalid JSON body"));
            }
        });
        req.on("error", reject);
    });
}

// send json response
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data, null, 2));
}

const server = http.createServer(async (req, res) => {
    const { method, url } = req;

    try {

        // GET /resources - returns all resources
        if (method === "GET" && url === "/resources") {
            const resources = resourceService.getAllResources();

            const result = resources.map((r) => ({
                id: r.id,
                name: r.name,
                capacity: r.capacity,
                firstHourPrice: r.firstHourPrice,
                additionalHourPrice: r.additionalHourPrice,
                activeUsers: r.activeUsages.length,
                availableSlots: r.capacity - r.activeUsages.length,
            }));

            return sendJSON(res, 200, { success: true, resources: result });
        }

        // POST /start - start usage for a user
        if (method === "POST" && url === "/start") {
            const body = await parseBody(req);
            const { resourceId, userId } = body;

            if (!resourceId || !userId) {
                return sendJSON(res, 400, {
                    success: false,
                    message: "resourceId and userId are required",
                });
            }

            const result = resourceService.startUsage(Number(resourceId), String(userId));
            return sendJSON(res, result.success ? 200 : 400, result);
        }

        // POST /stop - stop usage and get bill
        if (method === "POST" && url === "/stop") {
            const body = await parseBody(req);
            const { resourceId, userId } = body;

            if (!resourceId || !userId) {
                return sendJSON(res, 400, {
                    success: false,
                    message: "resourceId and userId are required",
                });
            }

            const result = resourceService.stopUsage(Number(resourceId), String(userId));
            return sendJSON(res, result.success ? 200 : 400, result);
        }

        // route not found
        return sendJSON(res, 404, {
            success: false,
            message: "Route not found. Use: GET /resources | POST /start | POST /stop",
        });

    } catch (err) {
        return sendJSON(res, 500, {
            success: false,
            message: err.message || "Internal server error",
        });
    }
});

server.listen(PORT, () => {
    console.log("=================================================");
    console.log("  Resource Usage & Billing System - API Server  ");
    console.log("=================================================");
    console.log(`  Server running at: http://localhost:${PORT}`);
    console.log("");
    console.log("  Available Endpoints:");
    console.log("  GET  /resources   -> List all resources");
    console.log("  POST /start       -> Start resource usage");
    console.log("  POST /stop        -> Stop usage & get bill");
    console.log("=================================================");
});