import { describe, expect, it } from 'vitest';
import {
  calculateSubnet,
  cidrToMask,
  cidrToWildcard,
  getBlockSize,
  validateIpv4,
} from '../src/services/ipv4Subnetting';

describe('ipv4 subnetting service', () => {
  it('validates IPv4 addresses', () => {
    expect(validateIpv4('192.168.1.10').ok).toBe(true);
    expect(validateIpv4('300.168.1.10').ok).toBe(false);
    expect(validateIpv4('192.168.1').ok).toBe(false);
    expect(validateIpv4('192.168.one.10').ok).toBe(false);
  });

  it('converts CIDR to decimal mask', () => {
    expect(cidrToMask(0)).toBe('0.0.0.0');
    expect(cidrToMask(24)).toBe('255.255.255.0');
    expect(cidrToMask(26)).toBe('255.255.255.192');
    expect(cidrToMask(32)).toBe('255.255.255.255');
  });

  it('converts CIDR to wildcard', () => {
    expect(cidrToWildcard(24)).toBe('0.0.0.255');
    expect(cidrToWildcard(26)).toBe('0.0.0.63');
    expect(cidrToWildcard(32)).toBe('0.0.0.0');
  });

  it('calculates a /26 subnet', () => {
    const result = calculateSubnet('192.168.10.34', 26);

    expect(result.networkId).toBe('192.168.10.0');
    expect(result.broadcast).toBe('192.168.10.63');
    expect(result.firstHost).toBe('192.168.10.1');
    expect(result.lastHost).toBe('192.168.10.62');
    expect(result.usableHosts).toBe('62');
    expect(result.decimalMask).toBe('255.255.255.192');
    expect(result.wildcard).toBe('0.0.0.63');
    expect(result.blockSize).toBe(64);
    expect(result.borrowedBits).toBe(2);
    expect(result.subnetCount).toBe('4');
  });

  it('calculates networks above 127 without signed integer overflow', () => {
    const result = calculateSubnet('200.10.5.130', 25);

    expect(result.networkId).toBe('200.10.5.128');
    expect(result.broadcast).toBe('200.10.5.255');
    expect(result.firstHost).toBe('200.10.5.129');
    expect(result.lastHost).toBe('200.10.5.254');
  });

  it('handles /31 and /32 special prefixes', () => {
    const pointToPoint = calculateSubnet('10.0.0.8', 31);
    const hostRoute = calculateSubnet('10.0.0.8', 32);

    expect(pointToPoint.usableHosts).toBe('2');
    expect(pointToPoint.firstHost).toBe('10.0.0.8');
    expect(pointToPoint.lastHost).toBe('10.0.0.9');
    expect(pointToPoint.warnings).toHaveLength(1);

    expect(hostRoute.usableHosts).toBe('1');
    expect(hostRoute.firstHost).toBe('10.0.0.8');
    expect(hostRoute.lastHost).toBe('10.0.0.8');
    expect(hostRoute.warnings).toHaveLength(1);
  });

  it('returns block sizes for relevant prefixes', () => {
    expect(getBlockSize(24)).toBe(1);
    expect(getBlockSize(25)).toBe(128);
    expect(getBlockSize(26)).toBe(64);
    expect(getBlockSize(30)).toBe(4);
  });
});
