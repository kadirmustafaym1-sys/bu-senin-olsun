import { lazy, Suspense } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { AppProvider } from "./state/AppContext";
import { ToastStack, LinkButton } from "./components/UI";
import AppLayout from "./components/AppLayout";
import Landing from "./pages/Landing";
import Onboarding from "./pages/Onboarding";
import Home from "./pages/Home";
import MapPage from "./pages/MapPage";
import Missions from "./pages/Missions";
import Hunts from "./pages/Hunts";
import HuntDetail from "./pages/HuntDetail";
import MissionDetail from "./pages/MissionDetail";
import Campaign from "./pages/Campaign";
const Scan = lazy(() => import("./pages/Scan"));
import Rewards from "./pages/Rewards";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";
import Partner from "./pages/Partner";
const PartnerDashboard = lazy(() => import("./pages/PartnerDashboard"));
import Legal from "./pages/Legal";

function RouteFallback() {
  return (
    <div className="route-fallback">
      <span className="route-fallback__star">★</span>
      <span>Yükleniyor…</span>
    </div>
  );
}

function NotFound() {
  return (
    <div className="not-found">
      <span className="not-found__star">★</span>
      <span className="eyebrow">404 · KAYIP İZ</span>
      <h1>Bu sokak haritada yok.</h1>
      <p>Aradığın sayfa taşınmış veya hiç var olmamış olabilir.</p>
      <div>
        <LinkButton to="/" variant="primary" size="md">Ana sayfaya dön</LinkButton>
        <LinkButton to="/app" variant="secondary" size="md">Oyuna dön</LinkButton>
      </div>
    </div>
  );
}

export default function App() {
  const basename = import.meta.env.BASE_URL === "/" ? undefined : import.meta.env.BASE_URL.replace(/\/$/, "");
  return (
    <BrowserRouter basename={basename}>
      <AppProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/basla" element={<Onboarding />} />
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="harita" element={<MapPage />} />
            <Route path="gorevler" element={<Missions />} />
            <Route path="hazine" element={<Hunts />} />
            <Route path="hazine/:id" element={<HuntDetail />} />
            <Route path="gorev/:id" element={<MissionDetail />} />
            <Route path="kampanya" element={<Campaign />} />
            <Route path="tara" element={<Suspense fallback={<RouteFallback />}><Scan /></Suspense>} />
            <Route path="oduller" element={<Rewards />} />
            <Route path="liderlik" element={<Leaderboard />} />
            <Route path="profil" element={<Profile />} />
          </Route>
          <Route path="/isletme" element={<Partner />} />
          <Route path="/isletme/panel" element={<Suspense fallback={<RouteFallback />}><PartnerDashboard /></Suspense>} />
          <Route path="/yasal" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ToastStack />
      </AppProvider>
    </BrowserRouter>
  );
}
