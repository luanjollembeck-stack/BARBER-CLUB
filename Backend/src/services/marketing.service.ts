import { marketingRepository } from "../repository/marketing.repository.js";
import type { CriarMarketing } from "../types/marketing.types.js";

class MarketingService {
  async getAll() {
    return await marketingRepository.getAll();
  }

  async getById(id: string) {
    return await marketingRepository.getById(id);
  }

  async getDestaques() {
    return await marketingRepository.getDestaques();
  }

  async create(dados: CriarMarketing) {
    return await marketingRepository.create(dados);
  }

  async inativarMarketing(id: string) {
    return await marketingRepository.inativarMarketing(id);
  }
}

export const marketingService = new MarketingService();