import type { LearningMission } from '../types/learning';

export const learningMissions: LearningMission[] = [
  {
    id: 'company-18-hosts',
    title: 'Empresa com 18 hosts',
    description:
      'Uma pequena empresa precisa conectar 18 dispositivos no mesmo segmento de rede.',
    requiredHosts: 18,
    difficulty: 'Iniciante',
    pedagogicalGoal: 'Relacionar quantidade de hosts com bits restantes.',
    recommendedCidr: 27,
  },
  {
    id: 'company-30-hosts',
    title: 'Setor com 30 hosts',
    description:
      'Um setor administrativo precisa de enderecos para 30 hosts utilizaveis.',
    requiredHosts: 30,
    difficulty: 'Iniciante',
    pedagogicalGoal: 'Reconhecer o limite exato de uma rede /27.',
    recommendedCidr: 27,
  },
  {
    id: 'company-60-hosts',
    title: 'Empresa com 60 hosts',
    description:
      'Uma filial precisa de uma sub-rede para 60 dispositivos e pouca sobra.',
    requiredHosts: 60,
    difficulty: 'Iniciante',
    pedagogicalGoal: 'Entender por que /26 entrega 62 hosts utilizaveis.',
    recommendedCidr: 26,
  },
  {
    id: 'company-126-hosts',
    title: 'Empresa com 126 hosts',
    description:
      'Uma rede corporativa precisa acomodar 126 hosts no mesmo broadcast domain.',
    requiredHosts: 126,
    difficulty: 'Intermediario',
    pedagogicalGoal: 'Identificar a capacidade maxima de uma rede /25.',
    recommendedCidr: 25,
  },
  {
    id: 'company-250-hosts',
    title: 'Empresa com 250 hosts',
    description:
      'Uma unidade grande precisa enderecar 250 hosts sem dividir o segmento.',
    requiredHosts: 250,
    difficulty: 'Intermediario',
    pedagogicalGoal: 'Comparar /24 com prefixos menores e maior desperdicio.',
    recommendedCidr: 24,
  },
  {
    id: 'point-to-point-link',
    title: 'Enlace ponto-a-ponto',
    description:
      'Dois roteadores precisam de enderecos em um enlace dedicado entre eles.',
    requiredHosts: 2,
    difficulty: 'Intermediario',
    pedagogicalGoal: 'Conhecer o uso especial de /31 em enlaces ponto-a-ponto.',
    recommendedCidr: 31,
  },
  {
    id: 'small-lab-6-hosts',
    title: 'Laboratorio com 6 hosts',
    description:
      'Um laboratorio temporario precisa de seis maquinas na mesma sub-rede.',
    requiredHosts: 6,
    difficulty: 'Iniciante',
    pedagogicalGoal: 'Visualizar como /29 entrega exatamente 6 hosts.',
    recommendedCidr: 29,
  },
  {
    id: 'camera-vlan-14-hosts',
    title: 'VLAN de cameras',
    description:
      'Uma VLAN de seguranca precisa conectar 14 cameras IP em uma planta.',
    requiredHosts: 14,
    difficulty: 'Iniciante',
    pedagogicalGoal: 'Associar /28 a 14 hosts utilizaveis.',
    recommendedCidr: 28,
  },
  {
    id: 'wifi-100-hosts',
    title: 'Wi-Fi para 100 hosts',
    description:
      'Uma rede Wi-Fi de visitantes deve suportar ate 100 dispositivos simultaneos.',
    requiredHosts: 100,
    difficulty: 'Intermediario',
    pedagogicalGoal: 'Escolher /25 por capacidade e eficiencia.',
    recommendedCidr: 25,
  },
  {
    id: 'branch-500-hosts',
    title: 'Filial com 500 hosts',
    description:
      'Uma filial em crescimento precisa enderecar 500 hosts em uma unica rede.',
    requiredHosts: 500,
    difficulty: 'Avancado',
    pedagogicalGoal:
      'Perceber quando e necessario reduzir o prefixo abaixo de /24.',
    recommendedCidr: 23,
  },
  {
    id: 'datacenter-1000-hosts',
    title: 'Datacenter com 1000 hosts',
    description:
      'Um segmento de datacenter precisa comportar aproximadamente 1000 interfaces.',
    requiredHosts: 1000,
    difficulty: 'Avancado',
    pedagogicalGoal: 'Aplicar calculo de hosts para prefixos amplos.',
    recommendedCidr: 22,
  },
  {
    id: 'host-route-loopback',
    title: 'Loopback de roteador',
    description:
      'Uma interface loopback precisa representar um unico endereco de host.',
    requiredHosts: 1,
    difficulty: 'Avancado',
    pedagogicalGoal: 'Entender o uso de /32 como rota de host.',
    recommendedCidr: 32,
  },
];
