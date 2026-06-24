import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import productsRoutes from './modules/products/products.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

app.use('/products', productsRoutes);

export default app;