import { knex } from "../database/knex.js";
import type {
  ReservaProduto,
  CriarReservaProduto
} from "../types/res-produto.types.js";

class ReservasProdutosRepository {
  async getAll(): Promise<ReservaProduto[]> {
    return await knex("reservas_produtos").select("*");
  }

  async getById(id: string): Promise<ReservaProduto[]> {
    return await knex("reservas_produtos")
      .where({ id_reserva: id })
      .select("*");
  }

  async getByCliente(id: string): Promise<ReservaProduto[]> {
    return await knex("reservas_produtos").where({ id_cliente: id }).select("*");
  }

  async getByProduto(id: string) {
  return await knex("reservas_produtos")
    .where({ id_produto: id })
    .select("*");
}

  async create(dados: CriarReservaProduto): Promise<ReservaProduto> {
    const [reserva] = await knex("reservas_produtos")
      .insert(dados)
      .returning("*");

    if (!reserva) throw new Error("O banco não retornou a reserva cadastrada");
    return reserva;
  }

  async atualizarStatus(id: string, status: ReservaProduto["status"]): Promise<boolean> {
    const quantidade = await knex("reservas_produtos")
      .where({ id_reserva: id })
      .update({ status });

    return quantidade > 0;
  }
}

export const reservasProdutosRepository = new ReservasProdutosRepository();