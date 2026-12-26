'use strict';

// New Zealand IRD 2025-2026 Tax Year constants (1 April 2025 - 31 March 2026).
const NZ_TAX_BRACKETS_2025_26 = Object.freeze([
  { upTo: 15600, rate: 0.105 },
  { upTo: 53500, rate: 0.175 },
  { upTo: 78100, rate: 0.30 },
  { upTo: 180000, rate: 0.33 },
  { upTo: Infinity, rate: 0.39 }
]);

const ACC_RATE_2025_26 = 0.0167;
const ACC_MAX_EARNINGS_2025_26 = 152790;
const STUDENT_LOAN_THRESHOLD_2025_26 = 24128;
const STUDENT_LOAN_RATE = 0.12;
const KIWISAVER_RATES = Object.freeze([0, 3, 4, 6, 8, 10]);
const KIWISAVER_EMPLOYER_MIN = 0.03;

const PAY_PERIODS = Object.freeze({
  weekly: 52,
  fortnightly: 26,
  monthly: 12,
  annual: 1
});

function roundCents(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

function clamp(value, min, max) {
  const num = Number(value);
  if (!Number.isFinite(num)) return min;
  return Math.min(max, Math.max(min, num));
}

function normalizeState(raw = {}) {
  const inputMode = raw.inputMode === 'hourly' ? 'hourly' : 'salary';
  const payPeriod = Object.hasOwn(PAY_PERIODS, raw.payPeriod) ? raw.payPeriod : 'fortnightly';
  const annualSalary = Math.round(clamp(raw.annualSalary ?? 85000, 0, 2000000));
  const hourlyRate = roundCents(clamp(raw.hourlyRate ?? 35, 0, 500));
  const hoursPerWeek = roundCents(clamp(raw.hoursPerWeek ?? 40, 1, 80));
  const ksNum = Number(raw.kiwiSaverRate ?? 3);
  const kiwiSaverRate = KIWISAVER_RATES.includes(ksNum) ? ksNum : 3;
  const studentLoan = Boolean(raw.studentLoan);
  return {
    schemaVersion: 1,
    inputMode,
    payPeriod,
    annualSalary,
    hourlyRate,
    hoursPerWeek,
    kiwiSaverRate,
    studentLoan
  };
}

function computeIncomeTax(annualGross) {
  const gross = Math.max(0, Number(annualGross) || 0);
  let tax = 0;
  let prev = 0;
  let topRate = NZ_TAX_BRACKETS_2025_26[0].rate;
  for (const bracket of NZ_TAX_BRACKETS_2025_26) {
    if (gross <= prev) break;
    const taxableSlice = Math.min(gross, bracket.upTo) - prev;
    if (taxableSlice > 0) {
      tax += taxableSlice * bracket.rate;
      topRate = bracket.rate;
    }
    prev = bracket.upTo;
  }
  return {
    tax: roundCents(tax),
    topRate
  };
}

function computeAccLevy(annualGross) {
  const gross = Math.max(0, Number(annualGross) || 0);
  const liable = Math.min(gross, ACC_MAX_EARNINGS_2025_26);
  return {
    levy: roundCents(liable * ACC_RATE_2025_26),
    capped: gross > ACC_MAX_EARNINGS_2025_26
  };
}

function computeStudentLoan(annualGross, hasStudentLoan) {
  if (!hasStudentLoan) return 0;
  const gross = Math.max(0, Number(annualGross) || 0);
  const over = Math.max(0, gross - STUDENT_LOAN_THRESHOLD_2025_26);
  return roundCents(over * STUDENT_LOAN_RATE);
}

function calculatePay(rawState = {}) {
  const config = normalizeState(rawState);
  const annualGross = config.inputMode === 'hourly'
    ? roundCents(config.hourlyRate * config.hoursPerWeek * 52)
    : config.annualSalary;

  const { tax: annualTax, topRate } = computeIncomeTax(annualGross);
  const { levy: annualAcc, capped: accCapped } = computeAccLevy(annualGross);
  const annualKiwiSaver = roundCents(annualGross * (config.kiwiSaverRate / 100));
  const annualEmployerKiwiSaver = config.kiwiSaverRate > 0
    ? roundCents(annualGross * KIWISAVER_EMPLOYER_MIN)
    : 0;
  const annualStudentLoan = computeStudentLoan(annualGross, config.studentLoan);
  const annualTotalDeductions = roundCents(annualTax + annualAcc + annualKiwiSaver + annualStudentLoan);
  const annualNet = roundCents(Math.max(0, annualGross - annualTotalDeductions));

  const divisor = PAY_PERIODS[config.payPeriod];
  const periodGross = divisor === 1 ? annualGross : roundCents(annualGross / divisor);
  const periodTax = divisor === 1 ? annualTax : roundCents(annualTax / divisor);
  const periodAcc = divisor === 1 ? annualAcc : roundCents(annualAcc / divisor);
  const periodKiwiSaver = divisor === 1 ? annualKiwiSaver : roundCents(annualKiwiSaver / divisor);
  const periodEmployerKiwiSaver = divisor === 1 ? annualEmployerKiwiSaver : roundCents(annualEmployerKiwiSaver / divisor);
  const periodStudentLoan = divisor === 1 ? annualStudentLoan : roundCents(annualStudentLoan / divisor);
  const periodDeductions = roundCents(periodTax + periodAcc + periodKiwiSaver + periodStudentLoan);
  const periodNet = roundCents(Math.max(0, periodGross - periodDeductions));

  const effectiveDeductionPct = annualGross > 0
    ? roundCents((annualTotalDeductions / annualGross) * 100)
    : 0;
  const keepPct = annualGross > 0
    ? roundCents((annualNet / annualGross) * 100)
    : 0;

  return {
    config,
    taxCode: config.studentLoan ? 'M SL' : 'M',
    topMarginalRate: topRate,
    accCapped,
    effectiveDeductionPct,
    keepPct,
    annual: {
      gross: annualGross,
      tax: annualTax,
      acc: annualAcc,
      kiwiSaver: annualKiwiSaver,
      employerKiwiSaver: annualEmployerKiwiSaver,
      studentLoan: annualStudentLoan,
      deductions: annualTotalDeductions,
      net: annualNet
    },
    period: {
      key: config.payPeriod,
      divisor,
      gross: periodGross,
      tax: periodTax,
      acc: periodAcc,
      kiwiSaver: periodKiwiSaver,
      employerKiwiSaver: periodEmployerKiwiSaver,
      studentLoan: periodStudentLoan,
      deductions: periodDeductions,
      net: periodNet
    }
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    NZ_TAX_BRACKETS_2025_26,
    ACC_RATE_2025_26,
    ACC_MAX_EARNINGS_2025_26,
    STUDENT_LOAN_THRESHOLD_2025_26,
    STUDENT_LOAN_RATE,
    KIWISAVER_RATES,
    PAY_PERIODS,
    normalizeState,
    computeIncomeTax,
    computeAccLevy,
    computeStudentLoan,
    calculatePay
  };
}
