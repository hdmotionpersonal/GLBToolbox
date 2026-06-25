import React from "react";
import { Toolbar } from "./Toolbar";
import { StatusBar } from "./StatusBar";
import { Outliner } from "./Outliner";
import { Viewport } from "./Viewport";
import { Inspector } from "./Inspector";

export const Layout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-bg-main text-text-primary">
      {/* Шапка управления */}
      <Toolbar />

      {/* Основная рабочая область из 3-х панелей */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Левая панель: Иерархия сцены (Outliner) */}
        <section className="w-72 bg-bg-panel border-r border-slate-800/30 flex flex-col overflow-hidden z-2 select-none shadow-[2px_0_8px_rgba(0,0,0,0.15)]">
          <Outliner />
        </section>

        {/* Центральная панель: 3D-Вьюпорт */}
        <section className="flex-1 h-full relative overflow-hidden bg-bg-main">
          <Viewport />
        </section>

        {/* Правая панель: Инспектор свойств */}
        <section className="w-80 bg-bg-panel border-l border-slate-800/30 flex flex-col overflow-hidden z-2 select-none shadow-[-2px_0_8px_rgba(0,0,0,0.15)]">
          <Inspector />
        </section>
      </main>

      {/* Нижняя информационная строка */}
      <StatusBar />
    </div>
  );
};
