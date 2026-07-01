import type { LucideIcon } from 'lucide-react';

export type LabStatus = 'available' | 'planned';

export type Lab = {
  id: string;
  title: string;
  description: string;
  status: LabStatus;
  level: 'Fundamentos' | 'Intermediario' | 'Avancado';
  icon: LucideIcon;
};
