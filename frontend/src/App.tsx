import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "@/contexts/auth-context";
import { AppLayout } from "@/layouts/app-layout";
import { Skeleton } from "@/components/ui/skeleton";

const LoginPage = lazy(() => import("@/pages/login-page"));
const DashboardPage = lazy(() => import("@/pages/dashboard-page"));
const CrmPage = lazy(() => import("@/pages/crm-page"));
const ClientsPage = lazy(() => import("@/pages/clients-page"));
const ProspectingPage = lazy(() => import("@/pages/prospecting-page"));
const CustomerPortalPage = lazy(() => import("@/pages/customer-portal-page"));
const ProductsPage = lazy(() => import("@/pages/products-page"));
const ProjectsPage = lazy(() => import("@/pages/projects-page"));
const PartnersPage = lazy(() => import("@/pages/partners-page"));
const MessagesPage = lazy(() => import("@/pages/messages-page"));
const CalendarPage = lazy(() => import("@/pages/calendar-page"));
const TasksPage = lazy(() => import("@/pages/tasks-page"));
const CalculatorPage = lazy(() => import("@/pages/calculator-page"));
const ReportsPage = lazy(() => import("@/pages/reports-page"));
const SettingsPage = lazy(() => import("@/pages/settings-page"));
const UsersPage = lazy(() => import("@/pages/users-page"));
const BackupRestorePage = lazy(() => import("@/pages/backup-restore-page"));
const SystemMonitorPage = lazy(() => import("@/pages/system-monitor-page"));
const TechnicalSupportPage = lazy(() => import("@/pages/technical-support-page"));

function Loading() { return <div className="p-8"><Skeleton className="h-80" /></div>; }

export default function App() {
  const { session } = useAuth();
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={session ? <AppLayout /> : <Navigate to="/login" replace />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/crm-comercial" element={<CrmPage />} />
          <Route path="/clientes" element={<ClientsPage />} />
          <Route path="/clientes-ativos" element={<ClientsPage />} />
          <Route path="/possiveis-clientes" element={<ClientsPage status="PROSPECT" />} />
          <Route path="/captacao" element={<ProspectingPage />} />
          <Route path="/portal-cliente" element={<CustomerPortalPage />} />
          <Route path="/produtos" element={<ProductsPage />} />
          <Route path="/projetos" element={<ProjectsPage />} />
          <Route path="/parceiros" element={<PartnersPage />} />
          <Route path="/mensagens" element={<MessagesPage />} />
          <Route path="/agenda" element={<CalendarPage />} />
          <Route path="/tarefas" element={<TasksPage />} />
          <Route path="/calculadora" element={<CalculatorPage />} />
          <Route path="/relatorios" element={<ReportsPage />} />
          <Route path="/usuarios" element={<UsersPage />} />
          <Route path="/backup" element={<Navigate to="/backup-restauracao" replace />} />
          <Route path="/backups" element={<Navigate to="/backup-restauracao" replace />} />
          <Route path="/backup-e-restauracao" element={<Navigate to="/backup-restauracao" replace />} />
          <Route path="/backup-restauracao" element={<BackupRestorePage />} />
          <Route path="/monitoramento" element={<SystemMonitorPage />} />
          <Route path="/atendimento" element={<TechnicalSupportPage />} />
          <Route path="/atendimento/abrir" element={<TechnicalSupportPage />} />
          <Route path="/atendimento/meus" element={<TechnicalSupportPage />} />
          <Route path="/atendimento/central" element={<TechnicalSupportPage />} />
          <Route path="/atendimento/fila" element={<TechnicalSupportPage />} />
          <Route path="/atendimento/base" element={<TechnicalSupportPage />} />
          <Route path="/atendimento/relatorios" element={<TechnicalSupportPage />} />
          <Route path="/atendimento/configuracoes" element={<TechnicalSupportPage />} />
          <Route path="/configuracoes" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
