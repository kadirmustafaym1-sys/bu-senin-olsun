import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Info,
  Sparkles,
  X,
  AlertTriangle,
} from "lucide-react";
import { useApp } from "../state/AppContext";

export function StarMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 4.5l7.6 16.4 17.9 2.2-13.3 12.3 3.5 18.1L32 44.9 16.3 53.5l3.5-18.1L6.5 23.1l17.9-2.2L32 4.5z"
        fill="currentColor"
      />
      <circle cx="32" cy="30.5" r="4.8" fill="#0E1B2C" />
    </svg>
  );
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link to="/" className={`logo ${light ? "logo--light" : ""} ${compact ? "logo--compact" : ""}`}>
      <span className="logo__mark">
        <StarMark size={compact ? 22 : 28} />
      </span>
      {!compact && (
        <span className="logo__text">
          <strong>Bu Senin Olsun</strong>
          <small>Kayseri Şehir Oyunu</small>
        </span>
      )}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "dark" | "gold";
  size?: "sm" | "md" | "lg";
}) {
  return (
    <button className={`btn btn--${variant} btn--${size} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  to: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "dark" | "gold";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <Link to={to} className={`btn btn--${variant} btn--${size} ${className}`}>
      {children}
    </Link>
  );
}

export function Chip({
  children,
  active = false,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`chip ${active ? "chip--active" : ""} ${className}`}
    >
      {children}
    </button>
  );
}

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "gold" | "green" | "terracotta" | "blue" | "dark";
  className?: string;
}) {
  return <span className={`badge badge--${tone} ${className}`}>{children}</span>;
}

export function Progress({ value, className = "", label = "İlerleme" }: { value: number; className?: string; label?: string }) {
  return (
    <div className={`progress ${className}`} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  action,
  to,
}: {
  eyebrow?: string;
  title: string;
  action?: string;
  to?: string;
}) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {action && to && (
        <Link to={to} className="text-link">
          {action} <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}

export function Avatar({
  initials,
  size = "md",
  tone = "gold",
}: {
  initials: string;
  size?: "sm" | "md" | "lg" | "xl";
  tone?: "gold" | "green" | "terracotta" | "blue" | "navy";
}) {
  return <span className={`avatar avatar--${size} avatar--${tone}`}>{initials}</span>;
}

export function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`accordion ${open ? "is-open" : ""}`}>
      <button type="button" className="accordion__trigger" onClick={() => setOpen((v) => !v)}>
        <span>{title}</span>
        <ChevronDown size={18} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="accordion__body"
          >
            <div>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ToastStack() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="toast-stack" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            className={`toast toast--${t.tone}`}
          >
            <span className="toast__icon">
              {t.tone === "success" ? <Check size={16} /> : t.tone === "error" ? <AlertTriangle size={16} /> : <Info size={16} />}
            </span>
            <span>{t.message}</span>
            <button onClick={() => dismissToast(t.id)} aria-label="Kapat">
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon">{icon}</span>
      <h3>{title}</h3>
      <p>{body}</p>
      {action}
    </div>
  );
}

export function StatPill({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="stat-pill">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

export function Sparkle({ children }: { children: React.ReactNode }) {
  return (
    <span className="sparkle">
      <Sparkles size={14} /> {children}
    </span>
  );
}
