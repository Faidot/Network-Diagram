import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { 
  Globe, 
  Router, 
  Shield, 
  Network, 
  Wifi, 
  Server, 
  Video, 
  Camera, 
  Users, 
  Settings,
  HardDrive,
  Monitor
} from 'lucide-react';

interface NetworkNodeData {
  label: string;
  type: string;
  details?: string[];
  icon?: string;
}

const iconMap: Record<string, React.ElementType> = {
  globe: Globe,
  router: Router,
  shield: Shield,
  network: Network,
  wifi: Wifi,
  server: Server,
  video: Video,
  camera: Camera,
  users: Users,
  settings: Settings,
  harddrive: HardDrive,
  monitor: Monitor,
};

const typeStyles: Record<string, string> = {
  internet: 'node-internet',
  router: 'node-router',
  firewall: 'node-firewall',
  switch: 'node-switch',
  ap: 'node-ap',
  server: 'node-server',
  nvr: 'node-nvr',
  camera: 'node-camera',
  user: 'node-user',
  controller: 'node-controller',
};

function NetworkNode(props: NodeProps) {
  const { data, selected } = props;
  const nodeData = (data as unknown) as NetworkNodeData;
  const IconComponent = nodeData.icon ? iconMap[nodeData.icon] : Server;
  const nodeClass = typeStyles[nodeData.type] || 'node-server';

  return (
    <div className={`network-node ${nodeClass} p-3 min-w-[140px] ${selected ? 'ring-2 ring-blue-400 ring-offset-2' : ''}`}>
      <Handle type="target" position={Position.Top} className="!bg-gray-400 !w-3 !h-3" />
      
      <div className="flex flex-col items-center gap-2">
        <div className="p-2 bg-white/20 rounded-full">
          <IconComponent className="w-6 h-6" />
        </div>
        
        <div className="text-center">
          <div className="font-semibold text-sm">{nodeData.label}</div>
          {nodeData.details && nodeData.details.length > 0 && (
            <div className="mt-1 text-xs opacity-90 space-y-0.5">
              {nodeData.details.map((detail: string, idx: number) => (
                <div key={idx} className="text-[10px]">{detail}</div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <Handle type="source" position={Position.Bottom} className="!bg-gray-400 !w-3 !h-3" />
    </div>
  );
}

export default memo(NetworkNode);
