'use strict';

// (A)-class New Zealand-specific app (Beta): UI supports English (en).
// Unsupported primary browser languages automatically fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "NZ PAYE & KiwiSaver",
    "regionBadge": "NZ Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Tax Rules",
    "close": "Close",
    "heroLabel": "Estimated take-home pay",
    "taxCodeLabel": "Tax code: {code}",
    "periodWeekly": "Weekly",
    "periodFortnightly": "Fortnightly",
    "periodMonthly": "Monthly",
    "periodAnnual": "Annual",
    "suffixWeekly": "/ week",
    "suffixFortnightly": "/ fortnight",
    "suffixMonthly": "/ month",
    "suffixAnnual": "/ year",
    "grossPayLabel": "Gross pay",
    "keepLabel": "Keep {pct}%",
    "inputModeLabel": "Income input",
    "modeSalary": "Annual salary",
    "modeHourly": "Hourly rate",
    "salaryLabel": "Annual gross salary (NZD)",
    "hourlyLabel": "Hourly rate (NZD)",
    "hoursLabel": "Hours per week",
    "hourlyEquiv": "= {annual} gross / year (52 wks)",
    "kiwiSaverLabel": "KiwiSaver (employee)",
    "ksOff": "0%",
    "studentLoanLabel": "Student loan (12% over $24,128/yr)",
    "slNo": "No (Code M)",
    "slYes": "Yes — 12% (M SL)",
    "chartTitle": "Pay split",
    "legNet": "Net",
    "legTax": "PAYE",
    "legAcc": "ACC",
    "legKs": "KiwiSaver",
    "legSl": "Loan",
    "bdGross": "Gross pay",
    "bdTax": "PAYE income tax",
    "bdAcc": "ACC Earner's Levy",
    "bdKs": "KiwiSaver",
    "bdSl": "Student Loan",
    "bdNet": "Net take-home",
    "topBracket": "Top {rate}%",
    "accRateNote": "1.67% rate",
    "accCappedNote": "Capped at $152,790",
    "ksEmployerNote": "+{amt} employer 3%",
    "ksZeroNote": "Opted out / 0%",
    "slActiveNote": "12% above $24,128",
    "slOffNote": "None",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (NZ IRD 2025–2026 rates). Not official tax, legal, or financial advice.",
    "regionHeading": "New Zealand (NZ) 2025–2026 Tax Rules & Disclaimer",
    "regionNotice": "Built strictly for New Zealand PAYE employment (1 April 2025 – 31 March 2026 tax year). Progressive IRD brackets: 10.5% ($0–$15,600), 17.5% ($15,601–$53,500), 30% ($53,501–$78,100), 33% ($78,101–$180,000), 39% ($180,001+). ACC Earner's Levy: 1.67% up to $152,790 max ($2,551.59/yr). KiwiSaver employee choices: 3%, 4%, 6%, 8%, or 10% (plus 3% minimum employer contribution before ESCT). Student Loan: 12% above $24,128/yr ($464/wk, $928/fn). Excludes IETC and secondary tax codes. Local estimation only — not official tax, legal, or financial advice.",
    "share": "Share",
    "shareCopied": "Link copied.",
    "shareFailed": "Unable to share or copy the link.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "NZ PAYE & KiwiSaver ({period}, {code})\nGross: {gross} · Net Take-Home: {net} ({keep}%)\nPAYE Tax: {tax} · ACC: {acc} · KiwiSaver ({ks}%): {ksAmt} · Student Loan: {slAmt}\n(2025–2026 NZ IRD local estimate)"
  }
};

function matchLanguage(code) {
  if (!code) return null;
  const tag = String(code).trim().toLowerCase().replaceAll('_', '-');
  if (tag === 'en' || tag.startsWith('en-')) return 'en';
  return null;
}

function detectLanguage(list, fallback) {
  const first = list?.[0] ?? fallback;
  return matchLanguage(first) || 'en';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}
