import { Request, Response, NextFunction } from "express";

export function errorMiddleware(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {

  console.error("==========================================");
  console.error("ERRO:", err.name);
  console.error("MENSAGEM:", err.message);
  console.error(err.stack);
  console.error("==========================================");

  if (res.headersSent) {
    next(err);
    return;
  }

  if (
    err.message.includes("não encontrada") ||
    err.message.includes("inválido")
  ) {

    res.status(400).json({
      message: err.message
    });

    return;
  }

  res.status(500).json({

    message: "Erro interno do servidor.",

    error: err.name,

    details: err.message,

    stack:
      process.env.NODE_ENV === "development"
        ? err.stack
        : undefined

  });

}