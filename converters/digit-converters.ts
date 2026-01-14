import { IDigitConverter } from '../interfaces';
import { InvalidInputError } from '../errors';

export class ArrayDigitConverter implements IDigitConverter<number[]> {
  toDigits(value: number[], base: number): number[] {
    return [...value];
  }

  fromDigits(digits: number[], base: number): number[] {
    return [...digits];
  }
}

export class StringDigitConverter implements IDigitConverter<string> {
  toDigits(value: string, base: number): number[] {
    if (value.length === 0) {
      throw new InvalidInputError('Input string cannot be empty');
    }
    return value.split('').map(char => parseInt(char, base));
  }

  fromDigits(digits: number[], base: number): string {
    return digits.map(d => d.toString(base)).join('');
  }
}

export class NumberDigitConverter implements IDigitConverter<number> {
  toDigits(value: number, base: number): number[] {
    return value.toString(base).split('').map(char => parseInt(char, base));
  }

  fromDigits(digits: number[], base: number): number {
    return parseInt(digits.map(d => d.toString(base)).join(''), base);
  }
}

export class BigIntDigitConverter implements IDigitConverter<bigint> {
  toDigits(value: bigint, base: number): number[] {
    const digits: number[] = [];
    let n = value;
    const bigBase = BigInt(base);

    if (n === 0n) return [0];

    while (n > 0n) {
      digits.unshift(Number(n % bigBase));
      n /= bigBase;
    }

    return digits;
  }

  fromDigits(digits: number[], base: number): bigint {
    const bigBase = BigInt(base);
    let result = 0n;
    for (const digit of digits) {
      result = result * bigBase + BigInt(digit);
    }
    return result;
  }
}
