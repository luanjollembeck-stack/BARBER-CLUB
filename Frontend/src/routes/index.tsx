import { BrowserRouter, Route, Routes as RouterRoutes } from "react-router-dom";

import { CadastroPage, LoginPage } from "../features/auth/";
import { PrivateRoute } from "./private-route";

import PlanosPage from "../features/auth/pages/planosPage";
import ServicosPage from "../features/auth/pages/servicosPage";
import AgendamentoPage from "../features/auth/pages/agendamentoPage";
import AgendamentoSucessoPage from "../features/auth/pages/agendaSucesPage";
import BarbeiroDashboard from "../features/auth/pages/barbeiroDashboardPage";

export const Routes = () => {
  return (
    <BrowserRouter>
      <RouterRoutes>
        {/* Rotas públicas */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<CadastroPage />} />
        <Route path="/planos" element={<PlanosPage />} />
        <Route path="/servicos" element={<ServicosPage />} />
        <Route path="/barbeiro" element={<BarbeiroDashboard />} />

        {/* Rotas privadas */}
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<LoginPage />} />

          {/* Área do cliente */}
          <Route path="/agendamento" element={<AgendamentoPage />} />
          <Route path="/agendamento/sucesso" element={<AgendamentoSucessoPage />} />
        </Route>
      </RouterRoutes>
    </BrowserRouter>
  );
};