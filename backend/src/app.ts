import express from "express";
import cors from "cors";

import authRouter from "./routes/AuthRouter";
import userRouter from "./routes/UserRouter";
import categoryRouter from "./routes/CategoryRouter";
import productRouter from "./routes/ProductRouter";

import { loggerMiddleware } from "./middleware/LoggerMiddleware";
import { errorMiddleware } from "./middleware/ErrorMiddleware";

const app = express();

app.use(cors());

app.use(loggerMiddleware);

app.use(express.json());

// Públicas
app.use(authRouter);

// Usuários
app.use("/users", userRouter);

// Categorias
app.use("/categories", categoryRouter);

// Produtos
app.use("/products", productRouter);

app.use(errorMiddleware);

export default app;