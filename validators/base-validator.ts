import { InvalidBaseError } from '../errors';

export class BaseValidator {
  constructor(
    private readonly minBase: number = 2,
    private readonly maxBase: number = 16
  ) {}

  validate(base: number): void {
    if (base < this.minBase || base > this.maxBase) {
      throw new InvalidBaseError(base, this.minBase, this.maxBase);
    }
  }

  isValid(base: number): boolean {
    return base >= this.minBase && base <= this.maxBase;
  }
}
