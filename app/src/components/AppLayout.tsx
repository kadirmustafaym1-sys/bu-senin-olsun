import React, { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Building2,
  Gem,
  Compass,
  Gift,
  Map,
  Search,
  Target,
  Trophy,
  User,
  X,
  ChevronRight,
  CheckCheck,
} from "lucide-react";
import { Logo, StarMark, Avatar } from "./UI";
import { GameBackground } from "./GameArt";
import { useApp } from "../state/AppContext";
import { notifications } from "../data/mock";

const navItems = [
  { to: "/app", label: "Keşfet", icon: Compass, end: true },
  { to: "/app/hazine", label: "Hazine", icon: Gem },
  { to: "/app/harita", label: "Harita", icon: Map },
  { to: "/app/gorevler", label: "Görevler", icon: Target },
  { to: "/app/oduller", label: "Ödüller", icon: Gift },
  { to: "/app/liderlik", label: "Liderlik", icon: Trophy },
  { to: "/app/profil", label: "Profil", icon: User },
];

const bottomItems = navItems.filter((i) => ["/app", "/app/hazine", "/app/harita", "/app/oduller", "/app/profil"].includes(i.to));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function AppLayout() {
  const { name, points, notificationsRead, markNotificationsRead, level, levelProgress } = useApp();
  const [panelOpen, setPanelOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const isHuntDetail = /^\/app\/hazine\/.+/.test(location.pathname);
  const panelRef = useRef<HTMLDivElement>(null);

  const unread = notifications.filter((n) => !notificationsRead.includes(n.id)).length;
  const initials = useMemo(
    () =>
      name
        .split(" ")
        .filter(Boolean)
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "GZ",
    [name],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanelOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/app/gorevler?q=${encodeURIComponent(q)}` : "/app/gorevler");
    setQuery("");
  };

  return (
    <div className="app-shell game-theme">
      <GameBackground />
      <ScrollToTop />
      <aside className="side-nav">
        <div className="side-nav__brand">
          <Logo />
        </div>

        <nav className="side-nav__links" aria-label="Ana menü">
          <span className="side-nav__label">OYUN</span>
          {navItems.slice(0, 6).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `side-link ${isActive ? "is-active" : ""}`}
            >
              <item.icon size={19} />
              <span>{item.label}</span>
              {item.to === "/app/oduller" && <span className="side-link__dot" />}
            </NavLink>
          ))}
          <span className="side-nav__label side-nav__label--spaced">HESAP</span>
          <NavLink
            to="/app/profil"
            className={({ isActive }) => `side-link ${isActive ? "is-active" : ""}`}
          >
            <User size={19} />
            <span>Profil</span>
          </NavLink>
          <NavLink to="/isletme/panel" className={({ isActive }) => `side-link ${isActive ? "is-active" : ""}`}>
            <Building2 size={19} />
            <span>Marka Paneli</span>
          </NavLink>
        </nav>

        <div className="side-nav__card">
          <div className="side-nav__card-top">
            <span className="level-dot">Lv {level}</span>
            <SparkleMark />
          </div>
          <strong>{points.toLocaleString("tr-TR")} puan</strong>
          <span>Kayseri'de keşfe devam et.</span>
          <div className="side-nav__xp"><span style={{ width: `${levelProgress}%` }} /></div>
          <NavLink to="/app/gorevler" className="side-nav__card-link">
            Görevleri gör <ChevronRight size={14} />
          </NavLink>
        </div>

        <div className="side-nav__foot">
          <NavLink to="/isletme" className="side-nav__mini">
            Markanız için <ChevronRight size={13} />
          </NavLink>
          <small>© 2026 Bu Senin Olsun</small>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar__left">
            <div className="topbar__mobile-logo">
              <Logo compact />
            </div>
            <div className="topbar__location">
              <span className="live-dot" />
              <span>Kayseri</span>
              <span className="topbar__location-sub">· 38.72°K 35.49°D</span>
            </div>
          </div>

          <form className="topbar__search" onSubmit={submitSearch}>
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Görev, mekân veya marka ara"
              aria-label="Ara"
            />
            <kbd>↵</kbd>
          </form>

          <div className="topbar__right">
            <NavLink to="/app/oduller" className="points-chip">
              <StarMark size={15} />
              <strong>{points.toLocaleString("tr-TR")}</strong>
              <span>puan</span>
            </NavLink>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setPanelOpen(true);
                markNotificationsRead();
              }}
              aria-label={unread > 0 ? `Bildirimler, ${unread} yeni` : "Bildirimler"}
            >
              <Bell size={19} />
              {unread > 0 && <span className="icon-btn__badge">{unread}</span>}
            </button>
            <NavLink to="/app/profil" className="topbar__avatar" aria-label="Profil">
              <Avatar initials={initials} size="sm" />
            </NavLink>
          </div>
        </header>

        <main className="page">
          <AnimatePresence mode="wait">
            <div key={location.pathname}>
              <Outlet />
            </div>
          </AnimatePresence>
        </main>
      </div>

      <nav className={`bottom-nav ${isHuntDetail ? "is-hidden" : ""}`} aria-label="Mobil menü">
        {bottomItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `bottom-link ${isActive ? "is-active" : ""}`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <AnimatePresence>
        {panelOpen && (
          <>
            <motion.div
              className="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPanelOpen(false)}
            />
            <motion.aside
              ref={panelRef}
              className="notifications-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="notifications-panel__head">
                <div>
                  <span className="eyebrow">SİSTEM</span>
                  <h3>Bildirimler</h3>
                </div>
                <button type="button" className="icon-btn" onClick={() => setPanelOpen(false)} aria-label="Kapat">
                  <X size={18} />
                </button>
              </div>
              <div className="notifications-panel__actions">
                <span>{notifications.length} bildirim</span>
                <button type="button" onClick={markNotificationsRead} className="text-link">
                  <CheckCheck size={14} /> Tümünü okundu işaretle
                </button>
              </div>
              <div className="notifications-list">
                {notifications.map((n) => (
                  <div key={n.id} className={`notification ${notificationsRead.includes(n.id) ? "is-read" : ""}`}>
                    <span className={`notification__dot notification__dot--${n.type}`} />
                    <div>
                      <strong>{n.title}</strong>
                      <p>{n.body}</p>
                      <small>{n.time}</small>
                    </div>
                  </div>
                ))}
              </div>
              <NavLink to="/app/oduller" className="btn btn--secondary btn--md" onClick={() => setPanelOpen(false)}>
                Ödüllerime git
              </NavLink>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}

function SparkleMark() {
  return (
    <span className="sparkle-mark" aria-hidden="true">
      <StarMark size={15} />
    </span>
  );
}
