import React, { useState, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useEditorStore } from "../store/useEditorStore";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Upload, Loader2, Compass } from "lucide-react";

// Вспомогательный компонент для отображения рамки выделения
const SelectionHelper: React.FC = () => {
  const { selectedNode } = useEditorStore();
  const helperRef = useRef<THREE.BoxHelper | null>(null);

  useEffect(() => {
    if (helperRef.current) {
      helperRef.current.update();
    }
  }, [selectedNode]);

  if (!selectedNode) return null;

  return (
    <primitive 
      ref={helperRef}
      object={new THREE.BoxHelper(selectedNode, new THREE.Color("#6366f1"))} 
      name="__helper_selection"
    />
  );
};

export const Viewport: React.FC = () => {
  const { gltfScene, setSelectedNodeId, isLoading, setLoading, setGltfScene } = useEditorStore();
  const [isDragging, setIsDragging] = useState(false);

  // Обработчики Drag & Drop
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      const extension = file.name.split(".").pop()?.toLowerCase();
      
      if (extension === "gltf" || extension === "glb") {
        loadGltfFile(file);
      } else {
        alert("Пожалуйста, перетащите файл с расширением .gltf или .glb");
      }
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
          console.error("Ошибка парсинга glTF при D&D:", error);
          alert("Не удалось загрузить glTF/GLB файл.");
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

  // Клик по пустому месту вьюпорта сбрасывает выделение
  const handlePointerMissed = (e: MouseEvent) => {
    // Сбрасываем только если кликнули действительно на пустую область холста
    if (e.target && (e.target as HTMLElement).tagName === "CANVAS") {
      setSelectedNodeId(null);
    }
  };

  return (
    <div 
      className={`w-full h-full relative transition-all duration-300 ${
        isDragging ? "bg-slate-900/40" : ""
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* 3D Canvas */}
      <Canvas
        gl={{ antialias: true, preserveDrawingBuffer: true }}
        camera={{ position: [4, 4, 6], fov: 45 }}
        shadows
        onPointerMissed={handlePointerMissed}
      >
        <color attach="background" args={["#141519"]} />
        
        {/* Освещение */}
        <ambientLight intensity={0.6} />
        <directionalLight 
          position={[10, 15, 10]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={[2048, 2048]} 
        />
        <directionalLight position={[-10, 8, -10]} intensity={0.5} />
        <pointLight position={[0, -10, 0]} intensity={0.3} />

        {/* Управление камерой */}
        <OrbitControls 
          makeDefault 
          enableDamping 
          dampingFactor={0.05}
          minDistance={0.5} 
          maxDistance={50} 
        />

        {/* Сетка и оси */}
        <gridHelper 
          args={[30, 30, "#6366f1", "#2a2b36"]} 
          position={[0, -0.001, 0]} 
        />
        <axesHelper args={[4]} />

        {/* Рендеринг загруженной сцены */}
        {gltfScene && (
          <primitive 
            object={gltfScene} 
            onClick={(e: any) => {
              e.stopPropagation();
              // Выделяем объект, на который кликнули
              setSelectedNodeId(e.object.uuid);
            }}
          />
        )}

        {/* Рамка выделения выбранного объекта */}
        <SelectionHelper />
      </Canvas>

      {/* Оверлей при перетаскивании (Drag and Drop) */}
      {isDragging && (
        <div className="absolute inset-0 bg-bg-main/80 backdrop-blur-sm z-30 flex items-center justify-center p-8 pointer-events-none">
          <div className="w-full h-full border-2 border-dashed border-accent/50 rounded-xl flex flex-col items-center justify-center space-y-4 bg-bg-panel/40 shadow-pressed">
            <div className="p-4 rounded-full bg-accent/10 border border-accent/20 animate-bounce">
              <Upload className="w-8 h-8 text-accent" />
            </div>
            <div className="text-center">
              <p className="text-text-primary font-bold text-base">Отпустите файл здесь</p>
              <p className="text-text-secondary text-xs mt-1">Допускаются только .gltf или .glb файлы</p>
            </div>
          </div>
        </div>
      )}

      {/* Индикатор загрузки */}
      {isLoading && (
        <div className="absolute inset-0 bg-bg-main/60 backdrop-blur-xs z-20 flex flex-col items-center justify-center space-y-3">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
          <span className="text-xs font-medium text-text-secondary">Импорт и парсинг 3D-данных...</span>
        </div>
      )}

      {/* Помощь по навигации (небольшая плашка в углу) */}
      {!gltfScene && !isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none pointer-events-none">
          <div className="max-w-md p-6 panel-raised bg-bg-panel/50 backdrop-blur-xs space-y-4 border border-slate-800/30">
            <Compass className="w-10 h-10 text-accent/80 mx-auto" />
            <div>
              <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">GLTF Studio Viewport</h3>
              <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                Перетащите ваш 3D-файл сюда или нажмите <span className="text-accent font-semibold">Открыть</span> в верхнем меню, чтобы начать работу с моделью.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/40 text-[10px] text-text-muted">
              <div>
                <span className="block font-bold text-text-secondary">ЛКМ + Перетаскивание</span>
                Вращение камеры
              </div>
              <div>
                <span className="block font-bold text-text-secondary">ПКМ + Перетаскивание</span>
                Панорамирование
              </div>
              <div>
                <span className="block font-bold text-text-secondary">Колесо мыши</span>
                Масштабирование
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
