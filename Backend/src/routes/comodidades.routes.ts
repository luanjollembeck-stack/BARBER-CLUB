import { Router } from "express";
import { estabelecimentoController } from "../controller/estabelecimento.controller.js";

export const estabelecimentoRouter = Router();

estabelecimentoRouter.get("/", estabelecimentoController.getAll);
estabelecimentoRouter.get("/:id", estabelecimentoController.getById);
estabelecimentoRouter.post("/", estabelecimentoController.post);
estabelecimentoRouter.patch("/:id", estabelecimentoController.update);