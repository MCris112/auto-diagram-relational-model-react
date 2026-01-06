export interface Node {
  id: string;
  label: string;
  shape: "square" | "rectangle" | "circle" | "rhombus" | "triangle" | "diamond" | "pentagon" | "hexagon";
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
}

export interface Link {
  source: string | Node;
  target: string | Node;
}

export interface GraphData {
  nodes: Node[];
  links: Link[];
}