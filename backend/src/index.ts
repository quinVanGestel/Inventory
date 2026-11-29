import express, { type Express, type Request, type Response } from 'express';
import { db } from "./prisma/db.ts";

const HOST: string = String(process.env.HOST);
const PORT: number = Number(process.env.API_PORT);
const DB = db.orm.public;
const APP: Express = express();
APP.use(express.json());


APP.get("/api/test/items", async (_req, res) => {
  const items = await DB.AlbertHeijnItems.all();
  res.json(items);
});

APP.post("/api/test/items", async (req, res) => {
  const { ahId, name, description, shelfLifeDays } = req.body;

  if (
    typeof ahId !== "number" ||
    typeof name !== "string" ||
    typeof description !== "string" ||
    typeof shelfLifeDays !== "number"
  ) {
    res.status(400).json({ error: "Invalid item data" });
    return;
  }

  const item = await DB.AlbertHeijnItems.create({
    ahId,
    name,
    description,
    shelfLifeDays,
  });

  res.status(201).json(item);
});

APP.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

APP.get('/', (req: Request, res: Response) => {
  res.send('Hello Internet!');
});


const server = APP.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

function shutdown() {
  server.close(async () => {
    await db.close();
  });
}
process.on("SIGTERM", shutdown); // docker stop
process.on("SIGINT", shutdown); // Ctrl+C



console.log("Hello VSC!");
