import React, { useRef } from "react";
import { FolderOpen, RotateCcw, Box, HelpCircle } from "lucide-react";
import { useEditorStore } from "../store/useEditorStore";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export const Toolbar: React.FC = () => {
  const { fileName, resetScene, setGltfScene, setLoading, isLoading } = useEditorStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      loadGltfFile(files[0]);
    }
  };

  const loadGltfFile = (file: File) => {
    setLoading(true);
    const reader = new FileReader();
    
    reader.onload = async (e) => {
      const contents = e.target?.result as ArrayBuffer;
      const loader = new GLTFLoader();
      
      loader.parse(
        contents,
        "",
        (gltf) => {
          setGltfScene(gltf, file.name);
        },
        (error) => {
          console.error("Ошибка при парсинге glTF:", error);
          alert("Не удалось загрузить glTF/GLB файл. Убедитесь, что файл корректен.");
          setLoading(false);
        }
      );
    };
    
    reader.onerror = () => {
      console.error("Ошибка чтения файла");
      setLoading(false);
    };
    
    reader.readAsArrayBuffer(file);
  };

  const handleOpenClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <header className="h-14 bg-bg-panel border-b border-slate-800/40 px-4 flex items-center justify-between shadow-[0_2px_8px_rgba(0,0,0,0.2)] z-10 select-none">
      {/* Левая часть: Название и версия */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center text-accent shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
          <Box className="w-5 h-5" />
        </div>
        <div className="flex items-baseline space-x-2">
          <span className="font-bold tracking-wide text-text-primary text-sm">GLTF STUDIO</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent/20 text-accent border border-accent/20 font-semibold uppercase">v0.1.0 Beta</span>
        </div>
      </div>

      {/* Центр: Название текущего файла */}
      {fileName ? (
        <div className="px-4 py-1.5 panel-pressed text-xs text-text-secondary flex items-center space-x-2 max-w-md truncate">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-mono">{fileName}</span>
        </div>
      ) : (
        <div className="text-xs text-text-muted italic">Нет активной сцены</div>
      )}

      {/* Правая часть: Действия */}
      <div className="flex items-center space-x-3">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".gltf,.glb"
          className="hidden"
        />
        
        <button
          onClick={handleOpenClick}
          disabled={isLoading}
          className="soft-button px-3 py-1.5 text-xs text-text-primary font-medium flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
          title="Открыть glTF или GLB файл"
        >
          <FolderOpen className="w-4 h-4 text-accent" />
          <span>{isLoading ? "Загрузка..." : "Открыть"}</span>
        </button>

        {fileName && (
          <button
            onClick={resetScene}
            className="soft-button px-3 py-1.5 text-xs text-text-secondary font-medium flex items-center space-x-1.5 hover:text-rose-400 hover:border-rose-950/40 cursor-pointer"
            title="Очистить сцену"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Очистить</span>
          </button>
        )}

        <div className="w-[1px] h-6 bg-slate-800/60 my-auto"></div>

        <button 
          className="w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary transition-colors cursor-pointer"
          title="О программе"
          onClick={() => alert("GLTF Studio v0.1.0\nПростой и эффективный 3D-редактор для glTF файлов.")}
        >
          <HelpCircle className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
