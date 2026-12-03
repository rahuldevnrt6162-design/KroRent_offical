import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import swaggerUi from 'swagger-ui-express';
import { corsOptions } from './config/cors';
import { swaggerDocument } from './config/swagger';
import apiRoutes from './routes';
import { errorHandler } from './middlewares/error.middleware';

const app = express();

// Security and standard middlewares (CSP disabled for Swagger UI inline scripts & styles)
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: false,
  })
);
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Static uploads directory
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'UP',
    brand: 'KroRent',
    tagline: 'Everything You Need in One Place',
    docs: '/api-docs',
    timestamp: new Date().toISOString(),
  });
});

// Swagger OpenAPI documentation endpoints
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  customSiteTitle: 'KroRent API Documentation',
  customCss: '.swagger-ui .topbar { background-color: #0f172a; } .swagger-ui .topbar .topbar-wrapper a span { color: #3b82f6; font-weight: 800; }',
}));

// Serve raw swagger JSON
app.get('/api-docs.json', (_req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerDocument);
});

// Convenience redirect /docs -> /api-docs
app.get('/docs', (_req, res) => {
  res.redirect('/api-docs');
});

// Mount all v1 API routes
app.use('/api/v1', apiRoutes);

// 404 handler for unknown routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint '${req.originalUrl}' not found on KroRent server. See /api-docs for documentation.`,
  });
});

// Central Error Handler
app.use(errorHandler);

export default app;
