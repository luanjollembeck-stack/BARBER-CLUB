import { type Request, type Response } from "express";
import { formasPagamentoService } from "../services/form-paga.service.js";

class FormasPagamentoController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await formasPagamentoService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar formas de pagamento" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await formasPagamentoService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar forma de pagamento" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const forma = await formasPagamentoService.create(request.body);
      return response.status(201).json(forma);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar forma de pagamento" });
    }
  }

  async inativar(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await formasPagamentoService.inativarFormaPagamento(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao inativar forma de pagamento" });
    }
  }
}

export const formasPagamentoController = new FormasPagamentoController();