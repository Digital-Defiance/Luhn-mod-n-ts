export class InvalidBaseError extends Error {
  constructor(base: number, minBase: number, maxBase: number) {
    super(`Invalid base ${base}. Base must be between ${minBase} and ${maxBase}.`);
    this.name = 'InvalidBaseError';
  }
}

export class InvalidInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidInputError';
  }
}
