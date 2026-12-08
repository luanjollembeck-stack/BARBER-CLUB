import { type Request, type Response } from "express";
import { pagamentosService } from "../services/pagamento.service.js";

class PagamentosController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await pagamentosService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar pagamentos" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await pagamentosService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar pagamento" });
    }
  }

  async getByVenda(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await pagamentosService.getByVenda(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar pagamentos da venda" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const pagamento = await pagamentosService.create(request.body);
      return response.status(201).json(pagamento);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao registrar pagamento" });
    }
  }

  async atualizarStatus(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await pagamentosService.atualizarStatus(
        request.params.id,
        request.body.status
      );
      return response.status(200).json(resultado);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao atualizar pagamento" });
    }
  }
}

export const pagamentosController = new PagamentosController();