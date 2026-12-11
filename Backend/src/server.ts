import express, { type Request, type Response } from "express";

import { agendamentoServicosRouter } from "./routes/agenda-serv.routes.js";
import { agendamentosRouter } from "./routes/agendamento.routes.js";
import { assinaturasRouter } from "./routes/assinaturas.routes.js";
import { authRoutes }  from "./routes/auth.routes.js";
import { avaliacoesRouter } from "./routes/avaliacao.routes.js";
import { categoriasFinanceirasRouter } from "./routes/cat-financeira.routes.js";
import { clientesRouter } from "./routes/clientes.routes.js";
import { comodidadesRouter } from "./routes/comodidades.routes.js";
import { estabelecimentoRouter } from "./routes/estabelecimento.routes.js";
import { formasPagamentoRouter } from "./routes/form-paga.routes.js";
import { funcionariosRouter } from "./routes/funcionarios.routes.js";
import { horariosFuncionariosRouter } from "./routes/hora-func.routes.js";
import { itensVendaRouter } from "./routes/item-venda.routes.js";
import { marketingRouter } from "./routes/marketing.routes.js";
import { movimentacoesEstoqueRouter } from "./routes/mov-estoque.routes.js";
import { movimentacoesFinanceirasRouter } from "./routes/mov-financeira.routes.js";
import { pagamentosRouter } from "./routes/pagamentos.routes.js";
import { planosRouter } from "./routes/planos.routes.js";
import { presencasRouter } from "./routes/presencas.routes.js";
import { produtosRouter } from "./routes/produtos.routes.js";
import { reservasProdutosRouter } from "./routes/res-produto.routes.js";
import { servicosRouter } from "./routes/servicos.routes.js";
import { transferenciasRouter } from "./routes/transferencias.routes.js";
import { usuariosRouter } from "./routes/usuarios.routes.js";
import { vendasRouter } from "./routes/vendas.routes.js";
import cors from 'cors';

const app = express();
const port = 3000;

app.use(cors());

app.use(express.json());

// Autenticação e Usuários
app.use("/auth", authRoutes);
app.use("/usuarios", usuariosRouter);
app.use("/clientes", clientesRouter);
app.use("/funcionarios", funcionariosRouter);
app.use("/horarios-funcionarios", horariosFuncionariosRouter);
app.use("/presencas", presencasRouter);

// Estabelecimento e Serviços
app.use("/estabelecimento", estabelecimentoRouter);
app.use("/comodidades", comodidadesRouter);
app.use("/servicos", servicosRouter);
app.use("/agenda-servicos", agendamentoServicosRouter);
app.use("/agendamentos", agendamentosRouter);
app.use("/avaliacoes", avaliacoesRouter);

// Produtos e Estoque
app.use("/produtos", produtosRouter);
app.use("/reservas-produtos", reservasProdutosRouter);
app.use("/estoque", movimentacoesEstoqueRouter);

// Vendas e Financeiro
app.use("/vendas", vendasRouter);
app.use("/itens-venda", itensVendaRouter);
app.use("/pagamentos", pagamentosRouter);
app.use("/formas-pagamento", formasPagamentoRouter);
app.use("/financeiro", movimentacoesFinanceirasRouter);
app.use("/categorias-financeiras", categoriasFinanceirasRouter);
app.use("/transferencias", transferenciasRouter);

// Planos, Assinaturas e Marketing
app.use("/planos", planosRouter);
app.use("/assinaturas", assinaturasRouter);
app.use("/marketing", marketingRouter);

// Health Check
app.get("/health", (req: Request, res: Response) => {
  return res.json({
    status: "ok",
  });
});

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});