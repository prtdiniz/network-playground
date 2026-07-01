import type {
  BinaryOctet,
  Ipv4Octets,
  SubnetResult,
  ValidationResult,
} from '../types/subnet';
import { formatBigInt, formatPowerOfTwo } from '../utils/format';

const IPV4_BITS = 32;
const OCTET_BITS = 8;
const MAX_IPV4 = 2n ** 32n - 1n;

export function validateIpv4(input: string): ValidationResult {
  const value = input.trim();

  if (!value) {
    return { ok: false, errors: ['Informe um endereco IPv4.'] };
  }

  const parts = value.split('.');

  if (parts.length !== 4) {
    return { ok: false, errors: ['O IPv4 precisa ter quatro octetos.'] };
  }

  const errors: string[] = [];
  const octets = parts.map((part, index) => {
    if (!/^\d+$/.test(part)) {
      errors.push(`O octeto ${index + 1} deve conter apenas numeros.`);
      return 0;
    }

    const number = Number(part);

    if (number < 0 || number > 255) {
      errors.push(`O octeto ${index + 1} deve estar entre 0 e 255.`);
    }

    return number;
  }) as Ipv4Octets;

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, octets };
}

export function validateCidr(cidr: number): string | null {
  if (!Number.isInteger(cidr)) {
    return 'O CIDR precisa ser um numero inteiro.';
  }

  if (cidr < 0 || cidr > 32) {
    return 'O CIDR deve estar entre 0 e 32.';
  }

  return null;
}

export function octetsToBigInt(octets: Ipv4Octets): bigint {
  return octets.reduce((address, octet) => (address << 8n) + BigInt(octet), 0n);
}

export function bigIntToOctets(address: bigint): Ipv4Octets {
  return [
    Number((address >> 24n) & 255n),
    Number((address >> 16n) & 255n),
    Number((address >> 8n) & 255n),
    Number(address & 255n),
  ];
}

export function octetsToIpv4(octets: Ipv4Octets): string {
  return octets.join('.');
}

export function bigIntToIpv4(address: bigint): string {
  return octetsToIpv4(bigIntToOctets(address));
}

export function cidrToMaskBigInt(cidr: number): bigint {
  if (cidr === 0) {
    return 0n;
  }

  return (MAX_IPV4 << BigInt(IPV4_BITS - cidr)) & MAX_IPV4;
}

export function cidrToMask(cidr: number): string {
  return bigIntToIpv4(cidrToMaskBigInt(cidr));
}

export function cidrToWildcard(cidr: number): string {
  return bigIntToIpv4(MAX_IPV4 ^ cidrToMaskBigInt(cidr));
}

export function maskToBinary(cidr: number): string {
  return bigIntToOctets(cidrToMaskBigInt(cidr))
    .map((octet) => octet.toString(2).padStart(8, '0'))
    .join('.');
}

export function getClassfulPrefix(octets: Ipv4Octets): number {
  const firstOctet = octets[0];

  if (firstOctet <= 127) {
    return 8;
  }

  if (firstOctet <= 191) {
    return 16;
  }

  return 24;
}

export function getBlockSize(cidr: number): number {
  if (cidr === 0) {
    return 256;
  }

  const relevantBits = cidr % OCTET_BITS;

  if (relevantBits === 0) {
    return 1;
  }

  return 2 ** (OCTET_BITS - relevantBits);
}

export function buildBinaryAddress(
  octets: Ipv4Octets,
  cidr: number,
  classfulPrefix: number,
): BinaryOctet[] {
  return octets.map((octet, octetIndex) => {
    const binary = octet.toString(2).padStart(OCTET_BITS, '0');
    const bits = binary.split('').map((value, bitIndex) => {
      const absoluteIndex = octetIndex * OCTET_BITS + bitIndex;

      return {
        value: value as '0' | '1',
        index: absoluteIndex,
        octetIndex,
        isNetwork: absoluteIndex < cidr,
        isBorrowed: absoluteIndex >= classfulPrefix && absoluteIndex < cidr,
      };
    });

    return { decimal: octet, bits };
  });
}

export function calculateSubnet(ipInput: string, cidr: number): SubnetResult {
  const parsed = validateIpv4(ipInput);
  const cidrError = validateCidr(cidr);

  if (!parsed.ok) {
    throw new Error(parsed.errors.join(' '));
  }

  if (cidrError) {
    throw new Error(cidrError);
  }

  const ip = octetsToBigInt(parsed.octets);
  const mask = cidrToMaskBigInt(cidr);
  const wildcard = MAX_IPV4 ^ mask;
  const network = ip & mask;
  const broadcast = network | wildcard;
  const hostBits = IPV4_BITS - cidr;
  const totalAddresses = 2n ** BigInt(hostBits);
  const classfulPrefix = getClassfulPrefix(parsed.octets);
  const borrowedBits = Math.max(0, cidr - classfulPrefix);
  const subnetCount = 2n ** BigInt(borrowedBits);

  const firstHost = cidr === 32 ? ip : cidr === 31 ? network : network + 1n;
  const lastHost = cidr === 32 ? ip : cidr === 31 ? broadcast : broadcast - 1n;
  const usableHosts =
    cidr === 32
      ? 1n
      : cidr === 31
        ? 2n
        : totalAddresses > 2n
          ? totalAddresses - 2n
          : 0n;

  const warnings = [];

  if (cidr === 0) {
    warnings.push({
      title: 'Rede padrao /0',
      message:
        'Este prefixo representa todo o espaco IPv4. Ele aparece muito em rotas default.',
    });
  }

  if (cidr === 31) {
    warnings.push({
      title: 'Prefixo /31',
      message:
        'Em enlaces ponto a ponto, os dois enderecos podem ser usados como extremidades do enlace.',
    });
  }

  if (cidr === 32) {
    warnings.push({
      title: 'Prefixo /32',
      message:
        'Este prefixo identifica um unico endereco, comum em rotas de host.',
    });
  }

  return {
    ip: octetsToIpv4(parsed.octets),
    cidr,
    classfulPrefix,
    borrowedBits,
    hostBits,
    networkId: bigIntToIpv4(network),
    broadcast: bigIntToIpv4(broadcast),
    firstHost: bigIntToIpv4(firstHost),
    lastHost: bigIntToIpv4(lastHost),
    usableHosts: formatBigInt(usableHosts),
    totalAddresses: formatBigInt(totalAddresses),
    decimalMask: cidrToMask(cidr),
    binaryMask: maskToBinary(cidr),
    wildcard: bigIntToIpv4(wildcard),
    blockSize: getBlockSize(cidr),
    subnetCount: formatBigInt(subnetCount),
    binaryAddress: buildBinaryAddress(parsed.octets, cidr, classfulPrefix),
    warnings,
    explanation: {
      borrowedBits: `${borrowedBits} bit(s) emprestado(s) em relacao ao prefixo classful /${classfulPrefix}.`,
      subnetCalculation: `Sub-redes = 2^${borrowedBits} = ${formatPowerOfTwo(borrowedBits)}.`,
      hostCalculation: `Hosts utilizaveis = 2^${hostBits} ${cidr >= 31 ? 'com regra especial' : '- 2'} = ${formatBigInt(usableHosts)}.`,
      simpleExplanation:
        'Os bits antes da barra CIDR identificam a rede. Os bits restantes identificam os hosts dentro dessa rede.',
    },
  };
}
