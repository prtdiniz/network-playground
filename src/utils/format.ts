export function formatPowerOfTwo(exponent: number): string {
  if (exponent < 0) {
    return '0';
  }

  return (2n ** BigInt(exponent)).toLocaleString('pt-BR');
}

export function formatBigInt(value: bigint): string {
  return value.toLocaleString('pt-BR');
}
