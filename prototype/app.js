import 'dotenv/config';

import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import { fileURLToPath } from 'url';
import { dirname } from 'path';


// Lidt testværk til at se om det virker
import sql from './backend/db.js';


import indexRouter from './routes/index.js';
import usersRouter from './routes/users.js';


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();


app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


app.use('/', indexRouter);
app.use('/users', usersRouter);


// Example: Get all users from a table
async function main() {
  const result = await sql`SELECT * FROM surgery_groups`;
  // ...rest of your code
  console.log(result);
}
main();


export default app;
