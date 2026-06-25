import * as THREE from "three";

export interface SceneNode {
  id: string;
  name: string;
  type: string;
  children: SceneNode[];
}

/**
 * Рекурсивно обходит объект Object3D и строит иерархическую структуру SceneNode для UI
 */
export function parseThreeScene(object: THREE.Object3D): SceneNode {
  const children: SceneNode[] = [];
  
  if (object.children && object.children.length > 0) {
    object.children.forEach((child) => {
      // Игнорируем вспомогательные объекты, которые мы можем добавлять сами (например, хелперы)
      if (!child.name?.startsWith("__helper")) {
        children.push(parseThreeScene(child));
      }
    });
  }
  
  return {
    id: object.uuid,
    name: object.name || `${object.type} (Без имени)`,
    type: object.type,
    children,
  };
}

/**
 * Рассчитывает общую статистику по геометрии (вершины, треугольники) для 3D-объекта
 */
export function calculateSceneStats(object: THREE.Object3D): { vertices: number; triangles: number } {
  let vertices = 0;
  let triangles = 0;
  
  object.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      const geometry = child.geometry;
      if (geometry) {
        const position = geometry.attributes.position;
        if (position) {
          vertices += position.count;
        }
        
        const index = geometry.index;
        if (index) {
          triangles += index.count / 3;
        } else if (position) {
          triangles += position.count / 3;
        }
      }
    }
  });
  
  return {
    vertices,
    triangles: Math.round(triangles),
  };
}

/**
 * Находит объект Object3D по его UUID в иерархии
 */
export function findObjectByUuid(object: THREE.Object3D, uuid: string): THREE.Object3D | null {
  if (object.uuid === uuid) return object;
  
  for (const child of object.children) {
    const found = findObjectByUuid(child, uuid);
    if (found) return found;
  }
  
  return null;
}
