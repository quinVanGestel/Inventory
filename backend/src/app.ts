import express, { type Express, type Request, type Response } from 'express';
import { db } from "./prisma/db.ts";

const host: string = String(process.env.HOST);
const port: number = Number(process.env.API_PORT);
const database = db.orm.public;
const app: Express = express();
app.use(express.json());


app.get("/api/test/items", async (_req, res) => {
  const items = await database.AlbertHeijnItems.all();
  res.json(items);
});

app.post("/api/test/items", async (req, res) => {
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

  const item = await database.AlbertHeijnItems.create({
    ahId,
    name,
    description,
    shelfLifeDays,
  });

  res.status(201).json(item);
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, host, () => {
  console.log("API listening on http://"+host.toString()+":"+port.toString());
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get('/', (req: Request, res: Response) => {
  res.send('Hello Internet!');
});

console.log("Hello VSC!");
