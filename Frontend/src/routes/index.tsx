import { BrowserRouter, Route, Routes as RouterRoutes } from "react-router-dom";

import { CadastroPage, LoginPage } from "../features/auth/";
import { PrivateRoute } from "./private-route";
import PlanosPage from "../features/auth/pages/planosPage";
import ServicosPage from "../features/auth/pages/servicosPage";

export const Routes = () => {
  return (
    <BrowserRouter>
      <RouterRoutes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<CadastroPage />} />
        <Route path="/planos" element={<PlanosPage />} />
        <Route path="/servicos" element={<ServicosPage />} />

        <Route element={<PrivateRoute />}>
          <Route path="/" element={<LoginPage />} />
        </Route>
      </RouterRoutes>
    </BrowserRouter>
  );
};
