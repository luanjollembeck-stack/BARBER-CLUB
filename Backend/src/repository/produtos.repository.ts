import { knex } from "../database/knex.js";
import type { Produto, CriarProduto } from "../types/produtos.types.js";

class ProdutosRepository {
  async getAll(): Promise<Produto[]> {
    return await knex("produtos").where({ ativo: true }).select("*");
  }

  async getById(id: string): Promise<Produto[]> {
    return await knex("produtos").where({ id_produto: id }).select("*");
  }

  async create(dados: CriarProduto): Promise<Produto> {
    const [produto] = await knex("produtos").insert(dados).returning("*");
    if (!produto) throw new Error("O banco não retornou o produto cadastrado");
    return produto;
  }

  async inativarProduto(id: string): Promise<boolean> {
    const quantidade = await knex("produtos")
      .where({ id_produto: id })
      .update({ ativo: false });

    return quantidade > 0;
  }
}

export const produtosRepository = new ProdutosRepository();