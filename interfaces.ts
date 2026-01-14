export interface ILuhnValidator {
  calculate(digits: number[], base: number): number;
  validate(digits: number[], base: number): boolean;
}

export interface IDigitConverter<T> {
  toDigits(value: T, base: number): number[];
  fromDigits(digits: number[], base: number): T;
}

export interface ICheckDigitService<T> {
  calculate(value: T, base?: number): number;
  append(value: T, base?: number): T;
  validate(value: T, base?: number): boolean;
}
