import { Router } from "express";
import { horariosFuncionariosController } from "../controller/hora-func.controller.js";

export const horariosFuncionariosRouter = Router();

horariosFuncionariosRouter.get("/", horariosFuncionariosController.getAll);
horariosFuncionariosRouter.get("/:id", horariosFuncionariosController.getById);
horariosFuncionariosRouter.get("/funcionario/:id", horariosFuncionariosController.getByFuncionario);
horariosFuncionariosRouter.post("/", horariosFuncionariosController.post);
horariosFuncionariosRouter.patch("/:id/inativar", horariosFuncionariosController.inativarHorario);