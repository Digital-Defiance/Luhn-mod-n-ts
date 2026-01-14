// Example usage of the luhn-mod-n-ts library
import { LuhnServiceFactory } from './index';

console.log('=== Luhn Mod N Examples ===\n');

// String service
const stringService = LuhnServiceFactory.createStringService();
console.log('String Service:');
console.log('  Calculate check digit for "123":', stringService.calculate('123'));
console.log('  Append check digit to "123":', stringService.append('123'));
console.log('  Validate "1230":', stringService.validate('1230'));
console.log();

// Number service
const numberService = LuhnServiceFactory.createNumberService();
console.log('Number Service:');
console.log('  Calculate check digit for 123:', numberService.calculate(123));
console.log('  Append check digit to 123:', numberService.append(123));
console.log('  Validate 1230:', numberService.validate(1230));
console.log();

// Array service with base 16
const arrayService = LuhnServiceFactory.createArrayService();
console.log('Array Service (Base 16):');
console.log('  Calculate check digit for [15,14,13]:', arrayService.calculate([15, 14, 13], 16));
console.log('  Append check digit to [15,14,13]:', arrayService.append([15, 14, 13], 16));
console.log();

// BigInt service
const bigIntService = LuhnServiceFactory.createBigIntService();
const large = 123456789012345678901234567890n;
console.log('BigInt Service:');
console.log('  Large number:', large.toString());
const withCheck = bigIntService.append(large);
console.log('  With check digit:', withCheck.toString());
console.log('  Is valid:', bigIntService.validate(withCheck));
