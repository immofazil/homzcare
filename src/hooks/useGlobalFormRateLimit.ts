"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "homzcare_lastMessageAt";
const DEFAULT_COOLDOWN_MS = 180000; // 3 minutes = 180,000 ms

export function formatRemainingTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export function useGlobalFormRateLimit(cooldownMs: number = DEFAULT_COOLDOWN_MS) {
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [canSubmit, setCanSubmit] = useState<boolean>(true);

  const calculateRemaining = useCallback((): number => {
    if (typeof window === "undefined") return 0;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return 0;
      const lastSubmitTime = parseInt(stored, 10);
      if (isNaN(lastSubmitTime)) return 0;

      const elapsed = Date.now() - lastSubmitTime;
      const remainingMs = cooldownMs - elapsed;
      if (remainingMs <= 0) {
        return 0;
      }
      return Math.ceil(remainingMs / 1000);
    } catch {
      return 0;
    }
  }, [cooldownMs]);

  const updateState = useCallback(() => {
    const remaining = calculateRemaining();
    setRemainingSeconds(remaining);
    setCanSubmit(remaining <= 0);
  }, [calculateRemaining]);

  const startCooldown = useCallback((customSeconds?: number) => {
    if (typeof window === "undefined") return;
    try {
      const durationMs = customSeconds ? customSeconds * 1000 : cooldownMs;
      // Calculate effective start time so remaining time equals customSeconds
      const timestamp = Date.now() - (cooldownMs - durationMs);
      localStorage.setItem(STORAGE_KEY, timestamp.toString());
      updateState();
    } catch (e) {
      console.warn("Could not save rate limit to localStorage", e);
    }
  }, [cooldownMs, updateState]);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      updateState();
    }, 0);

    // Listen for storage changes across different tabs/windows
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        updateState();
      }
    };

    window.addEventListener("storage", handleStorage);

    // Set up 1-second interval to tick countdown down
    const timer = setInterval(() => {
      updateState();
    }, 1000);

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("storage", handleStorage);
      clearInterval(timer);
    };
  }, [updateState]);

  return {
    canSubmit,
    remainingSeconds,
    formattedRemainingTime: formatRemainingTime(remainingSeconds),
    startCooldown,
  };
}

export default useGlobalFormRateLimit;
