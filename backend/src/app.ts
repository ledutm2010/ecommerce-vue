import express from "express";
import cors from "cors";

import productsRouter from "./routes/products";
import ordersRouter from "./routes/orders";

import categoryRouter from "./routes/category_router";
import productRouter from "./routes/product_router";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/products", productsRouter);
app.use("/orders", ordersRouter);

// NOVAS ROTAS
app.use("/category", categoryRouter);
app.use("/products", productRouter);

export default app;