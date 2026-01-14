import { LuhnAlgorithm } from '../core/luhn-algorithm';
import { BaseValidator } from '../validators/base-validator';

describe('LuhnAlgorithm', () => {
  let validator: BaseValidator;
  let luhn: LuhnAlgorithm;

  beforeEach(() => {
    validator = new BaseValidator();
    luhn = new LuhnAlgorithm(validator);
  });

  describe('calculate', () => {
    it('should calculate check digit for base 10', () => {
      expect(luhn.calculate([7, 9, 9, 2, 7, 3, 9, 8, 7, 1], 10)).toBe(3);
    });

    it('should calculate check digit for base 16', () => {
      expect(luhn.calculate([15, 14, 13, 12], 16)).toBe(14);
    });

    it('should calculate check digit for base 2', () => {
      expect(luhn.calculate([1, 0, 1], 2)).toBe(0);
    });

    it('should handle single digit', () => {
      expect(luhn.calculate([5], 10)).toBe(9);
    });

    it('should handle empty array', () => {
      expect(luhn.calculate([], 10)).toBe(0);
    });

    it('should throw error for invalid base', () => {
      expect(() => luhn.calculate([1, 2], 1)).toThrow();
      expect(() => luhn.calculate([1, 2], 17)).toThrow();
    });
  });

  describe('validate', () => {
    it('should validate correct check digit', () => {
      expect(luhn.validate([1, 2, 3, 0], 10)).toBe(true);
    });

    it('should reject incorrect check digit', () => {
      expect(luhn.validate([1, 2, 3, 5], 10)).toBe(false);
    });

    it('should return false for empty array', () => {
      expect(luhn.validate([], 10)).toBe(false);
    });

    it('should validate base 16', () => {
      const payload = [15, 14, 13, 12];
      const checkDigit = luhn.calculate(payload, 16);
      expect(luhn.validate([...payload, checkDigit], 16)).toBe(true);
    });
  });
});
