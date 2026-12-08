"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full border-t py-6">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        © {year ?? "2026"} Lester John Gatpolintan
      </div>
    </footer>
  );
}
