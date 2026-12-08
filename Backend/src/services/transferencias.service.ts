import { transferenciasRepository } from "../repository/transferencias.repository.js";
import type { CriarTransferencia } from "../types/transferencia.types.js";

class TransferenciasService {
  async getAll() {
    return await transferenciasRepository.getAll();
  }

  async getById(id: string) {
    return await transferenciasRepository.getById(id);
  }

  async create(dados: CriarTransferencia) {
    return await transferenciasRepository.create(dados);
  }

  async delete(id: string) {
    return await transferenciasRepository.delete(id);
  }
}

export const transferenciasService = new TransferenciasService();