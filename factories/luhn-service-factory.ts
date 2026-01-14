import { LuhnAlgorithm } from '../core/luhn-algorithm';
import { BaseValidator } from '../validators/base-validator';
import { CheckDigitService } from '../services/check-digit-service';
import {
  ArrayDigitConverter,
  StringDigitConverter,
  NumberDigitConverter,
  BigIntDigitConverter,
} from '../converters/digit-converters';

export class LuhnServiceFactory {
  private static baseValidator = new BaseValidator();
  private static luhnAlgorithm = new LuhnAlgorithm(this.baseValidator);

  static createArrayService(): CheckDigitService<number[]> {
    return new CheckDigitService(this.luhnAlgorithm, new ArrayDigitConverter());
  }

  static createStringService(): CheckDigitService<string> {
    return new CheckDigitService(this.luhnAlgorithm, new StringDigitConverter());
  }

  static createNumberService(): CheckDigitService<number> {
    return new CheckDigitService(this.luhnAlgorithm, new NumberDigitConverter());
  }

  static createBigIntService(): CheckDigitService<bigint> {
    return new CheckDigitService(this.luhnAlgorithm, new BigIntDigitConverter());
  }
}
