import { Request, Response } from "express";

// GET /products
export function getProducts(req: Request, res: Response) {

  const { category } = req.query;

  return res.status(200).json({
    message: "Lista de produtos",
    category
  });

}

// POST /products
export function createProduct(req: Request, res: Response) {

  return res.status(201).json(req.body);

}

// PUT /products/:id
export function updateProduct(req: Request, res: Response) {

  return res.status(200).json({
    id: req.params.id,
    ...req.body
  });

}

// DELETE /products/:id
export function deleteProduct(req: Request, res: Response) {

  return res.sendStatus(204);

}