import { ReactFlowProvider } from '@xyflow/react';
import { Toaster } from '@/components/ui/sonner';
import NetworkDiagram from './components/network/NetworkDiagram';
import { Network, Download, Info } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Network className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Network Topology Diagram</h1>
                <p className="text-sm text-gray-500">Interactive network visualization with export capabilities</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-full">
                <Info className="w-4 h-4" />
                <span>Drag to pan • Scroll to zoom • Click nodes to select</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-4 min-h-[600px]">
        <div className="flex-1 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 relative">
          <ReactFlowProvider>
            <div className="absolute inset-0">
              <NetworkDiagram />
            </div>
          </ReactFlowProvider>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-4">
              <span>Network Infrastructure Visualization</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">Dual ISP Setup</span>
            </div>
            <div className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              <span>Use Export button to save diagram</span>
            </div>
          </div>
        </div>
      </footer>

      <Toaster position="bottom-center" />
    </div>
  );
}

export default App;
