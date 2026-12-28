import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { TratamentosPage } from './pages/TratamentosPage';
import { ClinicaPage } from './pages/ClinicaPage';
import { AgendarPage } from './pages/AgendarPage';
import { PrivacidadePage } from './pages/PrivacidadePage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="tratamentos" element={<TratamentosPage />} />
          <Route path="clinica" element={<ClinicaPage />} />
          <Route path="agendar" element={<AgendarPage />} />
          <Route path="privacidade" element={<PrivacidadePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
