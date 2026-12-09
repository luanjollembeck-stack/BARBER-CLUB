import { type Request, type Response } from "express";
import { clientesService } from "../services/clientes.service.js";

class ClientesController {
  async getAll(request: Request, response: Response) {
    try {
      const clientes = await clientesService.getAll();
      return response.status(200).json(clientes);
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar clientes" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      const cliente = await clientesService.getById(request.params.id);
      return response.status(200).json(cliente);
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar cliente" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const cliente = await clientesService.create(request.body);
      return response.status(201).json(cliente);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar cliente" });
    }
  }

  async inativarCliente(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await clientesService.inativarCliente(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao inativar cliente" });
    }
  }
}

export const clientesController = new ClientesController();