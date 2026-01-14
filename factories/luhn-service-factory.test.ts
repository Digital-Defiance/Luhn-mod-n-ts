import { LuhnServiceFactory } from '../factories/luhn-service-factory';

describe('LuhnServiceFactory', () => {
  describe('createArrayService', () => {
    it('should create array service', () => {
      const service = LuhnServiceFactory.createArrayService();
      expect(service.calculate([1, 2, 3])).toBe(0);
      expect(service.append([1, 2, 3])).toEqual([1, 2, 3, 0]);
      expect(service.validate([1, 2, 3, 0])).toBe(true);
    });

    it('should work with different bases', () => {
      const service = LuhnServiceFactory.createArrayService();
      const result = service.append([15, 14, 13], 16);
      expect(service.validate(result, 16)).toBe(true);
    });
  });

  describe('createStringService', () => {
    it('should create string service', () => {
      const service = LuhnServiceFactory.createStringService();
      expect(service.calculate('123')).toBe(0);
      expect(service.append('123')).toBe('1230');
      expect(service.validate('1230')).toBe(true);
    });

    it('should work with base 16', () => {
      const service = LuhnServiceFactory.createStringService();
      expect(service.append('abc', 16)).toBe('abc7');
    });
  });

  describe('createNumberService', () => {
    it('should create number service', () => {
      const service = LuhnServiceFactory.createNumberService();
      expect(service.calculate(123)).toBe(0);
      expect(service.append(123)).toBe(1230);
      expect(service.validate(1230)).toBe(true);
    });

    it('should handle zero', () => {
      const service = LuhnServiceFactory.createNumberService();
      const result = service.append(0);
      expect(service.validate(result)).toBe(true);
    });
  });

  describe('createBigIntService', () => {
    it('should create bigint service', () => {
      const service = LuhnServiceFactory.createBigIntService();
      expect(service.calculate(123n)).toBe(0);
      const result = service.append(123n);
      expect(service.validate(result)).toBe(true);
    });

    it('should handle large bigints', () => {
      const service = LuhnServiceFactory.createBigIntService();
      const large = 123456789012345678901234567890n;
      const withCheck = service.append(large);
      expect(service.validate(withCheck)).toBe(true);
    });
  });

  describe('integration tests', () => {
    it('should produce consistent results across types', () => {
      const arrayService = LuhnServiceFactory.createArrayService();
      const stringService = LuhnServiceFactory.createStringService();
      const numberService = LuhnServiceFactory.createNumberService();

      const arrayCheck = arrayService.calculate([1, 2, 3]);
      const stringCheck = stringService.calculate('123');
      const numberCheck = numberService.calculate(123);

      expect(arrayCheck).toBe(stringCheck);
      expect(stringCheck).toBe(numberCheck);
    });
  });
});
