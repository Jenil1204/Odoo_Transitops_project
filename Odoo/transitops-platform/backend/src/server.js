import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import api from './routes/api.routes.js';
import { errorHandler, notFound } from './middleware/errors.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || 'http://localhost:5173' })); app.use(express.json({ limit: '1mb' })); app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'transitops-api' })); app.use('/api', api); app.use(notFound); app.use(errorHandler);
const port = Number(process.env.PORT || 5000); app.listen(port, () => console.log(`TransitOps API listening on :${port}`));
