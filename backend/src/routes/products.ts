import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {

  const category = req.query.category;

  if (category) {

    return res.json({
      message: "Produtos filtrados",
      category
    });

  }

  return res.json({
    message: "Lista de produtos"
  });

});

router.get("/:id", (req: Request, res: Response) => {

  const id = Number(req.params.id);

  if (id < 0) {

    return res.status(400).json({
      error: "ID inválido"
    });

  }

  return res.json({
    id
  });

});

export default router;