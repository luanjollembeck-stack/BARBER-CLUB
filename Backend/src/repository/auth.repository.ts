import { knex } from "../database/knex.js";

class AuthRepository {
    async getByEmail(email: string) {
        return await knex("usuarios").where({ email, ativo: true }).first();
    }

    async create(dados: {
        email: string;
        senha_hash: string;
        nivel_acesso: string;
        id_cliente?: string;
        id_funcionario?: string;
    }) {
        const [usuario] = await knex("usuarios")
            .insert(dados)
            .returning([
                "id_usuario",
                "email",
                "nivel_acesso",
                "id_cliente",
                "id_funcionario"
            ]);

        if (!usuario) {
            throw new Error("Erro ao cadastrar usuário");
        }

        return usuario;
    }
}

export const authRepository = new AuthRepository();