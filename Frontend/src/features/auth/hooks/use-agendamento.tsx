
import { useEffect, useMemo, useState } from "react";

import { agendamentoService } from "../services/agendamento.service";

import type { Servico } from "../types/servicos.types";

import type {
  Barbeiro,
  CriarAgendamento,
} from "../types/agendamento.types";

const CHAVE_CARRINHO = "barber-club-carrinho";

export function useAgendamento() {
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [barbeiros, setBarbeiros] = useState<Barbeiro[]>([]);
  const [selecionados, setSelecionados] = useState<Servico[]>([]);

  const [carrinhoCarregado, setCarrinhoCarregado] = useState(false);

  const [idFuncionario, setIdFuncionario] = useState("");
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  // Recupera o carrinho salvo
  useEffect(() => {
    try {
      const carrinhoSalvo = sessionStorage.getItem(CHAVE_CARRINHO);

      if (carrinhoSalvo) {
        const dados: unknown = JSON.parse(carrinhoSalvo);

        if (Array.isArray(dados)) {
          setSelecionados(dados as Servico[]);
        }
      }
    } catch {
      sessionStorage.removeItem(CHAVE_CARRINHO);
    } finally {
      setCarrinhoCarregado(true);
    }
  }, []);

  // Salva o carrinho
  useEffect(() => {
    if (!carrinhoCarregado) return;

    sessionStorage.setItem(
      CHAVE_CARRINHO,
      JSON.stringify(selecionados)
    );
  }, [selecionados, carrinhoCarregado]);

  // Carrega serviços
  async function carregarServicos() {
    try {
      setCarregando(true);
      setErro("");

      const dados = await agendamentoService.getServicos();
      setServicos(dados);
    } catch {
      setErro("Não foi possível carregar os serviços.");
    } finally {
      setCarregando(false);
    }
  }

  // Carrega barbeiros
  async function carregarBarbeiros() {
    try {
      setErro("");

      const dados = await agendamentoService.getBarbeiros();
      setBarbeiros(dados);
    } catch {
      setErro("Não foi possível carregar os barbeiros.");
    }
  }

  // Adiciona serviço ao carrinho
  function adicionarServico(servico: Servico) {
    setSelecionados((atual) => {
      if (
        atual.some(
          (item) => item.id_servico === servico.id_servico
        )
      ) {
        return atual;
      }

      return [...atual, servico];
    });
  }

  // Remove serviço do carrinho
  function removerServico(id: string) {
    setSelecionados((atual) =>
      atual.filter((item) => item.id_servico !== id)
    );
  }

  // Limpa carrinho
  function limparCarrinho() {
    setSelecionados([]);
    sessionStorage.removeItem(CHAVE_CARRINHO);
  }

  // Calcula o valor total
  const total = useMemo(
    () =>
      selecionados.reduce(
        (soma, servico) => soma + Number(servico.preco),
        0
      ),
    [selecionados]
  );

  // Confirma agendamento
  async function confirmarAgendamento() {
    try {
      setErro("");
      setSucesso("");

      if (!selecionados.length) {
        setErro("Adicione pelo menos um serviço.");
        return false;
      }

      if (!idFuncionario || !data || !horario) {
        setErro("Escolha o barbeiro, a data e o horário.");
        return false;
      }

      const hoje = new Date();

      const dataHoje = [
        hoje.getFullYear(),
        String(hoje.getMonth() + 1).padStart(2, "0"),
        String(hoje.getDate()).padStart(2, "0"),
      ].join("-");

      if (data < dataHoje) {
        setErro("Escolha uma data válida.");
        return false;
      }

      const agora =
        `${String(hoje.getHours()).padStart(2, "0")}:` +
        `${String(hoje.getMinutes()).padStart(2, "0")}`;

      if (data === dataHoje && horario <= agora) {
        setErro("Escolha um horário futuro.");
        return false;
      }

      const dados: CriarAgendamento = {
        servicos: selecionados.map(
          (servico) => servico.id_servico
        ),
        id_funcionario: idFuncionario,
        data_agendamento: data,
        hora_inicio: horario,
        observacoes,
      };

      setCarregando(true);

      await agendamentoService.criar(dados);

      limparCarrinho();

      setSucesso("Agendamento confirmado com sucesso!");

      return true;
    } catch (error: any) {
      setErro(
        error.response?.data?.mensagem ||
        error.response?.data?.error ||
        "Não foi possível realizar o agendamento."
      );

      return false;
    } finally {
      setCarregando(false);
    }
  }

  return {
    servicos,
    barbeiros,
    selecionados,
    idFuncionario,
    data,
    horario,
    observacoes,
    carregando,
    erro,
    sucesso,
    total,
    carrinhoCarregado,

    setIdFuncionario,
    setData,
    setHorario,
    setObservacoes,

    carregarServicos,
    carregarBarbeiros,
    adicionarServico,
    removerServico,
    limparCarrinho,
    confirmarAgendamento,
  };
}
