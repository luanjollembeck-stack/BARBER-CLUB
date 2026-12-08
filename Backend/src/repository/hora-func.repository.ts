import { knex } from "../database/knex.js";
import type { HorarioFuncionario,CriarHorarioFuncionario } from "../types/hora-func.types.js";

class HorariosFuncionariosRepository {
  async getAll(): Promise<HorarioFuncionario[]> {
    return await knex("horarios_funcionarios")
      .where({ ativo: true })
      .select("*");
  }

  async getById(id: string): Promise<HorarioFuncionario[]> {
    return await knex("horarios_funcionarios")
      .where({ id_horario: id })
      .select("*");
  }

  async getByFuncionario(id: string): Promise<HorarioFuncionario[]> {
    return await knex("horarios_funcionarios")
      .where({ id_funcionario: id, ativo: true })
      .select("*");
  }

  async create(dados: CriarHorarioFuncionario): Promise<HorarioFuncionario> {
    const [horario] = await knex("horarios_funcionarios")
      .insert(dados)
      .returning("*");

    if (!horario) throw new Error("O banco não retornou o horário cadastrado");
    return horario;
  }

  async inativarHorario(id: string): Promise<boolean> {
    const quantidade = await knex("horarios_funcionarios")
      .where({ id_horario: id })
      .update({ ativo: false });

    return quantidade > 0;
  }
}

export const horariosFuncionariosRepository = new HorariosFuncionariosRepository();