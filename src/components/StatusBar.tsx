import React from "react";
import { useEditorStore } from "../store/useEditorStore";
import { Info, Database } from "lucide-react";

export const StatusBar: React.FC = () => {
  const { fileName, isLoading, vertexCount, triangleCount } = useEditorStore();

  return (
    <footer className="h-8 bg-bg-panel border-t border-slate-800/40 px-4 flex items-center justify-between shadow-[0_-2px_6px_rgba(0,0,0,0.1)] text-[11px] text-text-secondary select-none z-10">
      {/* Левая часть: Статус */}
      <div className="flex items-center space-x-2">
        <Info className="w-3.5 h-3.5 text-accent" />
        {isLoading ? (
          <span className="animate-pulse text-accent font-medium">Загрузка и парсинг 3D-модели...</span>
        ) : fileName ? (
          <span>
            Файл <span className="text-text-primary font-mono">{fileName}</span> успешно загружен
          </span>
        ) : (
          <span>Перетащите .glb/.gltf файл во вьюпорт или нажмите кнопку "Открыть"</span>
        )}
      </div>

      {/* Правая часть: Статистика */}
      <div className="flex items-center space-x-4 font-mono text-text-muted">
        {fileName && (
          <div className="flex items-center space-x-3 text-text-secondary">
            <div className="flex items-center space-x-1">
              <Database className="w-3 h-3 text-text-muted" />
              <span className="text-text-muted">Вершин:</span>
              <span className="text-text-primary font-semibold">{vertexCount.toLocaleString()}</span>
            </div>
            <div className="w-[1px] h-3 bg-slate-800"></div>
            <div className="flex items-center space-x-1">
              <span className="text-text-muted">Полигонов:</span>
              <span className="text-text-primary font-semibold">{triangleCount.toLocaleString()}</span>
            </div>
          </div>
        )}
        <div className="w-[1px] h-3 bg-slate-800"></div>
        <div className="text-[10px] text-text-muted">
          Powered by <span className="text-accent font-semibold">Tauri v2 + R3F</span>
        </div>
      </div>
    </footer>
  );
};
