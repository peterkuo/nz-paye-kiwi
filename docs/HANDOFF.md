# nz-paye-kiwi 接手紀錄

## 專案定位與地區標記
- **產品名稱**：NZ PAYE & KiwiSaver Calc（紐西蘭 PAYE 與 KiwiSaver 實領）
- **Slug / 預定 Repo**：`nz-paye-kiwi` / `peterkuo/nz-paye-kiwi`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`NZ`**（New Zealand，公開清單 `webApps` 投遞標記為 `data-region="NZ"`）。
- **語系政策**：依 `webapp-kit/languages.md` 與 Phase 2 規格，Beta 期產品內文 UI 支援 `en`（其餘首選語系自動回退 `en`）；`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並註明紐西蘭地區。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首低調純文字顯示 `v001 · Beta by TaiOne`）。

## 檔案分工、資料保存與離線單檔
- `calc.js`：紐西蘭 2025–2026 稅務年度（1 April 2025 – 31 March 2026）純計算引擎（IRD PAYE 累進稅率、ACC Earner's Levy `1.67%` 上限 `$152,790`、KiwiSaver 員工 `0%/3%/4%/6%/8%/10%` 與雇主 `3%` 參考、Student Loan 超出 `$24,128` 部分 `12%`）。
- `app.js` / `index.html` / `style.css`：80/20 極簡試算介面，支援 Weekly / Fortnightly / Monthly / Annual 切換、年薪與時薪雙模式、純 SVG 薪資分配條、複製摘要與 Reset+Undo；`localStorage` 鍵 `nz-paye-kiwi.state.v1` 與 `nz-paye-kiwi.language`。
- 雙導流按鈕：`#share` 依 R053 置於「？」說明彈窗頂端；`#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback` 置於「？」說明彈窗底部。
- `offline.html`：由 `node tools/prepare-preview.mjs` 建置之單檔零 CDN 離線包，僅保留 `#moreApps` 與 `#feedback` 精確白名單外部連結，內嵌完整 MIT License。

## 本機預覽與測試指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nz-paye-kiwi --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nz-paye-kiwi
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：已完成本機開發、驗收與乾淨 `main` 提交，**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 GH 單線解耦規範，本對話不執行 `gh repo create` 或 `git push`）。
- **預定公開網址**：`https://peterkuo.github.io/nz-paye-kiwi/`（Public，主分支 `main` `/` 根目錄部署，HTTPS 強制）
- **公開清單投遞規格**：待 GH 發布員上線後補投遞 `directory_queue`，需標註 **(A) 類硬地區限定**、`data-region="NZ"` 與 `Beta` 標籤。
- **Local 測試清單**：已透過 `node C:\projects\webApp\webapp-kit\tools\catalog.mjs --add nz-paye-kiwi "NZ PAYE & KiwiSaver Calc"` 登記。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`, `192.png`, `512.png`）
- `node tools/prepare-preview.mjs`：PASS（`v001`，建置 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 2025–2026 五級距稅率／ACC 上限／KiwiSaver／Student Loan 邊界單元測試、`(A)` 類 `en` 語系回退、18 語 `directory-names.json`、離線白名單、SW 一致性與無孤兒控件）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nz-paye-kiwi --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nz-paye-kiwi`（concurrency-gate 槽位保護下）：PASS（5/5 gates）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「Local estimate only (NZ IRD 2025–2026 rates). Not official tax, legal, or financial advice.」。
- 模型依據：IRD 2025–2026 Tax Year（`$0–$15,600` 10.5%、`$15,601–$53,500` 17.5%、`$53,501–$78,100` 30%、`$78,101–$180,000` 33%、`$180,001+` 39%）、ACC Earner's Levy `1.67%`（上限 `$152,790`，最高 `$2,551.59/年`）、KiwiSaver 員工 `3%/4%/6%/8%/10%`（含雇主 `3%` 稅前參考）、Student Loan 超出 `$24,128` 部分 `12%`。

## 已知限制與下一步
- 不含 IETC（Independent Earner Tax Credit）、次要稅碼（S/SH/ST）或特殊減免（如 tailored tax code）。
- 下一步：由「GH 發布員」單線建倉 `peterkuo/nz-paye-kiwi`、推送 `main`、啟用 Pages 與投遞 `directory-queue`（`data-region="NZ"` + `Beta`）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T00:35:40.678Z
- **GitHub 儲存庫**：https://github.com/peterkuo/nz-paye-kiwi（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/nz-paye-kiwi/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs nz-paye-kiwi --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
