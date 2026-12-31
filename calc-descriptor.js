'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "nz-paye-kiwi",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "NZ",
    "jurisdiction": "New Zealand (Inland Revenue / IRD & ACC)",
    "taxYear": 2026,
    "effectiveFrom": "2026-04-01",
    "effectiveTo": "2027-03-31",
    "reviewDue": "2027-04-01",
    "authority": "Inland Revenue (IRD New Zealand) & Accident Compensation Corporation (ACC) — Income Tax Act 2007 (2026–27 Brackets), 2026–27 ACC Earner's Levy & KiwiSaver 3.5% Default",
    "officialUrl": "https://www.ird.govt.nz/income-tax/income-tax-for-individuals/tax-codes-and-tax-rates-for-individuals/tax-rates-for-individuals",
    "checkedAt": "2026-12-31",
    "timeZone": "Pacific/Auckland",
    "sources": [
      "Inland Revenue (IRD New Zealand) — Tax Rates for Individuals (2026–27): 10.5% ($0–$15,600), 17.5% ($15,600–$53,500), 30% ($53,500–$78,100), 33% ($78,100–$180,000), 39% (>$180,000) & 2026–27 ACC Earner's Levy 1.75% up to NZ$156,641 (max NZ$2,741.22).",
      "Inland Revenue (IRD New Zealand) — KiwiSaver Contribution Rates: Default employee & compulsory employer contribution rate rose to 3.5% effective 1 April 2026 (0%, 3% temporary reduction, 3.5%, 4%, 6%, 8%, 10%)."
    ],
    "exclusions": [
      "Excludes Independent Earner Tax Credit (IETC), Student Loan repayments, secondary tax codes (S/SH/ST), Working for Families tax credits, and tailored tax codes.",
      "Employer KiwiSaver match (3.5% compulsory minimum when contributing) is shown pre-ESCT (Employer Superannuation Contribution Tax) for reference and is not deducted from employee take-home pay."
    ],
    "assumptions": [
      "All NZD amounts are computed in exact integer cents (1 NZD = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "Per-pay-period amounts divide exact annual figures by 52 (weekly), 26 (fortnightly), 12 (monthly), or 1 (annual) with HALF_UP rounding."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "nz-paye-kiwi-2026-27",
      "from": "2026-04-01",
      "toExclusive": "2027-04-01",
      "paramsRef": "nz2026_27"
    }
  ],
  "format": {
    "currency": "NZD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "grossAnnualSalaryNzd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "78100.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "kiwisaverRatePct",
      "type": "enum",
      "options": [
        "0",
        "3",
        "3.5",
        "4",
        "6",
        "8",
        "10"
      ],
      "default": "3.5",
      "privacy": "private",
      "required": true
    },
    {
      "id": "payFrequency",
      "type": "enum",
      "options": [
        "fortnightly",
        "weekly",
        "monthly",
        "annual"
      ],
      "default": "fortnightly",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "nz2026_27": {
      "zero": "0",
      "one": "1",
      "thousand": "1000",
      "tenThousand": "10000",
      "b1CapCents": "1560000",
      "b2CapCents": "5350000",
      "b3CapCents": "7810000",
      "b4CapCents": "18000000",
      "r1Permille": "105",
      "r2Permille": "175",
      "r3Permille": "300",
      "r4Permille": "330",
      "r5Permille": "390",
      "r1Bps": "1050",
      "r2Bps": "1750",
      "r3Bps": "3000",
      "r4Bps": "3300",
      "r5Bps": "3900",
      "accRateBps": "175",
      "accCapCents": "15664100",
      "employerKsPermille": "35",
      "validKsTable": {
        "0": "1",
        "3": "1",
        "4": "1",
        "6": "1",
        "8": "1",
        "10": "1",
        "3.5": "1"
      },
      "ksPermilleTable": {
        "0": "0",
        "3": "30",
        "4": "40",
        "6": "60",
        "8": "80",
        "10": "100",
        "3.5": "35"
      },
      "validFreqTable": {
        "annual": "1",
        "monthly": "1",
        "fortnightly": "1",
        "weekly": "1"
      },
      "freqDivisorTable": {
        "annual": "1",
        "monthly": "12",
        "fortnightly": "26",
        "weekly": "52"
      }
    }
  },
  "nodes": [
    {
      "id": "guardSalary",
      "op": "round.clamp",
      "args": [
        "$in.grossAnnualSalaryNzd"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "grossAnnualSalaryNzd"
    },
    {
      "id": "ksValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validKsTable",
        "$in.kiwisaverRatePct"
      ]
    },
    {
      "id": "guardKs",
      "op": "round.clamp",
      "args": [
        "$n.ksValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "kiwisaverRatePct"
    },
    {
      "id": "freqValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validFreqTable",
        "$in.payFrequency"
      ]
    },
    {
      "id": "guardFreq",
      "op": "round.clamp",
      "args": [
        "$n.freqValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "payFrequency"
    },
    {
      "id": "grossCents",
      "op": "math.add",
      "args": [
        "$in.grossAnnualSalaryNzd",
        "$p.zero"
      ],
      "requires": [
        "$n.guardSalary",
        "$n.guardKs",
        "$n.guardFreq"
      ]
    },
    {
      "id": "band1Cents",
      "op": "math.min",
      "args": [
        "$n.grossCents",
        "$p.b1CapCents"
      ]
    },
    {
      "id": "minB2",
      "op": "math.min",
      "args": [
        "$n.grossCents",
        "$p.b2CapCents"
      ]
    },
    {
      "id": "diffB2",
      "op": "math.sub",
      "args": [
        "$n.minB2",
        "$p.b1CapCents"
      ]
    },
    {
      "id": "band2Cents",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.diffB2"
      ]
    },
    {
      "id": "minB3",
      "op": "math.min",
      "args": [
        "$n.grossCents",
        "$p.b3CapCents"
      ]
    },
    {
      "id": "diffB3",
      "op": "math.sub",
      "args": [
        "$n.minB3",
        "$p.b2CapCents"
      ]
    },
    {
      "id": "band3Cents",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.diffB3"
      ]
    },
    {
      "id": "minB4",
      "op": "math.min",
      "args": [
        "$n.grossCents",
        "$p.b4CapCents"
      ]
    },
    {
      "id": "diffB4",
      "op": "math.sub",
      "args": [
        "$n.minB4",
        "$p.b3CapCents"
      ]
    },
    {
      "id": "band4Cents",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.diffB4"
      ]
    },
    {
      "id": "diffB5",
      "op": "math.sub",
      "args": [
        "$n.grossCents",
        "$p.b4CapCents"
      ]
    },
    {
      "id": "band5Cents",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.diffB5"
      ]
    },
    {
      "id": "taxNum1",
      "op": "math.mul",
      "args": [
        "$n.band1Cents",
        "$p.r1Permille"
      ]
    },
    {
      "id": "taxNum2",
      "op": "math.mul",
      "args": [
        "$n.band2Cents",
        "$p.r2Permille"
      ]
    },
    {
      "id": "taxNum3",
      "op": "math.mul",
      "args": [
        "$n.band3Cents",
        "$p.r3Permille"
      ]
    },
    {
      "id": "taxNum4",
      "op": "math.mul",
      "args": [
        "$n.band4Cents",
        "$p.r4Permille"
      ]
    },
    {
      "id": "taxNum5",
      "op": "math.mul",
      "args": [
        "$n.band5Cents",
        "$p.r5Permille"
      ]
    },
    {
      "id": "taxNum12",
      "op": "math.add",
      "args": [
        "$n.taxNum1",
        "$n.taxNum2"
      ]
    },
    {
      "id": "taxNum123",
      "op": "math.add",
      "args": [
        "$n.taxNum12",
        "$n.taxNum3"
      ]
    },
    {
      "id": "taxNum1234",
      "op": "math.add",
      "args": [
        "$n.taxNum123",
        "$n.taxNum4"
      ]
    },
    {
      "id": "taxNumTotal",
      "op": "math.add",
      "args": [
        "$n.taxNum1234",
        "$n.taxNum5"
      ]
    },
    {
      "id": "incomeTaxNzd",
      "op": "math.divRound",
      "args": [
        "$n.taxNumTotal",
        "$p.thousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "accLiableCents",
      "op": "math.min",
      "args": [
        "$n.grossCents",
        "$p.accCapCents"
      ]
    },
    {
      "id": "accLevyNzd",
      "op": "math.mulDivRound",
      "args": [
        "$n.accLiableCents",
        "$p.accRateBps",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "accCapped",
      "op": "logic.gt",
      "args": [
        "$n.grossCents",
        "$p.accCapCents"
      ]
    },
    {
      "id": "ksPermille",
      "op": "lookup.exact",
      "args": [
        "$p.ksPermilleTable",
        "$in.kiwisaverRatePct"
      ]
    },
    {
      "id": "kiwisaverEmployeeNzd",
      "op": "math.mulDivRound",
      "args": [
        "$n.grossCents",
        "$n.ksPermille",
        "$p.thousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "hasKs",
      "op": "logic.gt",
      "args": [
        "$n.ksPermille",
        "$p.zero"
      ]
    },
    {
      "id": "rawEmployerKs",
      "op": "math.mulDivRound",
      "args": [
        "$n.grossCents",
        "$p.employerKsPermille",
        "$p.thousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rawKiwisaverEmployerNzd",
      "op": "logic.if",
      "args": [
        "$n.hasKs",
        "$n.rawEmployerKs",
        "$p.zero"
      ]
    },
    {
      "id": "kiwisaverEmployerNzd",
      "op": "math.add",
      "args": [
        "$n.rawKiwisaverEmployerNzd",
        "$p.zero"
      ]
    },
    {
      "id": "taxPlusAccNzd",
      "op": "math.add",
      "args": [
        "$n.incomeTaxNzd",
        "$n.accLevyNzd"
      ]
    },
    {
      "id": "totalDeductionsNzd",
      "op": "math.add",
      "args": [
        "$n.taxPlusAccNzd",
        "$n.kiwisaverEmployeeNzd"
      ]
    },
    {
      "id": "netAnnualNzd",
      "op": "math.sub",
      "args": [
        "$n.grossCents",
        "$n.totalDeductionsNzd"
      ]
    },
    {
      "id": "freqDivisor",
      "op": "lookup.exact",
      "args": [
        "$p.freqDivisorTable",
        "$in.payFrequency"
      ]
    },
    {
      "id": "grossPerPayNzd",
      "op": "math.divRound",
      "args": [
        "$n.grossCents",
        "$n.freqDivisor"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "netPerPayNzd",
      "op": "math.divRound",
      "args": [
        "$n.netAnnualNzd",
        "$n.freqDivisor"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "gtB4",
      "op": "logic.gt",
      "args": [
        "$n.grossCents",
        "$p.b4CapCents"
      ]
    },
    {
      "id": "gtB3",
      "op": "logic.gt",
      "args": [
        "$n.grossCents",
        "$p.b3CapCents"
      ]
    },
    {
      "id": "gtB2",
      "op": "logic.gt",
      "args": [
        "$n.grossCents",
        "$p.b2CapCents"
      ]
    },
    {
      "id": "gtB1",
      "op": "logic.gt",
      "args": [
        "$n.grossCents",
        "$p.b1CapCents"
      ]
    },
    {
      "id": "rateB1OrB2",
      "op": "logic.if",
      "args": [
        "$n.gtB1",
        "$p.r2Bps",
        "$p.r1Bps"
      ]
    },
    {
      "id": "rateUpToB3",
      "op": "logic.if",
      "args": [
        "$n.gtB2",
        "$p.r3Bps",
        "$n.rateB1OrB2"
      ]
    },
    {
      "id": "rateUpToB4",
      "op": "logic.if",
      "args": [
        "$n.gtB3",
        "$p.r4Bps",
        "$n.rateUpToB3"
      ]
    },
    {
      "id": "rawTopMarginalRateBps",
      "op": "logic.if",
      "args": [
        "$n.gtB4",
        "$p.r5Bps",
        "$n.rateUpToB4"
      ]
    },
    {
      "id": "topMarginalRateBps",
      "op": "math.add",
      "args": [
        "$n.rawTopMarginalRateBps",
        "$p.zero"
      ]
    },
    {
      "id": "grossGtZero",
      "op": "logic.gt",
      "args": [
        "$n.grossCents",
        "$p.zero"
      ]
    },
    {
      "id": "safeGrossDivisor",
      "op": "logic.if",
      "args": [
        "$n.grossGtZero",
        "$n.grossCents",
        "$p.one"
      ]
    },
    {
      "id": "rawEffTaxAccBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxPlusAccNzd",
        "$p.tenThousand",
        "$n.safeGrossDivisor"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "condEffTaxAccBps",
      "op": "logic.if",
      "args": [
        "$n.grossGtZero",
        "$n.rawEffTaxAccBps",
        "$p.zero"
      ]
    },
    {
      "id": "effectiveTaxAndAccBps",
      "op": "math.add",
      "args": [
        "$n.condEffTaxAccBps",
        "$p.zero"
      ]
    },
    {
      "id": "rawTakeHomeBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.netAnnualNzd",
        "$p.tenThousand",
        "$n.safeGrossDivisor"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "condTakeHomePctBps",
      "op": "logic.if",
      "args": [
        "$n.grossGtZero",
        "$n.rawTakeHomeBps",
        "$p.zero"
      ]
    },
    {
      "id": "takeHomePctBps",
      "op": "math.add",
      "args": [
        "$n.condTakeHomePctBps",
        "$p.zero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "incomeTaxNzd",
      "ref": "$n.incomeTaxNzd",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "accLevyNzd",
      "ref": "$n.accLevyNzd",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "kiwisaverEmployeeNzd",
      "ref": "$n.kiwisaverEmployeeNzd",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "kiwisaverEmployerNzd",
      "ref": "$n.kiwisaverEmployerNzd",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "totalDeductionsNzd",
      "ref": "$n.totalDeductionsNzd",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "netAnnualNzd",
      "ref": "$n.netAnnualNzd",
      "type": "money",
      "role": "primary"
    },
    {
      "id": "grossPerPayNzd",
      "ref": "$n.grossPerPayNzd",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "netPerPayNzd",
      "ref": "$n.netPerPayNzd",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "accCapped",
      "ref": "$n.accCapped",
      "type": "boolean",
      "role": "secondary"
    },
    {
      "id": "topMarginalRateBps",
      "ref": "$n.topMarginalRateBps",
      "type": "integer",
      "role": "secondary"
    },
    {
      "id": "effectiveTaxAndAccBps",
      "ref": "$n.effectiveTaxAndAccBps",
      "type": "integer",
      "role": "secondary"
    },
    {
      "id": "takeHomePctBps",
      "ref": "$n.takeHomePctBps",
      "type": "integer",
      "role": "secondary"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "netAnnualNzd",
          "netPerPayNzd",
          "incomeTaxNzd",
          "accLevyNzd"
        ]
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
