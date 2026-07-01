export type Ipv4Octets = [number, number, number, number];

export type SubnetWarning = {
  title: string;
  message: string;
};

export type BinaryBit = {
  value: '0' | '1';
  index: number;
  octetIndex: number;
  isNetwork: boolean;
  isBorrowed: boolean;
};

export type BinaryOctet = {
  decimal: number;
  bits: BinaryBit[];
};

export type SubnetResult = {
  ip: string;
  cidr: number;
  classfulPrefix: number;
  borrowedBits: number;
  hostBits: number;
  networkId: string;
  broadcast: string;
  firstHost: string;
  lastHost: string;
  usableHosts: string;
  totalAddresses: string;
  decimalMask: string;
  binaryMask: string;
  wildcard: string;
  blockSize: number;
  subnetCount: string;
  binaryAddress: BinaryOctet[];
  warnings: SubnetWarning[];
  explanation: {
    borrowedBits: string;
    subnetCalculation: string;
    hostCalculation: string;
    simpleExplanation: string;
  };
};

export type ValidationResult =
  { ok: true; octets: Ipv4Octets } | { ok: false; errors: string[] };
