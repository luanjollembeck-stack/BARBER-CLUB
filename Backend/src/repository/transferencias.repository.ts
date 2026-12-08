import { knex } from "../database/knex.js";
import type { Transferencia, CriarTransferencia } from "../types/transferencia.types.js";

class TransferenciasRepository {
  async getAll(): Promise<Transferencia[]> {
    return await knex("transferencias").select("*");
  }

  async getById(id: string): Promise<Transferencia[]> {
    return await knex("transferencias")
      .where({ id_transferencia: id })
      .select("*");
  }

  async create(dados: CriarTransferencia): Promise<Transferencia> {
    const [transferencia] = await knex("transferencias")
      .insert(dados)
      .returning("*");

    if (!transferencia) throw new Error("O banco não retornou a transferência cadastrada");
    return transferencia;
  }

  async delete(id: string): Promise<boolean> {
    const quantidade = await knex("transferencias")
      .where({ id_transferencia: id })
      .delete();

    return quantidade > 0;
  }
}

export const transferenciasRepository = new TransferenciasRepository();