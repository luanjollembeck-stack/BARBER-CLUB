import { type Request, type Response } from "express";
import { marketingService } from "../services/marketing.service.js";

class MarketingController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await marketingService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar conteúdos de marketing" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await marketingService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar conteúdo" });
    }
  }

  async getDestaques(request: Request, response: Response) {
    try {
      return response.status(200).json(await marketingService.getDestaques());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar destaques" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const marketing = await marketingService.create(request.body);
      return response.status(201).json(marketing);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar conteúdo" });
    }
  }

  async inativar(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await marketingService.inativarMarketing(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao inativar conteúdo" });
    }
  }
}

export const marketingController = new MarketingController();