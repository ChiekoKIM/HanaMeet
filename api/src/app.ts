import "reflect-metadata"
import express, { type Express, type Request, type Response } from 'express';


// create and setup express app
const app: Express = express();
app.use(express.json())

// register routes
app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(3000);