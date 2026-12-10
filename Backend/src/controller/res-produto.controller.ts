import { type Request, type Response } from "express";
import { reservasProdutosService } from "../services/res-produto.service.js";

class ReservasProdutosController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await reservasProdutosService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar reservas" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await reservasProdutosService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar reserva" });
    }
  }

  async getByCliente(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await reservasProdutosService.getByCliente(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar reservas do cliente" });
    }
  }

  async getByProduto( request: Request<{ id: string }>, response: Response ) {
  try {
    const reservas = await reservasProdutosService.getByProduto( request.params.id );

    return response.status(200).json(reservas);
  } catch (error) {
    return response.status(500).json({
      message: "Erro ao buscar reservas do produto"
    });
  }
}

  async post(request: Request, response: Response) {
    try {
      const reserva = await reservasProdutosService.create(request.body);
      return response.status(201).json(reserva);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao criar reserva" });
    }
  }

  async atualizarStatus(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await reservasProdutosService.atualizarStatus(
        request.params.id,
        request.body.status
      );
      return response.status(200).json(resultado);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao atualizar reserva" });
    }
  }
}

export const reservasProdutosController = new ReservasProdutosController();