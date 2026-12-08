import { type Request, type Response } from "express";
import { produtosService } from "../services/produtos.service.js";

class ProdutosController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await produtosService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar produtos" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await produtosService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar produto" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const produto = await produtosService.create(request.body);
      return response.status(201).json(produto);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar produto" });
    }
  }

  async inativar(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await produtosService.inativarProduto(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao inativar produto" });
    }
  }
}

export const produtosController = new ProdutosController();