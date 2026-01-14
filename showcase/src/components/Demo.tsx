import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaCalculator, FaCheckCircle, FaTimesCircle, FaDice } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import { LuhnServiceFactory } from '../../../index';
import './Demo.css';

const Demo = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [base, setBase] = useState(10);
  const [inputValue, setInputValue] = useState('123456789');
  const [checkDigit, setCheckDigit] = useState<number | null>(null);
  const [valueWithCheck, setValueWithCheck] = useState('');
  const [validationInput, setValidationInput] = useState('');
  const [validationResult, setValidationResult] = useState<boolean | null>(null);

  const baseExamples: Record<number, { name: string; example: string; chars: string }> = {
    2: { name: 'Binary', example: '101010', chars: '0-1' },
    8: { name: 'Octal', example: '12345', chars: '0-7' },
    10: { name: 'Decimal', example: '123456789', chars: '0-9' },
    16: { name: 'Hexadecimal', example: 'deadbeef', chars: '0-9, a-f' },
  };

  const handleCalculate = () => {
    try {
      const service = LuhnServiceFactory.createStringService();
      const digit = service.calculate(inputValue, base);
      const withCheck = service.append(inputValue, base);
      setCheckDigit(digit);
      setValueWithCheck(withCheck);
      setValidationInput(withCheck);
      setValidationResult(null);
    } catch (error) {
      console.error('Calculation error:', error);
      setCheckDigit(null);
      setValueWithCheck('');
    }
  };

  const handleValidate = () => {
    try {
      const service = LuhnServiceFactory.createStringService();
      const isValid = service.validate(validationInput, base);
      setValidationResult(isValid);
    } catch (error) {
      console.error('Validation error:', error);
      setValidationResult(false);
    }
  };

  const handleRandomExample = () => {
    const chars = base <= 10 
      ? '0123456789'.substring(0, base)
      : '0123456789abcdef'.substring(0, base);
    const length = Math.floor(Math.random() * 5) + 5;
    const random = Array.from({ length }, () => 
      chars[Math.floor(Math.random() * chars.length)]
    ).join('');
    setInputValue(random);
    setCheckDigit(null);
    setValueWithCheck('');
    setValidationResult(null);
  };

  const handleBaseChange = (newBase: number) => {
    setBase(newBase);
    setInputValue(baseExamples[newBase].example);
    setCheckDigit(null);
    setValueWithCheck('');
    setValidationInput('');
    setValidationResult(null);
  };

  return (
    <section className="demo-section" id="demo" ref={ref}>
      <motion.div
        className="demo-container"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          Interactive <span className="gradient-text">Demo</span>
        </h2>
        <p className="features-subtitle">
          Generate check digits and validate values in different number bases
        </p>

        {/* Base Selection */}
        <motion.div
          className="demo-card"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          style={{ marginBottom: '2rem' }}
        >
          <h3>Select Number Base</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
            {Object.entries(baseExamples).map(([b, info]) => (
              <button
                key={b}
                onClick={() => handleBaseChange(parseInt(b))}
                style={{
                  padding: '1rem',
                  background: base === parseInt(b) 
                    ? 'linear-gradient(135deg, var(--primary-color), var(--accent-color))' 
                    : 'var(--bg-secondary)',
                  border: base === parseInt(b) ? '2px solid var(--accent-color)' : '1px solid var(--border-color)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontWeight: base === parseInt(b) ? 'bold' : 'normal',
                }}
              >
                <div style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Base {b}</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>{info.name}</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.5rem' }}>({info.chars})</div>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="demo-grid">
          {/* Check Digit Generation */}
          <motion.div
            className="demo-card"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3>
              <FaCalculator /> Generate Check Digit
            </h3>
            <div className="demo-input-group">
              <label>Input Value (Base {base}):</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  className="demo-input"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value.toLowerCase())}
                  placeholder={`Enter value in base ${base}...`}
                  style={{ flex: 1 }}
                />
                <button
                  className="demo-btn"
                  onClick={handleRandomExample}
                  style={{ padding: '0.5rem 1rem' }}
                  title="Generate random example"
                >
                  <FaDice />
                </button>
              </div>
              <div style={{ fontSize: '0.85rem', opacity: 0.7, marginTop: '0.5rem' }}>
                Valid characters: {baseExamples[base].chars}
              </div>
            </div>

            <button
              className="demo-btn"
              onClick={handleCalculate}
              disabled={!inputValue}
              style={{ marginTop: '1rem' }}
            >
              <FaCalculator /> Calculate Check Digit
            </button>

            {checkDigit !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  marginTop: '1.5rem',
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, rgba(0, 255, 0, 0.1), rgba(0, 200, 0, 0.1))',
                  border: '2px solid var(--accent-color)',
                  borderRadius: '8px',
                }}
              >
                <div style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '0.5rem' }}>
                  Check Digit:
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', fontFamily: 'monospace', color: 'var(--accent-color)' }}>
                  {checkDigit.toString(base).toUpperCase()}
                </div>
                <div style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '1rem' }}>
                  Complete Value:
                </div>
                <div style={{ fontSize: '1.2rem', fontFamily: 'monospace', wordBreak: 'break-all', marginTop: '0.5rem' }}>
                  {valueWithCheck}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Validation */}
          <motion.div
            className="demo-card"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <h3>
              {validationResult === null ? '🔍' : validationResult ? <FaCheckCircle /> : <FaTimesCircle />} Validate Value
            </h3>
            <div className="demo-input-group">
              <label>Value to Validate (Base {base}):</label>
              <input
                type="text"
                className="demo-input"
                value={validationInput}
                onChange={(e) => {
                  setValidationInput(e.target.value.toLowerCase());
                  setValidationResult(null);
                }}
                placeholder={`Enter value with check digit...`}
              />
            </div>

            <button
              className="demo-btn"
              onClick={handleValidate}
              disabled={!validationInput}
              style={{ marginTop: '1rem', background: 'var(--accent-color)' }}
            >
              Validate
            </button>

            {validationResult !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  marginTop: '1.5rem',
                  padding: '1.5rem',
                  background: validationResult 
                    ? 'linear-gradient(135deg, rgba(0, 255, 0, 0.1), rgba(0, 200, 0, 0.1))'
                    : 'linear-gradient(135deg, rgba(255, 0, 0, 0.1), rgba(200, 0, 0, 0.1))',
                  border: validationResult ? '2px solid #0f0' : '2px solid #f00',
                  borderRadius: '8px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
                  {validationResult ? '✅' : '❌'}
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                  {validationResult ? 'Valid!' : 'Invalid'}
                </div>
                <div style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '0.5rem' }}>
                  {validationResult 
                    ? 'The check digit is correct'
                    : 'The check digit is incorrect or corrupted'}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* How It Works */}
        <motion.div
          className="demo-info"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <h3 style={{ marginBottom: '1rem' }}>How It Works</h3>
          <ul style={{ lineHeight: '1.8', opacity: 0.9 }}>
            <li>🔢 <strong>Universal Algorithm:</strong> Works with any base from 2 (binary) to 16 (hexadecimal)</li>
            <li>🛡️ <strong>Error Detection:</strong> Detects single-digit errors and most transposition errors</li>
            <li>💳 <strong>Real-World Use:</strong> Used in credit cards, ISBNs, barcodes, and serial numbers</li>
            <li>⚡ <strong>Fast & Efficient:</strong> Polynomial-time calculation with lookup tables</li>
            <li>🎯 <strong>Type-Safe:</strong> Full TypeScript support with generics for arrays, strings, numbers, and BigInts</li>
          </ul>
        </motion.div>

        {/* Examples */}
        <motion.div
          className="demo-info"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          style={{
            marginTop: '1rem',
            padding: '1.5rem',
            background: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <h3 style={{ marginBottom: '1rem' }}>Common Use Cases</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'var(--bg-primary)', borderRadius: '8px' }}>
              <strong>💳 Credit Cards (Base 10):</strong> Validate card numbers with Luhn algorithm
            </div>
            <div style={{ padding: '1rem', background: 'var(--bg-primary)', borderRadius: '8px' }}>
              <strong>📦 Serial Numbers (Base 10):</strong> Add check digits to product serial numbers
            </div>
            <div style={{ padding: '1rem', background: 'var(--bg-primary)', borderRadius: '8px' }}>
              <strong>🔑 Hex Identifiers (Base 16):</strong> Validate hexadecimal IDs and tokens
            </div>
            <div style={{ padding: '1rem', background: 'var(--bg-primary)', borderRadius: '8px' }}>
              <strong>📊 Binary Data (Base 2):</strong> Error detection in binary transmissions
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Demo;
