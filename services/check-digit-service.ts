import { ICheckDigitService, IDigitConverter, ILuhnValidator } from '../interfaces';

export class CheckDigitService<T> implements ICheckDigitService<T> {
  constructor(
    private readonly validator: ILuhnValidator,
    private readonly converter: IDigitConverter<T>,
    private readonly defaultBase: number = 10
  ) {}

  calculate(value: T, base: number = this.defaultBase): number {
    const digits = this.converter.toDigits(value, base);
    return this.validator.calculate(digits, base);
  }

  append(value: T, base: number = this.defaultBase): T {
    const digits = this.converter.toDigits(value, base);
    const checkDigit = this.validator.calculate(digits, base);
    return this.converter.fromDigits([...digits, checkDigit], base);
  }

  validate(value: T, base: number = this.defaultBase): boolean {
    const digits = this.converter.toDigits(value, base);
    return this.validator.validate(digits, base);
  }
}
