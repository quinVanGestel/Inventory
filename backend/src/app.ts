import express, { type Express, type Request, type Response } from 'express';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
    res.send('Hello Internet!');
});

app.listen(3000);

console.log("Hello VSC!");
