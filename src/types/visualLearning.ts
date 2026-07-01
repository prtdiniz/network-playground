export type AddressSpaceBlock = {
  id: string;
  index: number;
  cidr: number;
  label: string;
  network: string;
  broadcast: string;
  hosts: string;
};

export type TimelineStep = {
  id: string;
  title: string;
  value: string;
};

export type SubnetTreeNode = {
  id: string;
  label: string;
  depth: number;
  children: SubnetTreeNode[];
};

export type ComparisonRow = {
  label: string;
  baseline: string;
  current: string;
};
