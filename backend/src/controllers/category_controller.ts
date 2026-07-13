import { Request, Response } from "express";

// GET /category
export function getCategories(req: Request, res: Response) {

  const { page, size } = req.query;

  return res.status(200).json({
    message: "Lista de categorias",
    page,
    size
  });

}

// GET /category/:id
export function getCategoryById(req: Request, res: Response) {

  return res.status(200).json({
    id: req.params.id
  });

}

// POST /category
export function createCategory(req: Request, res: Response) {

  return res.status(201).json(req.body);

}

// PUT /category/:id
export function updateCategory(req: Request, res: Response) {

  return res.status(200).json({
    id: req.params.id,
    ...req.body
  });

}

// DELETE /category/:id
export function deleteCategory(req: Request, res: Response) {

  return res.sendStatus(204);

}