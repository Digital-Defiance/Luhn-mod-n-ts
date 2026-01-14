import { CheckDigitService } from '../services/check-digit-service';
import { LuhnAlgorithm } from '../core/luhn-algorithm';
import { BaseValidator } from '../validators/base-validator';
import { ArrayDigitConverter, StringDigitConverter } from '../converters/digit-converters';

describe('CheckDigitService', () => {
  let validator: BaseValidator;
  let luhn: LuhnAlgorithm;

  beforeEach(() => {
    validator = new BaseValidator();
    luhn = new LuhnAlgorithm(validator);
  });

  describe('with ArrayDigitConverter', () => {
    let service: CheckDigitService<number[]>;

    beforeEach(() => {
      service = new CheckDigitService(luhn, new ArrayDigitConverter());
    });

    it('should calculate check digit', () => {
      expect(service.calculate([1, 2, 3])).toBe(0);
    });

    it('should append check digit', () => {
      expect(service.append([1, 2, 3])).toEqual([1, 2, 3, 0]);
    });

    it('should validate with check digit', () => {
      expect(service.validate([1, 2, 3, 0])).toBe(true);
      expect(service.validate([1, 2, 3, 5])).toBe(false);
    });

    it('should work with different bases', () => {
      const checkDigit = service.calculate([15, 14, 13], 16);
      const withCheck = service.append([15, 14, 13], 16);
      expect(service.validate(withCheck, 16)).toBe(true);
    });
  });

  describe('with StringDigitConverter', () => {
    let service: CheckDigitService<string>;

    beforeEach(() => {
      service = new CheckDigitService(luhn, new StringDigitConverter());
    });

    it('should calculate check digit', () => {
      expect(service.calculate('123')).toBe(0);
    });

    it('should append check digit', () => {
      expect(service.append('123')).toBe('1230');
    });

    it('should validate with check digit', () => {
      expect(service.validate('1230')).toBe(true);
      expect(service.validate('1235')).toBe(false);
    });

    it('should work with base 16', () => {
      const withCheck = service.append('abc', 16);
      expect(service.validate(withCheck, 16)).toBe(true);
    });
  });

  describe('custom default base', () => {
    it('should use custom default base', () => {
      const service = new CheckDigitService(luhn, new ArrayDigitConverter(), 16);
      const withCheck = service.append([15, 14, 13]);
      expect(service.validate(withCheck)).toBe(true);
    });
  });
});
