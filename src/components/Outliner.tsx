import React, { useState } from "react";
import { useEditorStore } from "../store/useEditorStore";
import { SceneNode } from "../utils/sceneParser";
import { 
  ChevronDown, 
  ChevronRight, 
  Box, 
  Folder, 
  Lightbulb, 
  Camera, 
  Layers, 
  Compass,
  Activity
} from "lucide-react";

// Компонент иконки для каждого типа объекта
const NodeIcon: React.FC<{ type: string }> = ({ type }) => {
  const iconClass = "w-3.5 h-3.5 mr-1.5 shrink-0";
  
  switch (type.toLowerCase()) {
    case "mesh":
    case "skinnedmesh":
      return <Box className={`${iconClass} text-indigo-400`} />;
    case "group":
    case "scene":
      return <Folder className={`${iconClass} text-amber-400`} />;
    case "directionallight":
    case "pointlight":
    case "ambientlight":
    case "spotlight":
      return <Lightbulb className={`${iconClass} text-yellow-400`} />;
    case "perspectivecamera":
    case "orthographiccamera":
      return <Camera className={`${iconClass} text-sky-400`} />;
    case "bone":
      return <Activity className={`${iconClass} text-emerald-400`} />;
    default:
      return <Layers className={`${iconClass} text-slate-400`} />;
  }
};

// Рекурсивный компонент элемента дерева
const TreeNodeComponent: React.FC<{ node: SceneNode; depth: number }> = ({ node, depth }) => {
  const { selectedNodeId, setSelectedNodeId } = useEditorStore();
  const [isOpen, setIsOpen] = useState(true);

  const hasChildren = node.children && node.children.length > 0;
  const isSelected = node.id === selectedNodeId;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedNodeId(node.id);
  };

  return (
    <div className="w-full flex flex-col select-none">
      {/* Строка элемента */}
      <div
        onClick={handleSelect}
        className={`group flex items-center h-7 px-2 mx-1 rounded-md cursor-pointer transition-all ${
          isSelected 
            ? "bg-accent/15 border-l-2 border-accent text-text-primary font-medium" 
            : "text-text-secondary hover:bg-bg-inner/60 hover:text-text-primary"
        }`}
        style={{ paddingLeft: `${depth * 12 + 6}px` }}
      >
        {/* Кнопка сворачивания */}
        <div 
          onClick={handleToggle}
          className={`w-4 h-4 mr-0.5 flex items-center justify-center rounded-sm hover:bg-slate-800/50 text-text-muted hover:text-text-primary shrink-0 transition-colors ${
            !hasChildren ? "opacity-0 pointer-events-none" : ""
          }`}
        >
          {isOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
        </div>

        {/* Иконка типа */}
        <NodeIcon type={node.type} />

        {/* Имя узла */}
        <span className="text-xs truncate font-sans tracking-wide flex-1 mr-2">
          {node.name}
        </span>

        {/* Приглушенный тип справа при наведении */}
        <span className="text-[9px] font-mono text-text-muted bg-bg-main/40 px-1 py-0.2 rounded border border-slate-800/10 opacity-0 group-hover:opacity-100 transition-opacity">
          {node.type}
        </span>
      </div>

      {/* Дочерние элементы */}
      {hasChildren && isOpen && (
        <div className="flex flex-col">
          {node.children.map((child) => (
            <TreeNodeComponent key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const Outliner: React.FC = () => {
  const { sceneTree } = useEditorStore();

  return (
    <div className="flex-1 flex flex-col overflow-hidden h-full">
      {/* Шапка панели */}
      <div className="h-9 px-3 border-b border-slate-800/30 bg-bg-panel/60 flex items-center justify-between text-xs font-semibold tracking-wider text-text-secondary uppercase select-none">
        <span className="flex items-center space-x-1.5">
          <Compass className="w-3.5 h-3.5 text-accent" />
          <span>Иерархия сцены</span>
        </span>
        {sceneTree && (
          <span className="text-[10px] font-mono font-medium text-text-muted lowercase">
            {countNodes(sceneTree[0])} узлов
          </span>
        )}
      </div>

      {/* Контент панели */}
      <div className="flex-1 overflow-y-auto custom-scrollbar py-2 bg-bg-panel">
        {sceneTree && sceneTree.length > 0 ? (
          sceneTree.map((rootNode) => (
            <TreeNodeComponent key={rootNode.id} node={rootNode} depth={0} />
          ))
        ) : (
          <div className="h-full flex flex-col items-center justify-center px-4 text-center text-text-muted space-y-2">
            <Folder className="w-8 h-8 text-slate-800" />
            <p className="text-xs">Сцена не загружена</p>
            <p className="text-[10px] text-text-muted/70 max-w-[180px]">
              Загрузите файл glTF/GLB, чтобы увидеть структуру узлов.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Вспомогательная функция для подсчета узлов дерева
function countNodes(node: SceneNode): number {
  let count = 1;
  if (node.children) {
    node.children.forEach((child) => {
      count += countNodes(child);
    });
  }
  return count;
}
