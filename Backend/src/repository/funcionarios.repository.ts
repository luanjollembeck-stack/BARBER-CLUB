import { knex } from "../database/knex.js";
import type { Funcionario, CriarFuncionario } from "../types/funcionarios.types.js";

class FuncionariosRepository {
  async getAll(): Promise<Funcionario[]> {
    return await knex("funcionarios").where({ ativo: true }).select("*");
  }

  async getById(id: string): Promise<Funcionario[]> {
    return await knex("funcionarios").where({ id_funcionario: id }).select("*");
  }

  async create(dados: CriarFuncionario): Promise<Funcionario> {
    const [funcionario] = await knex("funcionarios").insert(dados).returning("*");
    if (!funcionario) throw new Error("O banco não retornou o funcionário cadastrado");
    return funcionario;
  }

  async inativarFuncionario(id: string): Promise<boolean> {
    const quantidade = await knex("funcionarios")
      .where({ id_funcionario: id })
      .update({ ativo: false });

    return quantidade > 0;
  }
}

export const funcionariosRepository = new FuncionariosRepository();