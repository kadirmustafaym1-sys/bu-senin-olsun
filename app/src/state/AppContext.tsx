import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { campaign, missions, rewards } from "../data/mock";
import type { Mission, Reward } from "../data/mock";
import { getTodayKey, getYesterdayKey } from "../utils/date";
import type { Hunt } from "../data/hunts";

export interface Coupon {
  id: string;
  rewardId: string;
  title: string;
  partner: string;
  code: string;
  expires: string;
  used: boolean;
  createdAt: string;
}

export interface ScanRecord {
  id: string;
  code: string;
  title: string;
  date: string;
  points: number;
}

interface PersistedState {
  name: string;
  onboarded: boolean;
  points: number;
  completed: string[];
  coupons: Coupon[];
  scans: ScanRecord[];
  notificationsRead: string[];
  completedHunts: string[];
  savedHunts: string[];
  huntStreak: number;
  huntDay: string;
  huntToday: string[];
}

interface Toast {
  id: number;
  message: string;
  tone: "success" | "error" | "info";
}

interface AppContextValue extends PersistedState {
  setOnboarded: (name: string) => void;
  completeMission: (mission: Mission) => boolean;
  addScan: (code: string) => { ok: boolean; message: string };
  completeHunt: (hunt: Hunt, usedHint: boolean) => { ok: boolean; points: number; message: string };
  toggleSavedHunt: (id: string) => void;
  redeemReward: (reward: Reward) => boolean;
  useCoupon: (id: string) => void;
  markNotificationsRead: () => void;
  toast: (message: string, tone?: Toast["tone"]) => void;
  toasts: Toast[];
  dismissToast: (id: number) => void;
  level: number;
  levelProgress: number;
  pointsToNext: number;
  resetDemo: () => void;
}

const STORAGE_KEY = "bsn-app-v2";

