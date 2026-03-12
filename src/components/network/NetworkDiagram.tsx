import { useCallback, useRef, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  type Connection,
  type Edge,
  type Node,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { toPng, toSvg } from 'html-to-image';
import NetworkNode from './NetworkNode';
import { Download, Image as ImageIcon, FileImage, Save, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

const nodeTypes = {
  networkNode: NetworkNode,
};

import defaultTopology from './defaultTopology.json';

const initialNodes = defaultTopology.nodes as Node[];
const initialEdges = defaultTopology.edges as Edge[];

function NetworkDiagram() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [exporting, setExporting] = useState(false);
  const flowRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const handleExportPng = async () => {
    if (!flowRef.current) return;
    try {
      setExporting(true);
      const dataUrl = await toPng(flowRef.current, {
        backgroundColor: '#ffffff',
        quality: 1,
        pixelRatio: 2,
      });
      const link = document.createElement('a');
      link.download = 'network-topology.png';
      link.href = dataUrl;
      link.click();
      toast.success('Network diagram exported as PNG');
    } catch (error) {
      toast.error('Failed to export diagram');
      console.error('Export error:', error);
    } finally {
      setExporting(false);
    }
  };

  const handleExportSvg = async () => {
    if (!flowRef.current) return;
    try {
      setExporting(true);
      const dataUrl = await toSvg(flowRef.current, {
        backgroundColor: '#ffffff',
        quality: 1,
        pixelRatio: 2,
      });
      const link = document.createElement('a');
      link.download = 'network-topology.svg';
      link.href = dataUrl;
      link.click();
      toast.success('Network diagram exported as SVG');
    } catch (error) {
      toast.error('Failed to export diagram');
      console.error('Export error:', error);
    } finally {
      setExporting(false);
    }
  };

  const handleExportJson = () => {
    const topology = { nodes, edges };
    const dataStr = JSON.stringify(topology, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const link = document.createElement('a');
    link.download = 'topology.json';
    link.href = dataUri;
    link.click();
    toast.success('Configuration exported as JSON');
  };

  const handleImportJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        if (json.nodes && json.edges) {
          setNodes(json.nodes);
          setEdges(json.edges);
          toast.success('Configuration loaded successfully');
        } else {
          toast.error('Invalid configuration format');
        }
      } catch (error) {
        toast.error('Failed to parse JSON file');
      }
    };
    reader.readAsText(file);
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full h-full relative">
      <div ref={flowRef} className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-left"
          minZoom={0.3}
          maxZoom={1.5}
          defaultEdgeOptions={{
            type: 'smoothstep',
            animated: false,
            style: { strokeWidth: 2, stroke: '#64748b' },
          }}
        >
          <Background color="#94a3b8" gap={20} size={1} />
          <Controls className="shadow-lg" />
          <MiniMap
            nodeStrokeWidth={3}
            zoomable
            pannable
            className="!w-48 !h-32"
            maskColor="rgba(0, 0, 0, 0.1)"
            nodeColor={(node) => {
              const colors: Record<string, string> = {
                internet: '#3b82f6',
                router: '#f59e0b',
                firewall: '#ef4444',
                switch: '#10b981',
                ap: '#8b5cf6',
                server: '#06b6d4',
                nvr: '#f97316',
                camera: '#6b7280',
                user: '#6366f1',
                controller: '#ec4899',
              };
              return colors[node.data?.type as string] || '#6b7280';
            }}
          />

          <Panel position="top-left" className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-4 m-4">
            <h3 className="font-semibold text-sm mb-3 text-gray-700">Network Legend</h3>
            <div className="space-y-2">
              <div className="legend-item"><div className="legend-color bg-gradient-to-br from-blue-500 to-blue-700"></div><span>Internet/ISP</span></div>
              <div className="legend-item"><div className="legend-color bg-gradient-to-br from-amber-500 to-amber-700"></div><span>Router/L3</span></div>
              <div className="legend-item"><div className="legend-color bg-gradient-to-br from-red-500 to-red-700"></div><span>Security/FW</span></div>
              <div className="legend-item"><div className="legend-color bg-gradient-to-br from-emerald-500 to-emerald-700"></div><span>Network Switching</span></div>
              <div className="legend-item"><div className="legend-color bg-gradient-to-br from-purple-500 to-purple-700"></div><span>Access Points</span></div>
              <div className="legend-item"><div className="legend-color bg-gradient-to-br from-cyan-500 to-cyan-700"></div><span>Enterprise Servers</span></div>
              <div className="legend-item"><div className="legend-color bg-gradient-to-br from-orange-500 to-orange-700"></div><span>Security Storage</span></div>
              <div className="legend-item"><div className="legend-color bg-gradient-to-br from-indigo-500 to-indigo-700"></div><span>Host Devices</span></div>
            </div>
          </Panel>

          <Panel position="top-right" className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-4 m-4 max-w-xs overflow-y-auto max-h-[80vh]">
            <h3 className="font-semibold text-sm mb-3 text-gray-700">System Architecture</h3>
            <div className="space-y-3 text-xs">
              <div className="p-2 bg-blue-50 rounded border border-blue-200">
                <div className="font-semibold text-blue-800">Executive Gateway</div>
                <div className="text-gray-600 mt-1">Isolated MikroTik Cloud Core infrastructure for executive management.</div>
              </div>
              <div className="p-2 bg-emerald-50 rounded border border-emerald-200">
                <div className="font-semibold text-emerald-800">Distribution Layer</div>
                <div className="text-gray-600 mt-1">Cisco Catalyst 1000 Series distribution aggregate from pfSense core firewall.</div>
              </div>
              <div className="p-2 bg-purple-50 rounded border border-purple-200">
                <div className="font-semibold text-purple-800">Core Infrastructure</div>
                <div className="text-gray-600 mt-1">Dual Cisco Catalyst 4948E Managed Core switches with Ruckus ZoneDirector WLAN.</div>
              </div>
              <div className="p-2 bg-orange-50 rounded border border-orange-200">
                <div className="font-semibold text-orange-800">Surveillance Cluster</div>
                <div className="text-gray-600 mt-1">High-availability NVR storage fed by multiple Cisco 2960-X access nodes.</div>
              </div>
              <div className="p-2 bg-cyan-50 rounded border border-cyan-200">
                <div className="font-semibold text-cyan-800">Enterprise Server Farm</div>
                <div className="text-gray-600 mt-1">AD Domain, Proxmox Cluster, and ZFS Archival storage architecture.</div>
              </div>
            </div>
          </Panel>

          <Panel position="bottom-right" className="m-4 flex gap-2">
            <input
              type="file"
              accept=".json"
              ref={fileInputRef}
              onChange={handleImportJson}
              className="hidden"
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="export-btn bg-blue-600 hover:bg-blue-700 text-white shadow-lg">
                  <Download className="w-4 h-4 mr-2" />
                  {exporting ? 'Working...' : 'Manage Configuration'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={handleExportJson}>
                  <Save className="w-4 h-4 mr-2" />
                  Save as JSON
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => fileInputRef.current?.click()}>
                  <Upload className="w-4 h-4 mr-2" />
                  Load from JSON
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleExportPng}>
                  <FileImage className="w-4 h-4 mr-2" />
                  Export as PNG
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleExportSvg}>
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Export as SVG
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Panel>
        </ReactFlow>
      </div>
    </div>
  );
}

export default NetworkDiagram;
