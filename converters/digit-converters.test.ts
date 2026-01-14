import {
  ArrayDigitConverter,
  StringDigitConverter,
  NumberDigitConverter,
  BigIntDigitConverter,
} from '../converters/digit-converters';
import { InvalidInputError } from '../errors';

describe('ArrayDigitConverter', () => {
  let converter: ArrayDigitConverter;

  beforeEach(() => {
    converter = new ArrayDigitConverter();
  });

  it('should convert array to digits', () => {
    expect(converter.toDigits([1, 2, 3], 10)).toEqual([1, 2, 3]);
  });

  it('should convert digits to array', () => {
    expect(converter.fromDigits([1, 2, 3], 10)).toEqual([1, 2, 3]);
  });

  it('should create new array instances', () => {
    const original = [1, 2, 3];
    const result = converter.toDigits(original, 10);
    expect(result).not.toBe(original);
  });
});

describe('StringDigitConverter', () => {
  let converter: StringDigitConverter;

  beforeEach(() => {
    converter = new StringDigitConverter();
  });

  describe('toDigits', () => {
    it('should convert base 10 string to digits', () => {
      expect(converter.toDigits('123', 10)).toEqual([1, 2, 3]);
    });

    it('should convert base 16 string to digits', () => {
      expect(converter.toDigits('abc', 16)).toEqual([10, 11, 12]);
    });

    it('should throw error for empty string', () => {
      expect(() => converter.toDigits('', 10)).toThrow(InvalidInputError);
    });
  });

  describe('fromDigits', () => {
    it('should convert digits to base 10 string', () => {
      expect(converter.fromDigits([1, 2, 3], 10)).toBe('123');
    });

    it('should convert digits to base 16 string', () => {
      expect(converter.fromDigits([10, 11, 12], 16)).toBe('abc');
    });
  });
});

describe('NumberDigitConverter', () => {
  let converter: NumberDigitConverter;

  beforeEach(() => {
    converter = new NumberDigitConverter();
  });

  describe('toDigits', () => {
    it('should convert number to digits', () => {
      expect(converter.toDigits(123, 10)).toEqual([1, 2, 3]);
    });

    it('should handle zero', () => {
      expect(converter.toDigits(0, 10)).toEqual([0]);
    });

    it('should handle base 16', () => {
      expect(converter.toDigits(255, 16)).toEqual([15, 15]);
    });
  });

  describe('fromDigits', () => {
    it('should convert digits to number', () => {
      expect(converter.fromDigits([1, 2, 3], 10)).toBe(123);
    });

    it('should handle base 16', () => {
      expect(converter.fromDigits([15, 15], 16)).toBe(255);
    });
  });
});

describe('BigIntDigitConverter', () => {
  let converter: BigIntDigitConverter;

  beforeEach(() => {
    converter = new BigIntDigitConverter();
  });

  describe('toDigits', () => {
    it('should convert bigint to digits', () => {
      expect(converter.toDigits(123n, 10)).toEqual([1, 2, 3]);
    });

    it('should handle zero', () => {
      expect(converter.toDigits(0n, 10)).toEqual([0]);
    });

    it('should handle large bigint', () => {
      const large = 123456789012345678901234567890n;
      const digits = converter.toDigits(large, 10);
      expect(digits.length).toBeGreaterThan(0);
    });

    it('should handle base 16', () => {
      expect(converter.toDigits(255n, 16)).toEqual([15, 15]);
    });
  });

  describe('fromDigits', () => {
    it('should convert digits to bigint', () => {
      expect(converter.fromDigits([1, 2, 3], 10)).toBe(123n);
    });

    it('should handle base 16', () => {
      expect(converter.fromDigits([15, 15], 16)).toBe(255n);
    });

    it('should handle large numbers', () => {
      const digits = [0, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 9, 8, 7, 6, 5, 4, 3, 2, 1];
      const result = converter.fromDigits(digits, 10);
      expect(typeof result).toBe('bigint');
    });
  });

  describe('round-trip', () => {
    it('should maintain value through conversion', () => {
      const original = 123456789n;
      const digits = converter.toDigits(original, 10);
      const result = converter.fromDigits(digits, 10);
      expect(result).toBe(original);
    });
  });
});
