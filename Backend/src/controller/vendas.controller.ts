import { type Request, type Response } from "express";
import { vendasService } from "../services/vendas.service.js";

class VendasController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await vendasService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar vendas" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await vendasService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar venda" });
    }
  }

  async getByCliente(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await vendasService.getByCliente(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar vendas do cliente" });
    }
  }

  async getByFuncionario( request: Request<{ id: string }>, response: Response) {
  try {
    const vendas = await vendasService.getByFuncionario(
      request.params.id
    );

    return response.status(200).json(vendas);
  } catch (error) {
    return response.status(500).json({
      message: "Erro ao buscar vendas do funcionário"
    });
  }
}

  async post(request: Request, response: Response) {
    try {
      const venda = await vendasService.create(request.body);
      return response.status(201).json(venda);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar venda" });
    }
  }

  async atualizarStatus(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await vendasService.atualizarStatus(
        request.params.id,
        request.body.status
      );
      return response.status(200).json(resultado);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao atualizar venda" });
    }
  }
}

export const vendasController = new VendasController();