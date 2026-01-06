import React, { useState } from 'react';
import GraphCanvas from './components/GraphCanvas';
import { parseConnections } from './utils/parser';
import type { GraphData } from './types/graph';
import './App.css';

const App: React.FC = () => {
  const [input, setInput] = useState(
    'square connected triangle;\ntriangle connected circle;\ncircle connected square'
  );
  const [graphData, setGraphData] = useState<GraphData>(() => 
    parseConnections('square connected triangle;\ntriangle connected circle;\ncircle connected square')
  );

  const handleApply = () => {
    const data = parseConnections(input);
    setGraphData(data);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleApply();
    }
  };

  return (
    <div className="flex flex-row h-screen bg-slate-50">
      <div className="basis-1/3 h-full bg-white border-b border-slate-200 p-4 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          Auto-Layout Graph System
        </h1>
        <div className="flex flex-col gap-4 h-full">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            className="flex-1 basis-3/4 p-3 border border-slate-300 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
            placeholder="Enter connections like:&#10;square connected triangle;&#10;triangle connected circle;&#10;circle connected square"
          />
          <div className="basis-1/4 flex flex-col gap-2">
            <button
              onClick={handleApply}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
            >
              Apply
            </button>
            <div className="text-xs text-slate-600 space-y-1">
              <div><strong>Shapes:</strong></div>
              <div>square, circle, triangle</div>
              <div>rhombus, pentagon, hexagon</div>
              <div className="mt-2 text-slate-500">Ctrl+Enter to apply</div>
            </div>
          </div>

           <div className=" bg-white border-t border-slate-200 p-3 text-sm text-slate-600">
            <strong>Tip:</strong> The graph auto-organizes using physics simulation. 
            Scroll to zoom, drag to pan.
          </div>
        </div>
      </div>
      
      <div className="basis-2/3 flex-1 overflow-hidden bg-slate-100">
        <GraphCanvas data={graphData} />
      </div>
    </div>
  );
};

export default App;