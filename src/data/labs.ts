import {
  Binary,
  Boxes,
  GitBranch,
  Layers3,
  Network,
  Route,
} from 'lucide-react';
import type { Lab } from '../types/lab';

export const labs: Lab[] = [
  {
    id: 'ipv4-subnet-visualizer',
    title: 'IPv4 Subnet Visualizer',
    description:
      'Explore CIDR, mascara, broadcast, wildcard e bits de rede em tempo real.',
    status: 'available',
    level: 'Fundamentos',
    icon: Binary,
  },
  {
    id: 'vlsm-planner',
    title: 'VLSM Planner',
    description: 'Planeje sub-redes com tamanhos variaveis por demanda.',
    status: 'planned',
    level: 'Intermediario',
    icon: Boxes,
  },
  {
    id: 'osi-stack',
    title: 'OSI Layer Explorer',
    description: 'Visualize encapsulamento e responsabilidades por camada.',
    status: 'planned',
    level: 'Fundamentos',
    icon: Layers3,
  },
  {
    id: 'static-routing',
    title: 'Static Routing Lab',
    description: 'Monte rotas estaticas e acompanhe o caminho dos pacotes.',
    status: 'planned',
    level: 'Intermediario',
    icon: Route,
  },
  {
    id: 'arp-table',
    title: 'ARP Playground',
    description: 'Entenda resolucao de enderecos e tabelas ARP.',
    status: 'planned',
    level: 'Fundamentos',
    icon: Network,
  },
  {
    id: 'packet-path',
    title: 'Packet Path',
    description: 'Inspecione decisoes de encaminhamento entre redes.',
    status: 'planned',
    level: 'Avancado',
    icon: GitBranch,
  },
];
