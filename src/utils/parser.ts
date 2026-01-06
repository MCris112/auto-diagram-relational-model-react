import type { GraphData, Node, Link } from '../types/graph';

export const parseConnections = (text: string): GraphData => {
  const lines = text.split(';').map(l => l.trim()).filter(l => l);
  const nodesMap = new Map<string, Node>();
  const links: Link[] = [];

  lines.forEach(line => {
    // Match "word1 word2 word3"
    const match = line.match(/(\w+)\s+(\w+)\s+(\w+)/i);
    if (match) {
      const [, source, connector, target] = match;

      const id = generateUniqueId();

      if (!nodesMap.has(source)) {
        nodesMap.set(source, { id: source, label: source, shape: "rectangle" });
      }

      nodesMap.set( id, { id: id, label: connector, shape: "diamond" } )

      if (!nodesMap.has(target)) {
        nodesMap.set(target, { id: target, label: target, shape: "rectangle" });
      }

      // Store connector type in the link
      links.push({ source, target: id });
      links.push({ source: id, target });
    }

    const attributes = line.match(/(\w+):(.+)/)

    if( attributes )
    {
        const [, entity, list ] = attributes;

        if (!nodesMap.has(entity)) {
            nodesMap.set(entity, { id: entity, label: entity, shape: "rectangle" });
        }

        const attrs = list.split(",").map( i => i.trim() )

        console.log( attrs )
        attrs.forEach( i => {
            const id = generateUniqueId();

            nodesMap.set( id, { id, label: i, shape: "circle" })
            links.push({ source: entity, target: id })
        })
        
        console.log( attributes )
    }
  });


  return { nodes: Array.from(nodesMap.values()), links };
};

function generateUniqueId(): string
 {
  return 'id-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}