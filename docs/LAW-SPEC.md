# LAW-SPEC: New Zealand 2026–27 PAYE Income Tax, ACC Earner Levy & KiwiSaver (`nz-paye-kiwi`)

## 1. Metadata & Effective Window
- **App Slug**: `nz-paye-kiwi`
- **Jurisdiction**: New Zealand (NZ — Inland Revenue / IRD & ACC)
- **Statute / Scheme**: Income Tax Act 2007 (2026–27 Brackets 10.5%–39%), 2026–27 ACC Earner Levy (1.75% up to NZ$156,641 Cap = NZ$2,741.22 Max), & KiwiSaver 2026 Default Rate (3.5% Effective 1 April 2026)
- **Active Law Window**: `2026-04-01` to `2027-03-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: NZD (NZ$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Inland Revenue (IRD New Zealand) | Tax Rates for Individuals (10.5% / 17.5% / 30% / 33% / 39%) & 2026–27 ACC Earner Levy (1.75%, Cap NZ$156,641) | https://www.ird.govt.nz/income-tax/income-tax-for-individuals/tax-codes-and-tax-rates-for-individuals/tax-rates-for-individuals |
| S2 | Inland Revenue (IRD New Zealand) | KiwiSaver Contribution Rates — Default Rate Increase to 3.5% Effective 1 April 2026 | https://www.ird.govt.nz/kiwisaver/kiwisaver-individuals/making-changes-to-my-kiwisaver/changing-my-kiwisaver-contribution-rate |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossAnnualSalaryNzd` | number | `>= 0` | `78100` | Annual gross PAYE salary/wages in NZD. |
| `kiwisaverRatePct` | enum | `0` \| `3` \| `3.5` \| `4` \| `6` \| `8` \| `10` | `3.5` | Employee KiwiSaver contribution rate (default rose to `3.5%` on 1 April 2026). |

### 3.2 Core Statutory Constants (2026–27, S1, S2)
1. **Individual Income Tax Brackets (S1)**:
   - `$0 – $15,600`: **`10.5%`** (`$1,638.00`)
   - `$15,600 – $53,500`: **`17.5%`** (`$6,632.50`, cum `$8,270.50`)
   - `$53,500 – $78,100`: **`30.0%`** (`$7,380.00`, cum `$15,650.50`)
   - `$78,100 – $180,000`: **`33.0%`** (`$33,627.00`, cum `$49,277.50`)
   - `> $180,000`: **`39.0%`**
2. **2026–27 ACC Earner Levy (S1)**: **`1.75%`** (up from 1.67%) on liable earnings up to **`NZ$156,641`** -> max **`NZ$2,741.22`**.
3. **2026–27 KiwiSaver Default (S2)**: **`3.5%`** employee + `3.5%` compulsory employer match from `2026-04-01`.

### 3.3 Exact Calculation Algorithm
```text
incomeTaxNzd = round2(progressiveNzTax(grossAnnualSalaryNzd))
accLevyNzd = round2(min(grossAnnualSalaryNzd, 156641) * 0.0175)
kiwisaverEmployeeNzd = round2(grossAnnualSalaryNzd * (kiwisaverRatePct / 100))
netAnnualNzd = round2(grossAnnualSalaryNzd - incomeTaxNzd - accLevyNzd - kiwisaverEmployeeNzd)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Gross NZ$15,600 -> Tax NZ$1,638.00, ACC 1.75% = NZ$273.00, KS 3.5% = NZ$546.00)**: `grossAnnualSalaryNzd=15600, kiwisaverRatePct=3.5, incomeTaxNzd=1638, accLevyNzd=273, kiwisaverEmployeeNzd=546` (S1, S2).
2. **Case 2 (Gross NZ$53,500 -> Tax NZ$8,270.50, ACC NZ$936.25, KS 3.5% = NZ$1,872.50)**: `grossAnnualSalaryNzd=53500, kiwisaverRatePct=3.5, incomeTaxNzd=8270.5, accLevyNzd=936.25, kiwisaverEmployeeNzd=1872.5` (S1, S2).
3. **Case 3 (Gross NZ$78,100 -> Tax NZ$15,650.50, ACC NZ$1,366.75, KS 3.5% = NZ$2,733.50)**: `grossAnnualSalaryNzd=78100, kiwisaverRatePct=3.5, incomeTaxNzd=15650.5, accLevyNzd=1366.75, kiwisaverEmployeeNzd=2733.5` (S1, S2).
4. **Case 4 (Gross NZ$100,000 -> Tax NZ$22,877.50, ACC NZ$1,750.00, KS 3.5% = NZ$3,500.00)**: `grossAnnualSalaryNzd=100000, kiwisaverRatePct=3.5, incomeTaxNzd=22877.5, accLevyNzd=1750, kiwisaverEmployeeNzd=3500` (S1, S2).
5. **Case 5 (Gross NZ$200,000 -> Tax NZ$57,077.50, ACC capped at NZ$2,741.22)**: `grossAnnualSalaryNzd=200000, incomeTaxNzd=57077.5, accLevyNzd=2741.22` (S1).

## 5. Uncertainties & Open Questions
- Runtime audit (`OUTDATED_YEAR`, `HIGH`): `calc.js` (lines 4-17) and `app.js` (line 19) hardcode 2025-26 constants (ACC `1.67%` cap `$152,790` max `$2,551.59` vs 2026-27 `1.75%` cap `$156,641` max `$2,741.22`; KiwiSaver default `3%` with no `3.5%` option), failing ACC on all 5 spot checks and KiwiSaver `3.5%` default.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified NZ 2026-27 PAYE brackets (10.5%-39%), ACC earner levy (1.75%, cap $156,641), and KiwiSaver 3.5% default rate across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found OUTDATED_YEAR (HIGH): calc.js/app.js use 2025-26 ACC 1.67% (cap $152,790) and 3% KiwiSaver instead of 2026-27 ACC 1.75% (cap $156,641) and 3.5% default KiwiSaver. | S1, S2 |
