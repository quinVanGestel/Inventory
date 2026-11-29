import express, { type Express, type Request, type Response } from 'express';

const app: Express = express();
app.use(express.json());

const port: number = Number(process.env.PORT ?? 3000);
const hostName: string = "localhost";
app.listen(port, hostName, () => {
  console.log(`API listening on port ${port}`);
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get('/', (req: Request, res: Response) => {
    res.send('Hello Internet!');
});


console.log("Hello VSC!");
