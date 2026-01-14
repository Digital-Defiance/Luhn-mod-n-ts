import { motion } from 'framer-motion';
import { SiNpm } from 'react-icons/si';
import { FaGithub } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import './Components.css';

interface Feature {
  title: string;
  description: string;
  icon: string;
  highlights: string[];
}

const features: Feature[] = [
  {
    title: 'Multi-Base Support',
    icon: '🔢',
    description:
      'Works with any base from 2 (binary) to 16 (hexadecimal). Perfect for credit cards, serial numbers, hex identifiers, and binary data.',
    highlights: [
      'Base 2 (Binary) - Error detection in binary transmissions',
      'Base 8 (Octal) - Legacy systems and octal identifiers',
      'Base 10 (Decimal) - Credit cards, ISBNs, serial numbers',
      'Base 16 (Hexadecimal) - Hex IDs, tokens, and checksums',
      'Any base from 2-16 with consistent algorithm',
    ],
  },
  {
    title: 'Error Detection',
    icon: '🛡️',
    description:
      'Detects single-digit errors and most transposition errors. Proven algorithm used in credit card validation and barcode systems worldwide.',
    highlights: [
      'Catches all single-digit errors',
      'Detects most adjacent digit transpositions',
      'Used in credit card validation (Luhn algorithm)',
      'Industry standard for ISBN, IMEI, and barcodes',
      'Fast polynomial-time calculation',
    ],
  },
  {
    title: 'Type-Safe API',
    icon: '📘',
    description:
      'Full TypeScript support with generics for arrays, strings, numbers, and BigInts. Type-safe operations with compile-time validation.',
    highlights: [
      'Generic service for any data type',
      'Array, String, Number, and BigInt support',
      'Full IntelliSense and autocomplete',
      'Compile-time type checking',
      'Comprehensive type definitions',
    ],
  },
  {
    title: 'Enterprise Architecture',
    icon: '🏗️',
    description:
      'Built with SOLID principles, dependency injection, and factory pattern. Clean separation of concerns for maintainability and testability.',
    highlights: [
      'SOLID principles throughout',
      'Dependency injection for flexibility',
      'Factory pattern for service creation',
      'Strategy pattern for type conversion',
      'Interface-based design',
    ],
  },
  {
    title: 'Zero Dependencies',
    icon: '⚡',
    description:
      'Pure TypeScript implementation with no external runtime dependencies. Minimal bundle size and no supply chain vulnerabilities.',
    highlights: [
      'No external dependencies',
      'Minimal bundle size (~20KB)',
      'No supply chain security concerns',
      'Easy to audit',
      'Works in restricted environments',
    ],
  },
  {
    title: 'Comprehensive Testing',
    icon: '✅',
    description:
      '100% test coverage with unit and integration tests. Verified across all supported bases with edge case handling.',
    highlights: [
      '66+ passing tests',
      'Unit tests for all components',
      'Integration tests for real-world scenarios',
      'Edge case coverage',
      'Cross-type consistency validation',
    ],
  },
];

const Components = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="components section" id="components" ref={ref}>
      <motion.div
        className="components-container"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          Why <span className="gradient-text">Luhn Mod N</span>?
        </h2>
        <p className="components-subtitle">
          Universal check digit algorithm for modern applications
        </p>

        <motion.div
          className="suite-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3>
            The <em>enterprise-grade</em> implementation of Luhn Mod N for <em>TypeScript</em>.
          </h3>
          <p>
            <strong>@digitaldefiance/luhn-mod-n</strong> is a pure TypeScript implementation of the Luhn Mod N 
            algorithm that works with any base from 2 to 16. Generate and validate check digits for credit cards, 
            serial numbers, identifiers, and more - with full type safety and zero dependencies.
          </p>
          
          <div className="value-props">
            <div className="value-prop">
              <strong>🔢 Multi-Base</strong>
              <p>Works with bases 2-16: binary, octal, decimal, hexadecimal</p>
            </div>
            <div className="value-prop">
              <strong>🛡️ Error Detection</strong>
              <p>Catches single-digit errors and transposition errors</p>
            </div>
            <div className="value-prop">
              <strong>📘 Type-Safe</strong>
              <p>Full TypeScript support with generics for all data types</p>
            </div>
            <div className="value-prop">
              <strong>🏗️ Enterprise Architecture</strong>
              <p>SOLID principles, dependency injection, factory pattern</p>
            </div>
            <div className="value-prop">
              <strong>⚡ Zero Dependencies</strong>
              <p>Pure implementation with minimal bundle size</p>
            </div>
            <div className="value-prop">
              <strong>✅ 100% Tested</strong>
              <p>Comprehensive test coverage with 66+ passing tests</p>
            </div>
          </div>

          <div className="cta-buttons" style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="https://www.npmjs.com/package/@digitaldefiance/luhn-mod-n"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <SiNpm />
              Install from NPM
            </a>
            <a
              href="https://github.com/Digital-Defiance/Luhn-mod-n-ts"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <FaGithub />
              View on GitHub
            </a>
          </div>
        </motion.div>

        <div className="components-grid">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="component-card card"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="component-header">
                <div className="component-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
              </div>

              <p className="component-description">{feature.description}</p>

              <ul className="component-highlights">
                {feature.highlights.map((highlight, i) => (
                  <li key={i}>{highlight}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="usage-example"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          style={{
            marginTop: '3rem',
            padding: '2rem',
            background: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <h3 style={{ marginBottom: '1rem' }}>Quick Start</h3>
          <pre style={{
            background: 'var(--bg-primary)',
            padding: '1.5rem',
            borderRadius: '8px',
            overflow: 'auto',
            fontSize: '0.9rem',
            lineHeight: '1.6',
          }}>
            <code>{`// Install
npm install @digitaldefiance/luhn-mod-n

// Import
import { LuhnServiceFactory } from '@digitaldefiance/luhn-mod-n';

// Create a service for your data type
const service = LuhnServiceFactory.createStringService();

// Calculate check digit
const checkDigit = service.calculate('123456789'); // 7

// Append check digit
const withCheck = service.append('123456789'); // '1234567897'

// Validate
const isValid = service.validate('1234567897'); // true

// Works with any base (2-16)
const hexService = LuhnServiceFactory.createStringService();
hexService.append('deadbeef', 16); // 'deadbeef3'`}</code>
          </pre>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Components;
