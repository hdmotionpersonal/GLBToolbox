import { create } from "zustand";
import * as THREE from "three";
import { 
  SceneNode, 
  parseThreeScene, 
  calculateSceneStats, 
  findObjectByUuid 
} from "../utils/sceneParser";

interface EditorState {
  // Данные сцены
  gltfScene: THREE.Group | null;
  gltfRoot: any | null; // Полный объект результата GLTFLoader
  fileName: string | null;
  isLoading: boolean;
  
  // Сериализованное дерево для UI (Outliner)
  sceneTree: SceneNode[] | null;
  
  // Выделенный узел
  selectedNodeId: string | null;
  selectedNode: THREE.Object3D | null;
  
  // Статистика
  vertexCount: number;
  triangleCount: number;
  
  // Действия
  setGltfScene: (gltf: any, fileName: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  setLoading: (isLoading: boolean) => void;
  resetScene: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  gltfScene: null,
  gltfRoot: null,
  fileName: null,
  isLoading: false,
  sceneTree: null,
  selectedNodeId: null,
  selectedNode: null,
  vertexCount: 0,
  triangleCount: 0,
  
  setGltfScene: (gltf: any, fileName: string) => {
    const scene = gltf.scene as THREE.Group;
    
    // Вычисляем статистику по вершинам и треугольникам
    const { vertices, triangles } = calculateSceneStats(scene);
    
    // Парсим дерево сцены
    const tree = [parseThreeScene(scene)];
    
    set({
      gltfRoot: gltf,
      gltfScene: scene,
      fileName,
      isLoading: false,
      sceneTree: tree,
      selectedNodeId: null, // Сбрасываем выделение при загрузке нового файла
      selectedNode: null,
      vertexCount: vertices,
      triangleCount: triangles,
    });
  },
  
  setSelectedNodeId: (id: string | null) => {
    const { gltfScene } = get();
    if (!id || !gltfScene) {
      set({ selectedNodeId: null, selectedNode: null });
      return;
    }
    
    const foundObject = findObjectByUuid(gltfScene, id);
    if (foundObject) {
      set({ selectedNodeId: id, selectedNode: foundObject });
    } else {
      set({ selectedNodeId: null, selectedNode: null });
    }
  },
  
  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },
  
  resetScene: () => {
    set({
      gltfRoot: null,
      gltfScene: null,
      fileName: null,
      isLoading: false,
      sceneTree: null,
      selectedNodeId: null,
      selectedNode: null,
      vertexCount: 0,
      triangleCount: 0,
    });
  }
}));
