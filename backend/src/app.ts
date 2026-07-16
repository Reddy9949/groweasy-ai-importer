import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json());

import importRoutes from './routes/import.routes';
import settingsRoutes from './routes/settings.routes';
import historyRoutes from './routes/history.routes';

app.get("/", (_req, res) => {
  res.json({
    success: true,
    application: "GrowEasy AI Importer API",
    status: "Running",
  });
});

app.use('/api/import', importRoutes);
app.use('/api', settingsRoutes);
app.use('/api', historyRoutes);

export default app;
