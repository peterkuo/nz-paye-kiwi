# NZ PAYE & KiwiSaver Calc (`nz-paye-kiwi`)

**Live App**: https://peterkuo.github.io/nz-paye-kiwi/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable New Zealand take-home pay calculator (`NZ` region only). Models the **2025–2026 NZ tax year** (1 April 2025 – 31 March 2026) IRD PAYE progressive brackets, ACC Earner's Levy, KiwiSaver employee deductions (`3% / 4% / 6% / 8% / 10%`), and Student Loan repayments (`12%` above threshold).

> **Disclaimer**: For local estimation reference only — not official tax, legal, or financial advice. Excludes IETC and secondary tax codes. Confirm exact withholding with Inland Revenue (IRD) or your payroll provider.

## Features

- **Weekly / Fortnightly / Monthly / Annual Views**: Switch pay frequencies seamlessly with tabular figures and cent-accurate period reconciliation.
- **Annual Salary or Hourly Rate Input**: Stepper + slider controls for annual salary (`$50k / $75k / $100k / $130k` presets) or hourly rate × weekly hours (`52 weeks`).
- **2025–2026 IRD PAYE Progressive Brackets**: `10.5%` ($0–$15,600), `17.5%` ($15,601–$53,500), `30%` ($53,501–$78,100), `33%` ($78,101–$180,000), `39%` ($180,001+).
- **ACC Earner's Levy**: `1.67%` up to the `$152,790` maximum liable earnings cap (`$2,551.59/yr` max).
- **KiwiSaver & Student Loan**: Choose `0% / 3% / 4% / 6% / 8% / 10%` employee contribution (with `3%` employer reference before ESCT) and toggle Student Loan (`12%` above `$24,128/yr`).
- **100% Local & Offline**: All state stays in browser `localStorage` on your device. Zero external runtime CDN dependencies.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/nz-paye-kiwi/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
