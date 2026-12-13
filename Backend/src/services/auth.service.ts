import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";

import { authRepository } from "../repository/auth.repository.js";
import type { LoginUsuario, AuthPayload } from "../types/auth.types.js";

class AuthService {
    async login(dados: LoginUsuario) {
        const usuario = await authRepository.getByEmail(dados.email);

        if (!usuario) {
            throw new Error("E-mail ou senha incorretos");
        }

        const senhaValida = await bcrypt.compare(
            dados.senha,
            usuario.senha_hash
        );

        if (!senhaValida) {
            throw new Error("E-mail ou senha incorretos");
        }

        const JWT_SECRET = process.env.JWT_SECRET;

        if (!JWT_SECRET) {
            throw new Error("Chave JWT não encontrada");
        }

        const payload: AuthPayload = {
            id_usuario: usuario.id_usuario,
            email: usuario.email,
            nivel_acesso: usuario.nivel_acesso
        };

        const token = jwt.sign(payload, JWT_SECRET, {
            expiresIn: "1d"
        });

        return {
            usuario: {
                id_usuario: usuario.id_usuario,
                email: usuario.email,
                nivel_acesso: usuario.nivel_acesso
            },
            token
        };
    }


    async cadastro(dados: {
        email: string;
        senha: string;
        tipoUsuario: "cliente" | "barbeiro";
        id_cliente?: string;
        id_funcionario?: string;
    }) {
        const usuarioExistente = await authRepository.getByEmail(
            dados.email
        );

        if (usuarioExistente) {
            throw new Error("E-mail já cadastrado");
        }

        if (
            dados.tipoUsuario !== "cliente" &&
            dados.tipoUsuario !== "barbeiro"
        ) {
            throw new Error("Tipo de usuário inválido");
        }

        const BCRYPT_SALT = Number(process.env.BCRYPT_SALT);

        if (
            !Number.isInteger(BCRYPT_SALT) ||
            BCRYPT_SALT < 10 ||
            BCRYPT_SALT > 15
        ) {
            throw new Error("BCRYPT_SALT inválido");
        }

        const senha_hash = await bcrypt.hash(
            dados.senha,
            BCRYPT_SALT
        );

        return await authRepository.cadastro({
            email: dados.email,
            senha_hash,
            nivel_acesso: dados.tipoUsuario,

            ...(dados.tipoUsuario === "cliente" && dados.id_cliente
                ? { id_cliente: dados.id_cliente }
                : {}),

            ...(dados.tipoUsuario === "barbeiro" && dados.id_funcionario
                ? { id_funcionario: dados.id_funcionario }
                : {})
        });
    }
}

export const authService = new AuthService();