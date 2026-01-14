import { LuhnServiceFactory } from './factories/luhn-service-factory';

describe('Integration Tests', () => {
  describe('Real-world scenarios', () => {
    it('should validate credit card-like numbers', () => {
      const service = LuhnServiceFactory.createStringService();
      const cardNumber = '7992739871';
      const withCheck = service.append(cardNumber);
      expect(service.validate(withCheck)).toBe(true);
    });

    it('should work with hexadecimal identifiers', () => {
      const service = LuhnServiceFactory.createStringService();
      const hexId = 'deadbeef';
      const withCheck = service.append(hexId, 16);
      expect(service.validate(withCheck, 16)).toBe(true);
    });

    it('should handle serial numbers', () => {
      const service = LuhnServiceFactory.createNumberService();
      const serial = 987654321;
      const withCheck = service.append(serial);
      expect(service.validate(withCheck)).toBe(true);
    });

    it('should handle very large identifiers with BigInt', () => {
      const service = LuhnServiceFactory.createBigIntService();
      const largeId = 999999999999999999999999999999n;
      const withCheck = service.append(largeId);
      expect(service.validate(withCheck)).toBe(true);
    });
  });

  describe('Cross-type consistency', () => {
    it('should produce same check digit for equivalent inputs', () => {
      const arrayService = LuhnServiceFactory.createArrayService();
      const stringService = LuhnServiceFactory.createStringService();
      const numberService = LuhnServiceFactory.createNumberService();
      const bigIntService = LuhnServiceFactory.createBigIntService();

      expect(arrayService.calculate([5, 4, 3, 2, 1])).toBe(5);
      expect(stringService.calculate('54321')).toBe(5);
      expect(numberService.calculate(54321)).toBe(5);
      expect(bigIntService.calculate(54321n)).toBe(5);
    });
  });

  describe('Base variations', () => {
    it('should work correctly across all supported bases', () => {
      const service = LuhnServiceFactory.createArrayService();
      
      for (let base = 2; base <= 16; base++) {
        const digits = Array.from({ length: 5 }, (_, i) => i % base);
        const withCheck = service.append(digits, base);
        expect(service.validate(withCheck, base)).toBe(true);
      }
    });
  });

  describe('Error detection', () => {
    it('should detect single digit errors', () => {
      const service = LuhnServiceFactory.createArrayService();
      const valid = [1, 2, 3, 4, 5, 0];
      
      for (let i = 0; i < valid.length - 1; i++) {
        const corrupted = [...valid];
        corrupted[i] = (corrupted[i] + 1) % 10;
        expect(service.validate(corrupted)).toBe(false);
      }
    });

    it('should detect transposition errors', () => {
      const service = LuhnServiceFactory.createStringService();
      const valid = service.append('12345');
      
      const transposed = valid.split('');
      [transposed[0], transposed[1]] = [transposed[1], transposed[0]];
      
      expect(service.validate(transposed.join(''))).toBe(false);
    });
  });
});
