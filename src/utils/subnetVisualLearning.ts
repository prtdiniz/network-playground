import {
  bigIntToIpv4,
  calculateSubnet,
  cidrToMaskBigInt,
  octetsToBigInt,
  validateIpv4,
} from '../services/ipv4Subnetting';
import type { SubnetResult } from '../types/subnet';
import type {
  AddressSpaceBlock,
  ComparisonRow,
  SubnetTreeNode,
  TimelineStep,
} from '../types/visualLearning';
import { formatBigInt, formatPowerOfTwo } from './format';

const MAX_VISIBLE_BLOCKS = 64;
const MAX_TREE_DEPTH = 4;
const IPV4_BITS = 32;
const MAX_IPV4 = 2n ** 32n - 1n;

function parseFormattedInteger(value: string): bigint {
  return BigInt(value.replace(/\D/g, '') || '0');
}

function getNetworkAddress(ip: string, cidr: number): bigint {
  const parsed = validateIpv4(ip);

  if (!parsed.ok) {
    return 0n;
  }

  return octetsToBigInt(parsed.octets) & cidrToMaskBigInt(cidr);
}

function getBroadcastAddress(network: bigint, cidr: number): bigint {
  const wildcard = MAX_IPV4 ^ cidrToMaskBigInt(cidr);

  return network | wildcard;
}

function getUsableHostsForPrefix(cidr: number): bigint {
  const hostBits = IPV4_BITS - cidr;
  const total = 2n ** BigInt(hostBits);

  if (cidr === 32) {
    return 1n;
  }

  if (cidr === 31) {
    return 2n;
  }

  return total > 2n ? total - 2n : 0n;
}

export function buildAddressSpaceBlocks(
  result: SubnetResult,
): AddressSpaceBlock[] {
  const rawBlockCount = Number(
    parseFormattedInteger(result.subnetCount) > BigInt(MAX_VISIBLE_BLOCKS)
      ? BigInt(MAX_VISIBLE_BLOCKS)
      : parseFormattedInteger(result.subnetCount),
  );
  const blockCount = Math.max(1, rawBlockCount);
  const basePrefix = Math.min(result.classfulPrefix, result.cidr);
  const baseNetwork = getNetworkAddress(result.ip, basePrefix);
  const blockSize = 2n ** BigInt(IPV4_BITS - result.cidr);

  return Array.from({ length: blockCount }, (_, index) => {
    const network = baseNetwork + blockSize * BigInt(index);
    const broadcast = getBroadcastAddress(network, result.cidr);

    return {
      id: `${result.cidr}-${index}`,
      index,
      cidr: result.cidr,
      label: `${bigIntToIpv4(network)}/${result.cidr}`,
      network: bigIntToIpv4(network),
      broadcast: bigIntToIpv4(broadcast),
      hosts: formatBigInt(getUsableHostsForPrefix(result.cidr)),
    };
  });
}

export function buildSubnetTree(result: SubnetResult): SubnetTreeNode {
  const maxDepth = Math.min(result.borrowedBits, MAX_TREE_DEPTH);

  function buildNode(depth: number, path: string): SubnetTreeNode {
    const prefix = result.classfulPrefix + depth;
    const node: SubnetTreeNode = {
      id: `${prefix}-${path || 'root'}`,
      label: `/${prefix}${path ? ` bloco ${path}` : ''}`,
      depth,
      children: [],
    };

    if (depth < maxDepth) {
      node.children = [
        buildNode(depth + 1, `${path}0`),
        buildNode(depth + 1, `${path}1`),
      ];
    }

    return node;
  }

  return buildNode(0, '');
}

export function buildTimeline(
  result: SubnetResult,
  previousCidr?: number,
): TimelineStep[] {
  const changedFrom =
    previousCidr === undefined || previousCidr === result.cidr
      ? `Base /${result.classfulPrefix}`
      : `Mudou de /${previousCidr}`;
  const borrowedDelta =
    previousCidr === undefined
      ? result.borrowedBits
      : result.cidr - previousCidr;

  return [
    {
      id: 'start',
      title: changedFrom,
      value: `Agora /${result.cidr}`,
    },
    {
      id: 'borrowed',
      title:
        borrowedDelta === 0
          ? 'Bits emprestados mantidos'
          : `${Math.abs(borrowedDelta)} bit(s) ${borrowedDelta > 0 ? 'entraram na rede' : 'voltaram para hosts'}`,
      value: `${result.borrowedBits} bit(s) emprestado(s) no total`,
    },
    {
      id: 'subnets',
      title: 'Cada bit dobra as sub-redes',
      value: `2^${result.borrowedBits} = ${result.subnetCount}`,
    },
    {
      id: 'hosts',
      title: `${result.hostBits} bit(s) ficaram para hosts`,
      value: `${result.usableHosts} hosts utilizaveis`,
    },
  ];
}

export function buildSmartExplanation(
  result: SubnetResult,
  previousCidr?: number,
): string[] {
  const previous = previousCidr ?? result.classfulPrefix;
  const delta = result.cidr - previous;
  const direction =
    delta > 0
      ? `Foram emprestados ${delta} bit(s) nesta alteracao.`
      : delta < 0
        ? `${Math.abs(delta)} bit(s) voltaram para a area de hosts.`
        : `O prefixo permaneceu em /${result.cidr}.`;
  const totalAddresses = formatPowerOfTwo(result.hostBits);

  return [
    `O prefixo mudou de /${previous} para /${result.cidr}.`,
    direction,
    `Ao todo, ${result.borrowedBits} bit(s) estao emprestados para formar sub-redes.`,
    `Cada bit emprestado dobra o numero de sub-redes: 2^${result.borrowedBits} = ${result.subnetCount}.`,
    `Restaram ${result.hostBits} bit(s) para hosts: 2^${result.hostBits} = ${totalAddresses} enderecos.`,
    `${result.usableHosts} host(s) ficam utilizaveis neste prefixo.`,
  ];
}

export function buildComparisonRows(result: SubnetResult): ComparisonRow[] {
  const baseline = calculateSubnet(result.ip, result.classfulPrefix);

  return [
    {
      label: 'Network',
      baseline: baseline.networkId,
      current: result.networkId,
    },
    {
      label: 'Broadcast',
      baseline: baseline.broadcast,
      current: result.broadcast,
    },
    {
      label: 'Hosts',
      baseline: baseline.usableHosts,
      current: result.usableHosts,
    },
    {
      label: 'Sub-redes',
      baseline: baseline.subnetCount,
      current: result.subnetCount,
    },
    {
      label: 'Mascara',
      baseline: baseline.decimalMask,
      current: result.decimalMask,
    },
    {
      label: 'Wildcard',
      baseline: baseline.wildcard,
      current: result.wildcard,
    },
    {
      label: 'Bits',
      baseline: `${baseline.borrowedBits} emprestados / ${baseline.hostBits} host`,
      current: `${result.borrowedBits} emprestados / ${result.hostBits} host`,
    },
  ];
}
