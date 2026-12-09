import { Router } from "express";
import { marketingController } from "../controller/marketing.controller.js";

export const marketingRouter = Router();

marketingRouter.get("/", marketingController.getAll);
marketingRouter.get("/:id", marketingController.getById);
marketingRouter.post("/", marketingController.post);
marketingRouter.patch("/:id/inativar", marketingController.inativar);