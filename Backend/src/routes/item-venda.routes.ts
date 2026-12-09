import { Router } from "express";
import { itensVendaController } from "../controller/item-venda.controller.js";

export const itensVendaRouter = Router();

itensVendaRouter.get("/", itensVendaController.getAll);
itensVendaRouter.get("/:id", itensVendaController.getById);
itensVendaRouter.get("/venda/:id", itensVendaController.getByVenda);
itensVendaRouter.post("/", itensVendaController.post);
itensVendaRouter.delete("/:id", itensVendaController.delete);