import { BaseValidator } from '../validators/base-validator';
import { InvalidBaseError } from '../errors';

describe('BaseValidator', () => {
  let validator: BaseValidator;

  beforeEach(() => {
    validator = new BaseValidator();
  });

  describe('validate', () => {
    it('should accept base 2', () => {
      expect(() => validator.validate(2)).not.toThrow();
    });

    it('should accept base 10', () => {
      expect(() => validator.validate(10)).not.toThrow();
    });

    it('should accept base 16', () => {
      expect(() => validator.validate(16)).not.toThrow();
    });

    it('should reject base 1', () => {
      expect(() => validator.validate(1)).toThrow(InvalidBaseError);
    });

    it('should reject base 17', () => {
      expect(() => validator.validate(17)).toThrow(InvalidBaseError);
    });

    it('should reject negative base', () => {
      expect(() => validator.validate(-1)).toThrow(InvalidBaseError);
    });
  });

  describe('isValid', () => {
    it('should return true for valid bases', () => {
      expect(validator.isValid(2)).toBe(true);
      expect(validator.isValid(10)).toBe(true);
      expect(validator.isValid(16)).toBe(true);
    });

    it('should return false for invalid bases', () => {
      expect(validator.isValid(1)).toBe(false);
      expect(validator.isValid(17)).toBe(false);
      expect(validator.isValid(-1)).toBe(false);
    });
  });

  describe('custom range', () => {
    it('should accept custom min and max', () => {
      const customValidator = new BaseValidator(5, 12);
      expect(() => customValidator.validate(5)).not.toThrow();
      expect(() => customValidator.validate(12)).not.toThrow();
      expect(() => customValidator.validate(4)).toThrow();
      expect(() => customValidator.validate(13)).toThrow();
    });
  });
});
