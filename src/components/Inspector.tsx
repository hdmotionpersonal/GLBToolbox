import React, { useState, useEffect } from "react";
import { useEditorStore } from "../store/useEditorStore";
import { Info, Sliders, Copy, Check } from "lucide-react";

export const Inspector: React.FC = () => {
  const { selectedNode } = useEditorStore();
  const [copied, setCopied] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0, z: 0 });
  const [rotation, setRotation] = useState({ x: 0, y: 0, z: 0 });
  const [scale, setScale] = useState({ x: 1, y: 1, z: 1 });

  // Обновляем локальные координаты при смене выделенного объекта
  useEffect(() => {
    if (selectedNode) {
      setPosition({
        x: Number(selectedNode.position.x.toFixed(4)),
        y: Number(selectedNode.position.y.toFixed(4)),
        z: Number(selectedNode.position.z.toFixed(4)),
      });
      setRotation({
        x: Number((selectedNode.rotation.x * (180 / Math.PI)).toFixed(2)), // Переводим в градусы
        y: Number((selectedNode.rotation.y * (180 / Math.PI)).toFixed(2)),
        z: Number((selectedNode.rotation.z * (180 / Math.PI)).toFixed(2)),
      });
      setScale({
        x: Number(selectedNode.scale.x.toFixed(4)),
        y: Number(selectedNode.scale.y.toFixed(4)),
        z: Number(selectedNode.scale.z.toFixed(4)),
      });
    }
  }, [selectedNode]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden h-full">
      {/* Шапка панели */}
      <div className="h-9 px-3 border-b border-slate-800/30 bg-bg-panel/60 flex items-center space-x-1.5 text-xs font-semibold tracking-wider text-text-secondary uppercase select-none shrink-0">
        <Sliders className="w-3.5 h-3.5 text-accent" />
        <span>Инспектор свойств</span>
      </div>

      {/* Контент панели */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-5 bg-bg-panel">
        {selectedNode ? (
          <div className="space-y-5">
            {/* Карточка заголовка */}
            <div className="space-y-1 pb-4 border-b border-slate-800/30">
              <span className="text-[10px] font-mono font-bold tracking-wider text-accent uppercase">
                {selectedNode.type}
              </span>
              <h2 className="text-sm font-bold text-text-primary truncate" title={selectedNode.name}>
                {selectedNode.name || "Без имени"}
              </h2>
            </div>

            {/* Блок 1: Основные метаданные */}
            <div className="space-y-3">
              <h3 className="text-[10px] font-bold tracking-wider text-text-muted uppercase select-none">
                Информация
              </h3>
              
              <div className="panel-pressed p-3 space-y-2.5 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-text-muted">Имя:</span>
                  <span className="text-text-primary font-mono select-all truncate max-w-[150px]" title={selectedNode.name}>
                    {selectedNode.name || "—"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-muted">Тип класса:</span>
                  <span className="text-text-primary font-mono">{selectedNode.type}</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-900/30 pt-2.5">
                  <span className="text-text-muted">ID узла (UUID):</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-[10px] text-text-muted font-mono truncate max-w-[100px]" title={selectedNode.uuid}>
                      {selectedNode.uuid}
                    </span>
                    <button
                      onClick={() => copyToClipboard(selectedNode.uuid)}
                      className="p-1 rounded bg-bg-panel hover:bg-slate-800/80 text-text-muted hover:text-text-primary transition-all cursor-pointer border border-slate-800/40"
                      title="Скопировать UUID"
                    >
                      {copied ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Блок 2: Трансформация (Read-only) */}
            <div className="space-y-3">
              <h3 className="text-[10px] font-bold tracking-wider text-text-muted uppercase select-none">
                Трансформация (Только чтение)
              </h3>

              <div className="space-y-3">
                {/* Position */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-text-secondary select-none">Положение (Position)</span>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex items-center panel-pressed h-7 px-1.5 rounded text-[11px]">
                      <span className="font-bold text-rose-500 mr-1.5 select-none">X</span>
                      <span className="font-mono text-text-primary select-all truncate">{position.x}</span>
                    </div>
                    <div className="flex items-center panel-pressed h-7 px-1.5 rounded text-[11px]">
                      <span className="font-bold text-emerald-500 mr-1.5 select-none">Y</span>
                      <span className="font-mono text-text-primary select-all truncate">{position.y}</span>
                    </div>
                    <div className="flex items-center panel-pressed h-7 px-1.5 rounded text-[11px]">
                      <span className="font-bold text-sky-500 mr-1.5 select-none">Z</span>
                      <span className="font-mono text-text-primary select-all truncate">{position.z}</span>
                    </div>
                  </div>
                </div>

                {/* Rotation */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-text-secondary select-none">Вращение (Rotation, °)</span>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex items-center panel-pressed h-7 px-1.5 rounded text-[11px]">
                      <span className="font-bold text-rose-500 mr-1.5 select-none">X</span>
                      <span className="font-mono text-text-primary select-all truncate">{rotation.x}</span>
                    </div>
                    <div className="flex items-center panel-pressed h-7 px-1.5 rounded text-[11px]">
                      <span className="font-bold text-emerald-500 mr-1.5 select-none">Y</span>
                      <span className="font-mono text-text-primary select-all truncate">{rotation.y}</span>
                    </div>
                    <div className="flex items-center panel-pressed h-7 px-1.5 rounded text-[11px]">
                      <span className="font-bold text-sky-500 mr-1.5 select-none">Z</span>
                      <span className="font-mono text-text-primary select-all truncate">{rotation.z}</span>
                    </div>
                  </div>
                </div>

                {/* Scale */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-text-secondary select-none">Масштаб (Scale)</span>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex items-center panel-pressed h-7 px-1.5 rounded text-[11px]">
                      <span className="font-bold text-rose-500 mr-1.5 select-none">X</span>
                      <span className="font-mono text-text-primary select-all truncate">{scale.x}</span>
                    </div>
                    <div className="flex items-center panel-pressed h-7 px-1.5 rounded text-[11px]">
                      <span className="font-bold text-emerald-500 mr-1.5 select-none">Y</span>
                      <span className="font-mono text-text-primary select-all truncate">{scale.y}</span>
                    </div>
                    <div className="flex items-center panel-pressed h-7 px-1.5 rounded text-[11px]">
                      <span className="font-bold text-sky-500 mr-1.5 select-none">Z</span>
                      <span className="font-mono text-text-primary select-all truncate">{scale.z}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center px-4 text-center text-text-muted space-y-3 pt-10 select-none">
            <Info className="w-10 h-10 text-slate-800" />
            <p className="text-xs font-semibold">Объект не выбран</p>
            <p className="text-[10px] text-text-muted/70 max-w-[200px] leading-relaxed">
              Выберите узел в Иерархии сцены или кликните по объекту прямо во Вьюпорте для просмотра его свойств.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
