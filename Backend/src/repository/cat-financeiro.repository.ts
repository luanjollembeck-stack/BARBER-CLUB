import { knex } from "../database/knex.js";
import type { CategoriaFinanceira, CriarCategoriaFinanceira } from "../types/cat-financeiro.types.js";

class CategoriasFinanceirasRepository {
  async getAll(): Promise<CategoriaFinanceira[]> {
    return await knex("categorias_financeiras").where({ ativo: true }).select("*");
  }

  async getById(id: string): Promise<CategoriaFinanceira[]> {
    return await knex("categorias_financeiras")
      .where({ id_categoria: id })
      .select("*");
  }

  async create(dados: CriarCategoriaFinanceira): Promise<CategoriaFinanceira> {
    const [categoria] = await knex("categorias_financeiras")
      .insert(dados)
      .returning("*");

    if (!categoria) throw new Error("O banco não retornou a categoria cadastrada");
    return categoria;
  }

  async inativarCategoria(id: string): Promise<boolean> {
    const quantidade = await knex("categorias_financeiras")
      .where({ id_categoria: id })
      .update({ ativo: false });

    return quantidade > 0;
  }
}

export const categoriasFinanceirasRepository = new CategoriasFinanceirasRepository();