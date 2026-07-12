import { Router, Request, Response } from "express";

const router = Router();

router.post("/", (req: Request, res: Response) => {

  if (Object.keys(req.body).length === 0) {

    return res.status(400).json({
      error: "Body vazio"
    });

  }

  return res.status(201).json(req.body);

});

router.patch("/:id", (req: Request, res: Response) => {

  return res.json({

    id: req.params.id,

    status: req.body.status

  });

});

router.delete("/:id", (req: Request, res: Response) => {

  return res.sendStatus(204);

});

export default router;