'use strict';

const messages = {
  en: {
    title: 'NZ PAYE & KiwiSaver Calc (2026–27)',
    skipToMain: 'Skip to calculator',
    appName: 'NZ PAYE & KiwiSaver 2026–27',
    appSub: 'IRD PAYE 10.5%–39% · ACC 1.75% (Cap $156,641) · KiwiSaver 3.5%',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'NZ 2026–27 Tax Year (1 Apr 2026 – 31 Mar 2027) · ACC 1.75% Cap NZ$156,641 · KiwiSaver 3.5% Default',
    msNetAnnual: 'Annual Net',
    msNetPerPay: 'Per Pay',
    msTaxAcc: 'PAYE + ACC',
    inputsHeading: 'Salary & KiwiSaver Inputs (2026–27)',
    resetBtn: 'Reset',
    preset53k: 'NZ$53.5k',
    preset78k: 'NZ$78.1k',
    preset100k: 'NZ$100k',
    preset200k: 'NZ$200k (ACC Cap)',
    lblSalary: 'Annual Gross Salary (NZD)',
    hintSalary: "Annual PAYE salary or wages in NZD (0–5,000,000, ungrouped). ACC Earner's Levy (1.75%) caps at NZ$156,641.",
    lblKiwiSaver: 'KiwiSaver Rate (Employee)',
    ks0: '0% (Opted out)',
    ks3: '3% (Temp. reduction)',
    ks35: '3.5% (2026 Default)',
    ks4: '4%',
    ks6: '6%',
    ks8: '8%',
    ks10: '10%',
    hintKiwiSaver: 'Default employee & compulsory employer match rose to 3.5% on 1 April 2026.',
    lblFreq: 'Pay Frequency',
    freqFortnightly: 'Fortnightly (26/yr)',
    freqWeekly: 'Weekly (52/yr)',
    freqMonthly: 'Monthly (12/yr)',
    freqAnnual: 'Annual (1/yr)',
    hintFreq: 'Controls the per-pay-period take-home estimate alongside annual figures.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: '2026–27 Take-Home Pay Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiNetAnnual: 'Annual Take-Home Pay',
    kpiNetPerPay: 'Per-Pay Take-Home',
    kpiTax: 'Annual PAYE Income Tax',
    kpiAcc: "ACC Earner's Levy (1.75%)",
    breakdownHeading: 'Annual & Per-Pay Breakdown (2026–27)',
    rowGrossAnnual: 'Gross Annual Salary',
    rowGrossPerPay: 'Gross Per Pay Period',
    rowTax: 'IRD PAYE Income Tax',
    rowAcc: "ACC Earner's Levy (1.75%)",
    rowKsEmp: 'KiwiSaver (Employee)',
    rowTotalDed: 'Total Annual Deductions',
    rowNetAnnual: 'Net Annual Take-Home',
    rowNetPerPay: 'Net Per Pay Period',
    rowKsEmpr: 'Employer KiwiSaver (3.5% ref.)',
    rowTopBracket: 'Top Marginal Tax Bracket',
    rowEffTaxAcc: 'Effective Tax + ACC Rate',
    rowTakeHomePct: 'Take-Home Share of Gross',
    accCappedTag: 'Capped at NZ$2,741.22',
    accUncappedTag: '1.75% of gross',
    ksEmprActiveTag: 'Pre-ESCT ref. (not deducted)',
    ksEmprZeroTag: 'Opted out (0%)',
    stNormal: '2026–27 IRD PAYE, 1.75% ACC Earner Levy & KiwiSaver applied.',
    stAccCapped: 'ACC Earner Levy capped at NZ$2,741.22/yr (earnings over NZ$156,641).',
    stZero: 'Enter an annual gross salary above NZ$0 to estimate take-home pay.',
    errInvalidInput: 'Check highlighted input — enter a valid ungrouped NZD salary (0–5,000,000, max 2 decimals).',
    sourcesHeading: 'Legal Basis (2026–27) & Scope Limits',
    caveatText: 'Estimates New Zealand 2026–27 PAYE income tax (10.5%–39%), ACC Earner Levy (1.75% capped at NZ$156,641 = NZ$2,741.22 max), and KiwiSaver (3.5% default from 1 April 2026) offline. Excludes IETC, Student Loan repayments, secondary tax codes (S/SH/ST), Working for Families, and ESCT on employer KiwiSaver. Not official tax or financial advice.',
    aboutBody: '100% offline New Zealand 2026–27 PAYE & KiwiSaver calculator using exact integer-cent arithmetic (HALF_UP) for IRD income tax brackets, 1.75% ACC Earner Levy (NZ$156,641 cap), and 3.5% default KiwiSaver. Zero network tracking.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already on the latest version.',
    updated: 'Updated — reload to use the new version.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data is unreadable or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear data & reset inputs',
    clearFailedNotice: 'Could not clear browser storage — retry below.',
    retryClear: 'Retry clear',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '紐西蘭 PAYE 與 KiwiSaver 實領試算（2026–27）',
    skipToMain: '跳至試算表',
    appName: '紐西蘭 PAYE 與 KiwiSaver 2026–27',
    appSub: 'IRD 五級稅率 10.5%–39% · ACC 1.75%（上限 $156,641）· KiwiSaver 3.5%',
    langLabel: '語言',
    offlineSave: '離線單檔',
    offlineTitle: '下載可完全離線執行的單一 HTML 檔',
    about: '關於',
    close: '關閉',
    lawBadge: '紐西蘭 2026–27 稅務年度（2026/4/1 – 2027/3/31）· ACC 1.75% 上限 NZ$156,641 · KiwiSaver 預設 3.5%',
    msNetAnnual: '年淨實領',
    msNetPerPay: '每期實領',
    msTaxAcc: 'PAYE＋ACC',
    inputsHeading: '年薪與 KiwiSaver 參數（2026–27）',
    resetBtn: '重設',
    preset53k: 'NZ$53.5k',
    preset78k: 'NZ$78.1k',
    preset100k: 'NZ$100k',
    preset200k: 'NZ$200k（ACC 上限）',
    lblSalary: '稅前年薪（NZD）',
    hintSalary: '紐西蘭 PAYE 稅前年薪（0–5,000,000，請勿輸入千分位逗號）。ACC 1.75% 薪資上限為 NZ$156,641。',
    lblKiwiSaver: 'KiwiSaver 員工提撥率',
    ks0: '0%（退出／不提撥）',
    ks3: '3%（暫時調降率）',
    ks35: '3.5%（2026 預設率）',
    ks4: '4%',
    ks6: '6%',
    ks8: '8%',
    ks10: '10%',
    hintKiwiSaver: '自 2026 年 4 月 1 日起，KiwiSaver 員工預設與雇主法定最低提撥率調升至 3.5%。',
    lblFreq: '發薪週期',
    freqFortnightly: '雙週薪（每年 26 期）',
    freqWeekly: '週薪（每年 52 期）',
    freqMonthly: '月薪（每年 12 期）',
    freqAnnual: '年薪（每年 1 期）',
    hintFreq: '同時顯示年度總額與對應發薪週期之每期實領預估。',
    saveToggle: '在此瀏覽器記住輸入',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '2026–27 稅後實領試算結果',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiNetAnnual: '全年稅後實領',
    kpiNetPerPay: '每期稅後實領',
    kpiTax: '全年 PAYE 所得稅',
    kpiAcc: 'ACC 薪資稅（1.75%）',
    breakdownHeading: '年度與每期扣款明細（2026–27）',
    rowGrossAnnual: '稅前年薪',
    rowGrossPerPay: '每期稅前薪資',
    rowTax: 'IRD PAYE 所得稅',
    rowAcc: 'ACC 薪資稅（1.75%）',
    rowKsEmp: 'KiwiSaver（員工提撥）',
    rowTotalDed: '全年預扣總額',
    rowNetAnnual: '全年稅後實領',
    rowNetPerPay: '每期稅後實領',
    rowKsEmpr: '雇主 KiwiSaver（3.5% 參考）',
    rowTopBracket: '最高邊際稅率級距',
    rowEffTaxAcc: '實質所得稅＋ACC 稅率',
    rowTakeHomePct: '實領佔稅前比率',
    accCappedTag: '已達上限 NZ$2,741.22',
    accUncappedTag: '稅前年薪 1.75%',
    ksEmprActiveTag: 'ESCT 稅前參考（不扣實領）',
    ksEmprZeroTag: '未提撥（0%）',
    stNormal: '已套用 2026–27 IRD PAYE 稅率、1.75% ACC 薪資稅與 KiwiSaver 提撥。',
    stAccCapped: 'ACC 薪資稅已達 2026–27 年度上限 NZ$2,741.22（超過 NZ$156,641 部分免徵）。',
    stZero: '請輸入大於 NZ$0 的稅前年薪以試算實領金額。',
    errInvalidInput: '請檢查標示欄位 — 輸入有效且無千分位逗號的 NZD 年薪（0–5,000,000，最多兩位小數）。',
    sourcesHeading: '法規依據（2026–27）與適用範圍限制',
    caveatText: '本工具完全離線試算紐西蘭 2026–27 年度 IRD 累進所得稅（10.5%–39%）、ACC 薪資稅（1.75%，上限 NZ$156,641 最高 NZ$2,741.22）與 KiwiSaver（2026/4/1 起預設 3.5%）。不含 IETC 獨立所得稅抵免、學貸（Student Loan）、次要稅碼（S/SH/ST）、家庭補助或雇主 ESCT。僅供參考，非正式稅務或財務建議。',
    aboutBody: '100% 離線紐西蘭 2026–27 PAYE 與 KiwiSaver 試算工具，採整數分（cents）與四捨五入（HALF_UP）精算五級距所得稅、ACC 1.75% 上限與 KiwiSaver 3.5% 預設提撥。無任何網路追蹤。',
    browserUpdates: '自動線上更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本。',
    updated: '已下載新版，重新整理即可套用。',
    updateFailed: '檢查更新失敗（目前離線）。',
    fixedVersion: '獨立離線 HTML 快照（不自動更新）。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨分享連結。',
    csvDone: '已匯出 CSV 檔案。',
    copyFailed: '剪貼簿被封鎖 — 請於下方手動複製。',
    manualCopyLabel: '剪貼簿被封鎖 — 請全選複製以下文字：',
    undoNotice: '已更新輸入數值。',
    undoBtn: '復原',
    conflictNotice: '其他分頁修改了已儲存的資料。',
    reloadLatest: '重新載入最新',
    overwriteSaved: '覆蓋已存資料',
    corruptNotice: '瀏覽器中已儲存的資料損毀或無法讀取。',
    recoverDefaults: '復原處理',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除資料並重設輸入',
    clearFailedNotice: '無法清除瀏覽器儲存資料 — 請重試。',
    retryClear: '重試清除',
    shareApp: "分享這個 App"
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages };
}