const initial: PersistedState = {
  name: "Gezgin",
  onboarded: false,
  points: 1240,
  completed: ["kale"],
  coupons: [],
  scans: [],
  notificationsRead: [],
  completedHunts: [],
  savedHunts: [],
  huntStreak: 0,
  huntDay: "",
  huntToday: [],
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw);
    return { ...initial, ...parsed };
  } catch {
    return initial;
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage can be unavailable in private mode; the app still works in memory.
    }
  }, [state]);

  const toast = useCallback((message: string, tone: Toast["tone"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setOnboarded = useCallback((name: string) => {
    setState((prev) => ({
      ...prev,
      onboarded: true,
      name: name.trim() || "Gezgin",
    }));
  }, []);

  const completeMission = useCallback(
    (mission: Mission) => {
      if (state.completed.includes(mission.id)) {
        toast("Bu görevi zaten tamamladın.", "info");
        return false;
      }
      setState((prev) => ({
        ...prev,
        completed: [...prev.completed, mission.id],
        points: prev.points + mission.points,
      }));
      toast(`+${mission.points} puan · ${mission.title} tamamlandı`, "success");
      return true;
    },
    [state.completed, toast],
  );

  const addScan = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase();
      if (normalized !== campaign.code) {
        return {
          ok: false,
          message: "Kod bulunamadı. Etiketteki kodu kontrol et veya demo kodunu dene.",
        };
      }
      if (state.scans.some((s) => s.code === normalized)) {
        return { ok: true, message: "Bu kodu daha önce kullandın. Ödülün Ödüllerim'de." };
      }
      const coupon: Coupon = {
        id: `c-${Date.now()}`,
        rewardId: "yildiz-urun",
        title: "Yıldız Ürün — Bedelsiz",
        partner: "Usta Kayseri",
        code: normalized,
        expires: "14 Aralık 2026",
        used: false,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        points: prev.points + 200,
        scans: [
          {
            id: `scan-${Date.now()}`,
            code: normalized,
            title: "Yıldız Ürün · Usta Kayseri",
            date: new Date().toISOString(),
            points: 200,
          },
          ...prev.scans,
        ],
        coupons: [coupon, ...prev.coupons],
      }));
      toast("Yıldız bulundu! +200 puan ve bedelsiz ürün kuponu", "success");
      return { ok: true, message: "Yıldız bulundu! Kasada bu kuponu göster." };
    },
    [state.scans, toast],
  );

  const completeHunt = useCallback(
    (hunt: Hunt, usedHint: boolean) => {
      if (state.completedHunts.includes(hunt.id)) {
        return { ok: false, points: 0, message: "Bu hazineyi zaten buldun." };
      }
      const today = getTodayKey();
      const yesterday = getYesterdayKey();
      const nextStreak =
        state.huntDay === today
          ? state.huntStreak
          : state.huntDay === yesterday
            ? state.huntStreak + 1
            : 1;
      const todayList = state.huntDay === today ? [...state.huntToday, hunt.id] : [hunt.id];
      const earned = usedHint ? Math.round(hunt.points * 0.85) : hunt.points;

      setState((prev) => ({
        ...prev,
        completedHunts: [...prev.completedHunts, hunt.id],
        huntToday: todayList,
        huntDay: today,
        huntStreak: nextStreak,
        points: prev.points + earned,
      }));
      toast(`+${earned} puan · ${hunt.title} tamamlandı`, "success");
      return {
        ok: true,
        points: earned,
        message: usedHint
          ? `İpucuyla buldun: +${earned} puan. Av serin ${nextStreak} gün.`
          : `İpucusuz buldun: +${earned} puan. Av serin ${nextStreak} gün.`,
      };
    },
    [state.completedHunts, state.huntDay, state.huntStreak, state.huntToday, toast],
  );

  const toggleSavedHunt = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        savedHunts: prev.savedHunts.includes(id)
          ? prev.savedHunts.filter((x) => x !== id)
          : [...prev.savedHunts, id],
      }));
      toast("Hazine kaydedildi. Profilinden geri dönebilirsin.", "info");
    },
    [toast],
  );

  const redeemReward = useCallback(
    (reward: Reward) => {
      if (state.points < reward.points) {
        toast("Yeterli puan yok. Biraz daha keşfe çık!", "error");
        return false;
      }
      if (state.coupons.some((c) => c.rewardId === reward.id)) {
        toast("Bu ödülü zaten aldın. Ödüllerim'den kullanabilirsin.", "info");
        return false;
      }
      const coupon: Coupon = {
        id: `c-${Date.now()}`,
        rewardId: reward.id,
        title: reward.title,
        partner: reward.partner,
        code: reward.code,
        expires: reward.expires,
        used: false,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        points: prev.points - reward.points,
        coupons: [coupon, ...prev.coupons],
      }));
      toast(`${reward.title} ödülün Ödüllerim'e eklendi`, "success");
      return true;
    },
    [state.points, state.coupons, toast],
  );

  const useCoupon = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        coupons: prev.coupons.map((c) => (c.id === id ? { ...c, used: true } : c)),
      }));
      toast("Kupon kullanıldı olarak işaretlendi", "info");
    },
    [toast],
  );

  const markNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notificationsRead: ["n1", "n2", "n3", "n4"],
    }));
  }, []);

  const resetDemo = useCallback(() => {
    setState(initial);
    toast("Demo sıfırlandı", "info");
  }, [toast]);

  const level = Math.min(5, 1 + Math.floor(state.points / 600));
  const levelFloor = (level - 1) * 600;
  const levelProgress = Math.min(100, Math.round(((state.points - levelFloor) / 600) * 100));
  const pointsToNext = Math.max(0, level * 600 - state.points);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      setOnboarded,
      completeMission,
      addScan,
      completeHunt,
      toggleSavedHunt,
      redeemReward,
      useCoupon,
      markNotificationsRead,
      toast,
      toasts,
      dismissToast,
      level,
      levelProgress,
      pointsToNext,
      resetDemo,
    }),
    [
      state,
      setOnboarded,
      completeMission,
      addScan,
      completeHunt,
      toggleSavedHunt,
      redeemReward,
      useCoupon,
      markNotificationsRead,
      toast,
      toasts,
      dismissToast,
      level,
      levelProgress,
      pointsToNext,
      resetDemo,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

export function getMissionProgress(completed: string[]) {
  return Math.round((completed.length / missions.length) * 100);
}

export function getRewardById(id: string) {
  return rewards.find((r) => r.id === id);
}
