"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Palette, Check } from "lucide-react";
import { Button } from "./ui/button";

const themes = [
  { name: "Default", value: "light", mode: "light", color: "#F8FAFC" },
  { name: "Midnight", value: "dark", mode: "dark", color: "#27272A" },
  { name: "Violet", value: "violet", mode: "dark", color: "#8B5CF6" },
  { name: "Ocean", value: "ocean", mode: "dark", color: "#0EA5E9" },
  { name: "Emerald", value: "emerald", mode: "dark", color: "#10B981" },
  { name: "Rose", value: "rose", mode: "dark", color: "#F43F5E" },
];

export default function ThemeToggle() {
  const { setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState("dark");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");

    if (themes.some((theme) => theme.value === saved)) {
      setSelected(saved!);
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const current = themes.find((theme) => theme.value === selected);

    if (!current) return;

    setTheme(current.mode);

    document.documentElement.dataset.palette =
      current.value === "light" || current.value === "dark"
        ? "default"
        : current.value;

    localStorage.setItem("portfolio-theme", selected);
  }, [selected, mounted, setTheme]);

  if (!mounted) return null;

  const currentTheme = themes.find((theme) => theme.value === selected);

  return (
    <div className="fixed top-5 right-5 z-100">
      <div className="relative">
        {/* Theme Button */}
        <Button
          onClick={() => setOpen(!open)}
          variant="outline"
          size="default"
          className="flex items-center gap-3 rounded-md border bg-background/80 backdrop-blur-md shadow-md hover:bg-accent transition-all px-3 sm:px-4"
          aria-label="Choose appearance"
          aria-expanded={open}
        >
          <Palette className="h-4 w-4 shrink-0 text-muted-foreground" />

          {/* Hidden on mobile */}
          <span className="hidden sm:inline text-sm font-medium">
            {currentTheme?.name}
          </span>

          {/* Hidden on mobile */}
          <span
            className="hidden sm:inline-block h-3 w-3 rounded-full"
            style={{
              backgroundColor: currentTheme?.color,
            }}
          />
        </Button>

        {/* Theme Dropdown */}
        {open && (
          <div className="absolute right-0 top-12 w-48 rounded-xl border bg-background/95 backdrop-blur-xl p-2 shadow-xl">
            <p className="px-3 py-2 text-xs text-muted-foreground">
              Choose appearance
            </p>

            {themes.map((theme) => (
              <button
                key={theme.value}
                onClick={() => {
                  setSelected(theme.value);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-accent transition-colors"
              >
                <span className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor: theme.color,
                    }}
                  />
                  {theme.name}
                </span>

                {selected === theme.value && (
                  <Check className="h-4 w-4 text-primary" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
