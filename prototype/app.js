import 'dotenv/config';

import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import { fileURLToPath } from 'url';
import { dirname } from 'path';


import searchRoute from './routes/search.js';
import commentsRoute from './routes/routeComments.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();


app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Serve static HTML pages BEFORE static middleware
app.get('/',         (req, res) => res.sendFile('hub.html',     { root: path.join(__dirname, 'public') }));
app.get('/clinical', (req, res) => res.sendFile('index.html',   { root: path.join(__dirname, 'public') }));
app.get('/patient',  (req, res) => res.sendFile('patient.html', { root: path.join(__dirname, 'public') }));

app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api/search', searchRoute);
app.use('/api/comments', commentsRoute);

// 404 handler (optional)
app.use((req, res) => {
	res.status(404).send('Page not found');
});

export default app;
