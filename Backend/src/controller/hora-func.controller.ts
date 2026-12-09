import { type Request, type Response } from "express";
import { horariosFuncionariosService } from "../services/hora-func.service.js";

class HorariosFuncionariosController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await horariosFuncionariosService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar horários" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await horariosFuncionariosService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar horário" });
    }
  }

  async getByFuncionario(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await horariosFuncionariosService.getByFuncionario(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar horários do funcionário" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const horario = await horariosFuncionariosService.create(request.body);
      return response.status(201).json(horario);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar horário" });
    }
  }

  async inativarHorario(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await horariosFuncionariosService.inativarHorario(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao inativar horário" });
    }
  }
}

export const horariosFuncionariosController = new HorariosFuncionariosController();