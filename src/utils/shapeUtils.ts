import * as d3 from 'd3';

export const getShapePath = (shape: string, size: number = 40): string => {
  const s = size / 2;
  
  switch (shape.toLowerCase()) {
    case 'square':
    case 'rectangle':
      return `M ${-s} ${-s} L ${s} ${-s} L ${s} ${s} L ${-s} ${s} Z`;
      
    case 'circle':
      return d3.arc()({ 
        innerRadius: 0, 
        outerRadius: s, 
        startAngle: 0, 
        endAngle: 2 * Math.PI 
      }) as string;
      
    case 'triangle':
      return `M 0 ${-s} L ${s} ${s} L ${-s} ${s} Z`;
      
    case 'rhombus':
    case 'diamond':
      return `M 0 ${-s} L ${s} 0 L 0 ${s} L ${-s} 0 Z`;
      
    case 'pentagon': {
      const pentagon = d3.range(5).map(i => {
        const angle = (i * 2 * Math.PI / 5) - Math.PI / 2;
        return [s * Math.cos(angle), s * Math.sin(angle)];
      });
      return `M ${pentagon.map(p => p.join(',')).join(' L ')} Z`;
    }
      
    case 'hexagon': {
      const hexagon = d3.range(6).map(i => {
        const angle = (i * 2 * Math.PI / 6) - Math.PI / 2;
        return [s * Math.cos(angle), s * Math.sin(angle)];
      });
      return `M ${hexagon.map(p => p.join(',')).join(' L ')} Z`;
    }
      
    default:
      return `M ${-s} ${-s} L ${s} ${-s} L ${s} ${s} L ${-s} ${s} Z`;
  }
};

export const getShapeColor = (shape: string): string => {
  const colors: Record<string, string> = {
    square: '#3b82f6',
    rectangle: '#3b82f6',
    circle: '#ef4444',
    triangle: '#10b981',
    rhombus: '#f59e0b',
    diamond: '#f59e0b',
    pentagon: '#8b5cf6',
    hexagon: '#ec4899'
  };
  return colors[shape.toLowerCase()] || '#6b7280';
};
