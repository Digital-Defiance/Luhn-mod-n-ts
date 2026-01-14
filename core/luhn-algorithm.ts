import { ILuhnValidator } from '../interfaces';
import { BaseValidator } from '../validators/base-validator';

export class LuhnAlgorithm implements ILuhnValidator {
  constructor(private readonly baseValidator: BaseValidator) {}

  calculate(digits: number[], base: number): number {
    this.baseValidator.validate(base);
    const lookupTable = this.buildLookupTable(base);
    const sum = this.computeSum(digits, lookupTable);
    return (sum * (base - 1)) % base;
  }

  validate(digits: number[], base: number): boolean {
    this.baseValidator.validate(base);
    if (digits.length === 0) return false;

    const checkDigit = digits[digits.length - 1];
    const payload = digits.slice(0, -1);
    return checkDigit === this.calculate(payload, base);
  }

  private buildLookupTable(base: number): number[] {
    const table = new Array<number>(base);
    let offset = 0;

    for (let i = 0; i < base; i += 2) {
      table[offset++] = i;
    }
    for (let i = 1; i < base; i += 2) {
      table[offset++] = i;
    }

    return table;
  }

  private computeSum(digits: number[], lookupTable: number[]): number {
    const lengthMod = digits.length % 2;
    return digits.reduce((sum, digit, index) => {
      const value = index % 2 === lengthMod ? digit : lookupTable[digit];
      return sum + value;
    }, 0);
  }
}
