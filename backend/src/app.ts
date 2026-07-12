import express from "express";
import cors from "cors";

import { logger } from "./middleware/logger";

import productRoutes from "./routes/products";
import orderRoutes from "./routes/orders";

const app = express();

app.use(cors());

app.use(express.json());

app.use(logger);

app.use("/products", productRoutes);

app.use("/orders", orderRoutes);

export default app;