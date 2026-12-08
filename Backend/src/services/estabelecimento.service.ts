import { estabelecimentoRepository } from "../repository/estabelecimento.repository.js";
import type { CriarEstabelecimento } from "../types/estabelecimento,types.js";

class EstabelecimentoService {
  async getAll() {
    return await estabelecimentoRepository.getAll();
  }

  async getById(id: string) {
    return await estabelecimentoRepository.getById(id);
  }

  async create(dados: CriarEstabelecimento) {
    return await estabelecimentoRepository.create(dados);
  }

  async update(id: string, dados: Partial<CriarEstabelecimento>) {
    return await estabelecimentoRepository.update(id, dados);
  }
}

export const estabelecimentoService = new EstabelecimentoService();