
import { knex } from "../database/knex.js";

class AuthRepository {
  async getByEmail(email: string) {
    return await knex("usuarios")
      .where({ email, ativo: true })
      .first();
  }

  async cadastro(dados: {
    nome: string;
    telefone: string;
    email: string;
    senha_hash: string;
    nivel_acesso: string;
    id_funcionario?: string;
  }) {
    return await knex.transaction(async (trx) => {
      let id_cliente: string | null = null;

      // Se for cliente, cria primeiro o registro na tabela clientes.
      if (dados.nivel_acesso === "cliente") {
        const [cliente] = await trx("clientes")
          .insert({
            nome: dados.nome,
            telefone: dados.telefone,
            email: dados.email,
          })
          .returning("id_cliente");

        if (!cliente) {
          throw new Error("Erro ao cadastrar cliente");
        }

        id_cliente = cliente.id_cliente;
      }

      // Depois cria o usuário associado ao cliente.
      const [usuario] = await trx("usuarios")
        .insert({
          email: dados.email,
          senha_hash: dados.senha_hash,
          nivel_acesso: dados.nivel_acesso,
          id_cliente,
          id_funcionario: dados.id_funcionario ?? null,
        })
        .returning([
          "id_usuario",
          "email",
          "nivel_acesso",
          "id_cliente",
          "id_funcionario",
        ]);

      if (!usuario) {
        throw new Error("Erro ao cadastrar usuário");
      }

      return usuario;
    });
  }
}

export const authRepository = new AuthRepository();
