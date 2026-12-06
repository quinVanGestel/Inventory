import express from "express"; // AI: Import Express to create the HTTP server.
import { db } from "./prisma/db.ts"; // AI: Import the Prisma database client.
import cors from "cors";

const app = express(); // AI: Create the Express application.
app.use(express.json()); // AI: Parse incoming JSON request bodies.
app.use(cors({ origin: "http://localhost:2012" }));

app.get("/", async (req, res) => { // AI: Handle GET requests to the root URL.
  const { total } = await db.orm.public.AlbertHeijnItems.aggregate((a) => ({ 
    total: a.count(), // AI: Return the count as the `total` field.
  }));

  let allTheItems = await db.orm.public.AlbertHeijnItems.all();

  if (total == 0) {
    res.json("No items have been added yet.");
    return;
  }

  res.json("here's the first one: " + allTheItems[0].name);
});

const PORT = Number(process.env.API_PORT) || 3000; // AI: Use the PORT environment variable, or default to 3000.

const server = app.listen(PORT, () => { // AI: Start listening for HTTP requests on the configured port.
  console.log(`Server is running on http://localhost:${PORT}`); // AI: Log the local server address.
});

function shutdown() { // AI: Gracefully close the server when it receives a shutdown signal.
  server.close(async () => { // AI: Wait for active HTTP connections to finish before closing the database.
    await db.close(); // AI: Close the database connection.
  });
}
process.on("SIGTERM", shutdown); // AI: Shut down cleanly when Docker sends SIGTERM.
process.on("SIGINT", shutdown); // AI: Shut down cleanly when interrupted, such as with Ctrl+C.