'use strict';

/* ───────────── 경로 · 기본 설정 ───────────── */
// GitHub Pages 저장소 사이트(아이디.github.io/저장소/)에서도 동작하도록 페이지 기준 절대 주소로 변환
const VENDOR = new URL('vendor/', location.href).href;
const PDFJS_BASE = VENDOR + 'pdfjs/';
const PDF_OPTS = {
    cMapUrl: PDFJS_BASE + 'cmaps/', cMapPacked: true,
    standardFontDataUrl: PDFJS_BASE + 'standard_fonts/',
    isEvalSupported: false // CSP와 충돌하지 않게
};
if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_BASE + 'pdf.worker.min.js';
const TESS_OPTS = {
    workerPath: VENDOR + 'tesseract/worker.min.js',
    corePath: VENDOR + 'tesseract-core/',
    langPath: VENDOR + 'tessdata/'
};
const MAX_FILES = 100;

/* ───────────── 다국어 ───────────── */
const dict = {
    ko: {
        subtitle: "빠르고 안전한 다중 문서 글자 수 분석기",
        dropMain: "📁 문서 파일을 여기에 끌어다 놓거나 클릭해서 고르세요.",
        dropSub: "(PDF · DOCX · HWP · HWPX · TXT / 한 번에 최대 100개)",
        btnDirect: "✍️ 텍스트 직접 입력",
        featTitle: "✨ ScriptGauge v1.2.1 주요 특징",
        feat1: "<strong>🔒 파일은 서버로 전송되지 않습니다:</strong> 모든 분석은 브라우저 안에서 이루어집니다. 분석 엔진과 OCR 데이터도 이 사이트에서 함께 제공되며, 보안 정책(CSP)으로 외부 서버로의 요청을 차단합니다.",
        feat2: "<strong>📄 지원 형식:</strong> PDF, DOCX, HWP, HWPX, TXT. 한국어·로마자 문서에 맞춰져 있고, 일본어·중국어는 글자 수와 형태 단위 단어 수를 제공합니다.",
        feat3: "<strong>🧠 스마트 보정:</strong> PDF의 줄바꿈과 벌어진 자간을 정리합니다. 확신할 수 없는 줄바꿈은 추정으로 표시하고 공백 포함 글자 수를 범위로 함께 보여줍니다. 공백 제외 글자 수는 보정의 영향을 거의 받지 않습니다.",
        feat4: "<strong>🤖 OCR 자동 전환:</strong> 스캔본이나 글자가 깨진 PDF는 Tesseract OCR로 인식합니다. 인식 신뢰도가 함께 표시되며 검토가 필요할 수 있습니다.",
        feat5: "<strong>📊 결과 활용:</strong> 합계, 바이트·원고지 환산, 단가 계산, CSV 내보내기와 표 복사를 지원합니다.",
        setBytes: "바이트 기준", optUtf8: "UTF-8", opt2b: "한글 2바이트",
        setNl: "줄바꿈 계산", optNl0: "세지 않음", optNl1: "1자", optNl2: "2자",
        setHf: "PDF 머리말·꼬리말·쪽번호 제외",
        setPrice: "단가", basisWs: "공백 포함 1자당", basisNoWs: "공백 제외 1자당", basisWords: "단어당", basisMs: "원고지 1매당",
        setAppend: "새 파일을 기존 결과에 추가",
        btnCsv: "⬇️ CSV", btnCopy: "📋 표 복사", btnClear: "🗑️ 전체 지우기", btnCancel: "⏹ OCR 중지",
        thFile: "파일명", thSp: "공백 포함", thNoSp: "공백 제외", thWords: "단어 수", thBytes: "바이트", thMs: "원고지(매)", thAmount: "금액", thStatus: "상태", thAction: "작업",
        tipSp: "줄바꿈은 '줄바꿈 계산' 설정에 따라 셉니다. 범위는 추정으로 처리한 줄바꿈이 모두 붙었을 때와 모두 띄어졌을 때의 값입니다.",
        tipMs: "200자 원고지 환산값입니다(문단마다 첫 칸 들여쓰기, 20칸 × 10줄). 실제 원고지 작성 규칙과는 차이가 있습니다.",
        total: "합계", totalCount: "{n}개", rangeLbl: "범위", csvMin: "공백 포함(최소)", csvMax: "공백 포함(최대)",
        btnView: "상세", footerSupport: "기술 지원 및 문의:", btnClose: "닫기 ✕",
        modTitle: "⚙️ 텍스트 처리 모드", modSmart: "🧠 스마트 보정", modSpace: "⬜ 줄바꿈→띄어쓰기", modJoin: "🧲 줄바꿈→붙이기", modKeep: "📄 원문 그대로",
        btnOcr: "🤖 강제 OCR", btnStop: "⏹ OCR 중지", btnStopping: "중지하는 중…", btnFormat: "✨ 분석 및 보정", btnTextLayer: "📄 PDF 텍스트로 되돌리기",
        diffToggle: "변경 표시", diffLegend: "초록 ⏎: 띄어쓰기로 바꾼 줄바꿈 · 초록 밑줄: 추가한 공백 · 빨강 ⏎: 붙인 줄바꿈 · 빨강 ·: 삭제한 공백",
        diff_sp: "줄바꿈 → 띄어쓰기", diff_join: "줄바꿈을 붙임", diff_del: "공백 삭제", diff_add: "공백 추가",
        diffRest: "여기부터는 직접 수정된 부분이라 비교하지 않습니다.",
        colAfter: "보정 후", colRaw: "원문 그대로",
        stWs: "공백 포함", stNoWs: "공백 제외", stWords: "단어 수", stUtf8: "바이트 (UTF-8)", st2b: "바이트 (한글 2바이트)", stMs: "원고지 (200자 환산)", stCjk: "한자·가나 글자 수",
        placeholder: "텍스트를 붙여넣으면 바로 글자 수가 계산됩니다. PDF에서 복사해 줄바꿈이 엉킨 텍스트라면 [분석 및 보정]을 누르세요.",
        manualTitle: "✍️ 직접 입력",
        alertLimit: "한 번에 최대 100개까지 처리할 수 있습니다.",
        alertBusy: "다른 작업이 진행 중입니다. 끝난 뒤 다시 시도해 주세요.",
        alertNoText: "텍스트가 비어 있습니다.",
        alertScanFail: "OCR 실패: ",
        confirmDiscard: "직접 수정한 내용을 버리고 원문에서 다시 보정할까요?",
        confirmClear: "모든 결과를 지울까요?",
        copied: "표를 클립보드에 복사했습니다.", copyFail: "복사하지 못했습니다.",
        extWait: "텍스트 추출 중", ocrScan: "OCR 인식 중", ocrLoading: "OCR 엔진 준비 중", pageFmt: "{p}/{total}쪽",
        doneAll: "🎉 분석이 끝났습니다.", cancelled: "OCR을 중지했습니다.",
        errLib: "분석 엔진을 불러오지 못했습니다. 페이지를 새로고침해 주세요.",
        errLibOcr: "OCR 엔진을 불러오지 못했습니다. 페이지를 새로고침해 주세요.",
        st_pending: "⏳ 대기", st_working: "⚙️ 처리 중", st_ok: "✅ 정상", st_review: "⚠️ 검토 필요", st_ocr: "🤖 OCR 인식", st_ocrLow: "⚠️ OCR 검토 필요",
        st_forceOcr: "🤖 강제 OCR", st_manual: "✍️ 직접 입력", st_edited: "✏️ 직접 수정", st_error: "❌ 추출 오류", st_unsupported: "지원하지 않는 형식",
        st_encrypted: "🔒 암호 문서", st_distribution: "🔒 배포용 문서", st_cancelled: "⏹ OCR 중지됨",
        noteEmptyPages: "텍스트가 거의 없는 쪽: {n}. 이미지로 된 쪽이라면 [강제 OCR]을 사용하세요.",
        noteHf: "머리말·꼬리말·쪽번호로 보이는 줄 {n}개를 제외했습니다. 상단 설정에서 끌 수 있습니다.",
        noteOcrConf: "OCR 평균 신뢰도 {n}%. 띄어쓰기와 잘못 인식된 글자를 검토하세요.",
        noteShattered: "자간이 벌어진 줄 {n}개를 붙였습니다. 이 줄의 띄어쓰기는 복원할 수 없어 공백 포함 수치를 범위로 표시합니다.",
        noteAmb: "확신할 수 없는 줄바꿈 {n}곳을 추정으로 처리했습니다. 공백 포함 범위에 반영되어 있습니다.",
        noteHyphen: "줄 끝 하이픈으로 나뉜 영어 단어 {n}개를 이었습니다.",
        noteKept: "줄바꿈이 문단 구분으로 보여 그대로 두었습니다. PDF에서 복사한 텍스트라면 [줄바꿈→띄어쓰기]를 골라 보세요.",
        noteEdited: "직접 수정한 텍스트 기준 수치입니다. [분석 및 보정]을 누르면 원문에서 다시 계산합니다.",
        noteCancelled: "OCR을 중지해 PDF에 들어 있던 텍스트만 반영했습니다.",
        noteUnsupported: "PDF, DOCX, HWP, HWPX, TXT 파일만 지원합니다.",
        noteEncrypted: "암호가 걸린 문서라 열 수 없습니다.",
        noteDistribution: "배포용(열람 제한) 한글 문서는 본문이 암호화되어 있어 읽을 수 없습니다. PDF로 저장해 올려 주세요.",
        noteOldHwp: "HWP 5.0 형식이 아니거나 손상된 파일입니다. 한글에서 HWPX나 PDF로 다시 저장해 보세요.",
        noteError: "추출 오류: {n}"
    },
    en: {
        subtitle: "Fast & Secure Multi-Document Character Counter",
        dropMain: "📁 Drag & drop documents here, or click to browse.",
        dropSub: "(PDF · DOCX · HWP · HWPX · TXT / up to 100 files at once)",
        btnDirect: "✍️ Paste Text",
        featTitle: "✨ ScriptGauge v1.2.1 Key Features",
        feat1: "<strong>🔒 Files never leave your device:</strong> all analysis runs inside your browser. The engines and OCR data are served from this site, and a Content Security Policy blocks requests to other servers.",
        feat2: "<strong>📄 Formats:</strong> PDF, DOCX, HWP, HWPX, TXT. Tuned for Korean and Latin-script documents; Japanese and Chinese get character counts and segmenter-based word counts.",
        feat3: "<strong>🧠 Smart cleanup:</strong> fixes PDF line breaks and letter-spaced text. Uncertain line breaks are flagged, and the with-spaces count is shown as a range. Counts without spaces are almost unaffected by cleanup.",
        feat4: "<strong>🤖 Automatic OCR:</strong> scanned or garbled PDFs are read with Tesseract OCR. Results show a confidence score and may need review.",
        feat5: "<strong>📊 Output:</strong> totals, byte and manuscript-page counts, pricing, CSV export and table copy.",
        setBytes: "Bytes", optUtf8: "UTF-8", opt2b: "2 bytes per non-ASCII",
        setNl: "Line breaks count as", optNl0: "0", optNl1: "1 char", optNl2: "2 chars",
        setHf: "Skip PDF headers, footers & page numbers",
        setPrice: "Rate", basisWs: "per char (w/ spaces)", basisNoWs: "per char (w/o spaces)", basisWords: "per word", basisMs: "per manuscript page",
        setAppend: "Add new files to existing results",
        btnCsv: "⬇️ CSV", btnCopy: "📋 Copy table", btnClear: "🗑️ Clear all", btnCancel: "⏹ Stop OCR",
        thFile: "Filename", thSp: "Chars (w/ spaces)", thNoSp: "Chars (w/o spaces)", thWords: "Words", thBytes: "Bytes", thMs: "Manuscript pp.", thAmount: "Amount", thStatus: "Status", thAction: "Action",
        tipSp: "Line breaks are counted per the 'Line breaks' setting. The range shows the values if every uncertain line break were joined vs. spaced.",
        tipMs: "Estimated 200-cell Korean manuscript pages (first-cell indent per paragraph, 20 × 10 grid). Real manuscript rules differ.",
        total: "Total", totalCount: "{n} items", rangeLbl: "range", csvMin: "Chars w/ spaces (min)", csvMax: "Chars w/ spaces (max)",
        btnView: "Details", footerSupport: "Tech Support & Inquiries:", btnClose: "Close ✕",
        modTitle: "⚙️ Text Processing Mode", modSmart: "🧠 Smart cleanup", modSpace: "⬜ Breaks → spaces", modJoin: "🧲 Breaks → join", modKeep: "📄 Keep original",
        btnOcr: "🤖 Force OCR", btnStop: "⏹ Stop OCR", btnStopping: "Stopping…", btnFormat: "✨ Analyze & Fix", btnTextLayer: "📄 Back to PDF text",
        diffToggle: "Show changes", diffLegend: "Green ⏎: break turned into a space · Green underline: added space · Red ⏎: joined break · Red ·: removed space",
        diff_sp: "Line break → space", diff_join: "Line break joined", diff_del: "Space removed", diff_add: "Space added",
        diffRest: "From here on the text was edited by hand and is not compared.",
        colAfter: "After cleanup", colRaw: "Original",
        stWs: "Chars (w/ spaces)", stNoWs: "Chars (w/o spaces)", stWords: "Words", stUtf8: "Bytes (UTF-8)", st2b: "Bytes (2 per non-ASCII)", stMs: "Manuscript pages (200)", stCjk: "Han/Kana characters",
        placeholder: "Paste text to count it instantly. If it came from a PDF with broken line breaks, click [Analyze & Fix].",
        manualTitle: "✍️ Pasted text",
        alertLimit: "You can process up to 100 files at once.",
        alertBusy: "Another task is running. Please try again when it finishes.",
        alertNoText: "The text is empty.",
        alertScanFail: "OCR failed: ",
        confirmDiscard: "Discard your edits and re-run cleanup on the original?",
        confirmClear: "Clear all results?",
        copied: "Table copied to clipboard.", copyFail: "Could not copy.",
        extWait: "Extracting text", ocrScan: "Running OCR", ocrLoading: "Preparing OCR engine", pageFmt: "page {p}/{total}",
        doneAll: "🎉 All done.", cancelled: "OCR stopped.",
        errLib: "Could not load the analysis engine. Please reload the page.",
        errLibOcr: "Could not load the OCR engine. Please reload the page.",
        st_pending: "⏳ Queued", st_working: "⚙️ Working", st_ok: "✅ OK", st_review: "⚠️ Needs review", st_ocr: "🤖 OCR", st_ocrLow: "⚠️ OCR – review",
        st_forceOcr: "🤖 Forced OCR", st_manual: "✍️ Pasted", st_edited: "✏️ Edited", st_error: "❌ Error", st_unsupported: "Unsupported",
        st_encrypted: "🔒 Encrypted", st_distribution: "🔒 Restricted HWP", st_cancelled: "⏹ OCR stopped",
        noteEmptyPages: "Pages with almost no text: {n}. If they are images, use [Force OCR].",
        noteHf: "Skipped {n} lines that look like headers, footers or page numbers. You can turn this off above.",
        noteOcrConf: "Average OCR confidence {n}%. Check spacing and misread characters.",
        noteShattered: "Joined {n} letter-spaced lines. Their word spacing cannot be restored, so the with-spaces count is shown as a range.",
        noteAmb: "{n} uncertain line breaks were resolved by estimate and are reflected in the range.",
        noteHyphen: "Rejoined {n} words split by a line-end hyphen.",
        noteKept: "Line breaks look like paragraph breaks, so they were kept. If this text came from a PDF, try [Breaks → spaces].",
        noteEdited: "Counts reflect your edits. Click [Analyze & Fix] to recalculate from the original.",
        noteCancelled: "OCR was stopped; only the text embedded in the PDF is used.",
        noteUnsupported: "Only PDF, DOCX, HWP, HWPX and TXT files are supported.",
        noteEncrypted: "This document is password-protected.",
        noteDistribution: "Restricted (distribution) HWP files are encrypted and cannot be read. Save it as PDF and try again.",
        noteOldHwp: "Not an HWP 5.0 file, or the file is damaged. Try re-saving it as HWPX or PDF.",
        noteError: "Extraction error: {n}"
    }
};

/* ───────────── 상태 ───────────── */
const DEFAULT_SETTINGS = { byteMode: 'utf8', nlWeight: 0, stripHF: true, price: 0, priceBasis: 'withSpaces', append: true, lang: null };
let settings = { ...DEFAULT_SETTINGS };
try { const s = JSON.parse(localStorage.getItem('scriptgauge.settings') || 'null'); if (s) settings = { ...settings, ...s }; } catch (_) {}
function saveSettings() { try { localStorage.setItem('scriptgauge.settings', JSON.stringify(settings)); } catch (_) {} }

let currentLang = (settings.lang === 'ko' || settings.lang === 'en') ? settings.lang
    : ((navigator.language || 'en').toLowerCase().startsWith('ko') ? 'ko' : 'en');

const store = new Map();
let order = [];
let seq = 0, manualSeq = 0;
let sortState = { key: null, asc: false };
let busy = false, cancelFlag = false, ocrRunning = false, ocrEntryId = null;
let currentId = null, lastFocus = null;

/* ───────────── 유틸 ───────────── */
const $ = id => document.getElementById(id);
const t = key => ((dict[currentLang] || {})[key]) ?? dict.ko[key] ?? key;
const fill = (key, n) => t(key).replace('{n}', n);
const pageLbl = (p, total) => t('pageFmt').replace('{p}', p).replace('{total}', total);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = n => (Number.isFinite(n) ? n : 0).toLocaleString(currentLang === 'ko' ? 'ko-KR' : 'en-US', { maximumFractionDigits: 2 });
const round2 = n => Math.round(n * 100) / 100;
function median(a) { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
function percentile(a, p) { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); return s[Math.floor(p * (s.length - 1))]; }
function debounce(fn, ms) { let tm; return (...args) => { clearTimeout(tm); tm = setTimeout(() => fn(...args), ms); }; }
const cur = () => (currentId ? store.get(currentId) : null);
const nameOf = e => (e.kind === 'manual' ? `${t('manualTitle')} ${e.seq}` : e.filename);

/* ───────────── 정규화 · 카운팅 ───────────── */
function normalizeBase(s) {
    return (s || '').normalize('NFC')
        .replace(/\r\n?/g, '\n')
        .replace(/[\u200B-\u200D\u2060\uFEFF]/g, '')
        .replace(/[\u00A0\u2000-\u200A\u202F\u205F\u3000]/g, ' ');
}

const HAS_SEG = typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function';
const SEG_G = HAS_SEG ? new Intl.Segmenter('ko', { granularity: 'grapheme' }) : null;
const SEG_W = HAS_SEG ? new Intl.Segmenter('ja', { granularity: 'word' }) : null;
const RE_COMPLEX = /[\uD800-\uDFFF\u0300-\u036F\u1160-\u11FF\u200D\uFE0F\u20E3]/;
const RE_KANA = /[\p{Script=Hiragana}\p{Script=Katakana}]/u;
const RE_HAN = /\p{Script=Han}/u;
const RE_HANGUL = /[\uAC00-\uD7A3]/;
const RE_CJ = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;

function glen(s) {
    if (!SEG_G || !RE_COMPLEX.test(s)) return s.length;
    let n = 0; for (const _ of SEG_G.segment(s)) n++; return n;
}

function countWords(text) {
    let n = 0;
    for (const tok of text.split(/\s+/)) {
        if (!tok) continue;
        if (SEG_W && (RE_KANA.test(tok) || (RE_HAN.test(tok) && !RE_HANGUL.test(tok)))) {
            let k = 0; for (const s of SEG_W.segment(tok)) if (s.isWordLike) k++;
            n += Math.max(1, k);
        } else n++;
    }
    return n;
}

function calcStats(text) {
    text = text || '';
    const nl = (text.match(/\n/g) || []).length;
    const body = text.replace(/\n/g, '');
    const nlw = nl * settings.nlWeight;
    let b2 = 0; for (const ch of body) b2 += ch.codePointAt(0) < 128 ? 1 : 2;
    let gridLines = 0;
    for (const para of text.split('\n')) { const p = para.trim(); if (p) gridLines += Math.ceil((glen(p) + 1) / 20); }
    return {
        withSpaces: glen(body) + nlw,
        withoutSpaces: glen(body.replace(/\s/g, '')),
        words: countWords(text),
        utf8: new TextEncoder().encode(body).length + nlw,
        b2: b2 + nlw,
        manuscript: gridLines / 10,
        cjk: (text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu) || []).length
    };
}

/* ───────────── 보정 엔진 ───────────── */
const PARTICLES = new Set(['은','는','을','를','에','에서','에게','께서','께','으로','로','와','과','의','까지','부터','마저','조차','처럼','보다','만큼',
    '에는','에서는','에게는','으로는','로는','에도','에서도','으로도','로도','이나','이라는','라는','이라고','라고','이며','이고','입니다','습니다','니다',
    '요','죠','들','들은','들이','들을','들의','들에게','적','적인','적으로','과의','와의','으로서','로서','으로써','로써']);
const EOJEOL_END = /[다고며면서지요게은는을를의에도로과와가이든데까야죠니네]$/;
const BULLET = /^([-–•·*▪◦○●■□▶▷※]|\(?\d{1,3}[.)](?=\s)|[①-⑳]|[가나다라마바사아자차카타파하][.)](?=\s))/;
const RE_WIDE = /[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/g;
const vw = s => s.length + (s.match(RE_WIDE) || []).length;
const stripP = s => s.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');

function isShattered(line) {
    const toks = line.split(/ +/).filter(Boolean);
    if (toks.length < 5) return false;
    const single = toks.filter(w => [...w].length === 1 && /\p{L}/u.test(w)).length;
    return single / toks.length >= 0.7;
}

function applyFormatting(src, mode) {
    const info = { ambSpace: 0, ambJoin: 0, ambBreaks: 0, shattered: 0, hyphen: 0, keptBreaks: false };
    const base = normalizeBase(src);
    if (mode === 'keep') return { text: base.replace(/\u00AD/g, '').replace(/^\n+|\n+$/g, ''), info };

    let lines = base.replace(/\t/g, ' ').split('\n').map(l => l.trim());

    // 1) 자간이 벌어진 줄: 줄 단위로만 판정하고 붙인다
    if (mode === 'smart') {
        lines = lines.map(l => {
            if (!isShattered(l)) return l;
            info.shattered++;
            if (/ {2,}/.test(l)) return l.split(/ {2,}/).map(w => w.replace(/ /g, '')).join(' ');
            const gaps = (l.match(/ +/g) || []).length;
            info.ambJoin += gaps;
            return l.replace(/ +/g, '');
        });
    }

    // 2) 줄바꿈 판정
    const n = lines.length;
    const decisions = new Array(Math.max(0, n - 1));
    let wrapped = true, p80 = 0, tokenFreq = null;

    if (mode === 'smart') {
        const widths = lines.filter(Boolean).map(vw);
        p80 = percentile(widths, 0.8);
        const full = widths.filter(w => w >= p80 * 0.85).length;
        if (widths.length >= 3) wrapped = p80 >= 30 && p80 <= 160 && full / widths.length >= 0.4;
        else wrapped = widths.length === 2 && widths[0] >= 40 && p80 <= 160;
        if (wrapped) {
            tokenFreq = new Map();
            for (const l of lines) {
                const toks = l.split(' ').filter(Boolean);
                for (let k = 1; k < toks.length - 1; k++) { const w = stripP(toks[k]); if (w) tokenFreq.set(w, (tokenFreq.get(w) || 0) + 1); }
            }
        } else {
            info.keptBreaks = lines.some((l, i) => l && lines[i + 1]);
        }
    }

    let jHits = 0, sHits = 0;
    for (let i = 0; i < n - 1; i++) {
        const a = lines[i], b = lines[i + 1];
        if (!a || !b) { decisions[i] = 'hard'; continue; }
        if (mode === 'space') { decisions[i] = 'space'; continue; }
        if (mode === 'join') { decisions[i] = 'join'; continue; }
        if (!wrapped || vw(a) < p80 * 0.7 || BULLET.test(b)) { decisions[i] = 'hard'; continue; }
        if (/[A-Za-z][-\u00AD]$/.test(a) && /^[a-z]/.test(b)) { decisions[i] = 'hyphen'; continue; }
        const ca = a.slice(-1), cb = b[0];
        if (RE_CJ.test(ca) && RE_CJ.test(cb)) { decisions[i] = 'join'; continue; }
        if (RE_HANGUL.test(cb) && (RE_HANGUL.test(ca) || /[A-Za-z0-9)\]]/.test(ca))) {
            const prevTok = a.slice(a.lastIndexOf(' ') + 1), nextTok = b.split(' ')[0];
            const pw = stripP(prevTok), nw = stripP(nextTok);
            if (PARTICLES.has(nw)) { decisions[i] = 'join'; jHits++; continue; }
            const fc = tokenFreq?.get(stripP(prevTok + nextTok)) || 0;
            const fa = tokenFreq?.get(pw) || 0, fb = tokenFreq?.get(nw) || 0;
            if (fc > 0 && fc >= Math.min(fa, fb)) { decisions[i] = 'join'; jHits++; continue; }
            if (fa > 0 && fb > 0) { decisions[i] = 'space'; sHits++; continue; }
            decisions[i] = EOJEOL_END.test(pw) ? 'amb-space' : 'amb-join';
            continue;
        }
        decisions[i] = 'space';
    }
    const decided = jHits + sHits;
    const docDefault = decided >= 3 ? (jHits / decided > 0.5 ? 'join' : 'space') : null;

    let out = '';
    for (let i = 0; i < n; i++) {
        if (i > 0) {
            const d = decisions[i - 1];
            if (d === 'hard') out += '\n';
            else if (d === 'space') out += ' ';
            else if (d === 'hyphen') { out = out.slice(0, -1); info.hyphen++; }
            else if (d !== 'join') {
                const pick = docDefault || (d === 'amb-space' ? 'space' : 'join');
                info.ambBreaks++;
                if (pick === 'space') { out += ' '; info.ambSpace++; } else info.ambJoin++;
            }
        }
        out += lines[i];
    }
    out = out.replace(/\u00AD/g, '').replace(/ {2,}/g, ' ').replace(/^\n+|\s+$/g, '');
    return { text: out, info };
}

/* ───────────── PDF ───────────── */
async function loadPdf(file) {
    if (!window.pdfjsLib) throw new Error(t('errLib'));
    return pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), ...PDF_OPTS }).promise;
}

function joinLineItems(items) {
    if (items.length === 1) return items[0].str;
    const fs = median(items.map(i => i.fs)) || 10;
    const gaps = [];
    for (let i = 1; i < items.length; i++) gaps.push(items[i].x - (items[i - 1].x + items[i - 1].w));
    const singles = items.filter(i => [...i.str.trim()].length <= 1).length;
    let thr = fs * 0.2;
    if (items.length >= 4 && singles / items.length > 0.6) {
        // 자간이 넓은 줄: 글자 사이 간격의 중앙값보다 확실히 큰 간격만 띄어쓰기로 본다
        const pos = gaps.filter(g => g > -fs * 0.1);
        if (pos.length) thr = Math.max(thr, median(pos) + fs * 0.15);
    }
    let s = items[0].str;
    for (let i = 1; i < items.length; i++) {
        const g = gaps[i - 1], str = items[i].str;
        if ((g > thr || g < -fs) && !/\s$/.test(s) && !/^\s/.test(str)) s += ' ';
        s += str;
    }
    return s;
}

function groupLines(items) {
    const raw = []; let curLine = null;
    for (const it of items) {
        if (typeof it.str !== 'string' || !it.str) continue;
        const tr = it.transform || [1, 0, 0, 1, 0, 0];
        const fs = Math.hypot(tr[2], tr[3]) || it.height || 10;
        const x = tr[4], y = tr[5];
        if (!curLine || Math.abs(y - curLine.y) > Math.max(curLine.fs, fs) * 0.5) { curLine = { y, fs, items: [] }; raw.push(curLine); }
        curLine.items.push({ str: it.str, x, w: it.width || 0, fs });
    }
    return raw.map(l => ({ y: l.y, fs: l.fs, text: joinLineItems(l.items).trim() })).filter(l => l.text);
}

async function extractPdf(e, onPage) {
    let pdf;
    try { pdf = await loadPdf(e.file); }
    catch (err) { if (err && err.name === 'PasswordException') throw new Error('ENCRYPTED'); throw err; }
    try {
        const pages = [];
        for (let n = 1; n <= pdf.numPages; n++) {
            if (onPage) onPage(n, pdf.numPages);
            const page = await pdf.getPage(n);
            const tc = await page.getTextContent();
            pages.push(groupLines(tc.items));
            page.cleanup();
        }
        return pages;
    } finally { pdf.destroy(); }
}

function assessPdf(pages) {
    let nonWs = 0, bad = 0; const empty = [];
    pages.forEach((lines, i) => {
        const s = lines.map(l => l.text).join('');
        const c = s.replace(/\s/g, '').length; nonWs += c;
        bad += (s.match(/[\uFFFD\p{Co}\u0000-\u0008\u000E-\u001F]/gu) || []).length;
        if (c < 10) empty.push(i + 1);
    });
    const per = pages.length ? nonWs / pages.length : 0;
    return { needOcr: per < 30 || (nonWs > 0 && bad / nonWs > 0.05), empty };
}

function detectHeaderFooter(pages) {
    const drop = new Set();
    const key = s => s.replace(/\s+/g, '').replace(/\d+/g, '#');
    const isPageNum = s => /^[\s\-–—(\[<]*(p(age)?\.?\s*)?\d{1,4}(\s*(\/|of)\s*\d{1,4})?\s*(쪽|페이지)?[\s\-–—)\]>]*$/i.test(s);
    const edgeIdx = lines => [...new Set([0, 1, lines.length - 2, lines.length - 1])].filter(i => i >= 0 && i < lines.length);
    const counts = new Map();
    pages.forEach(lines => {
        new Set(edgeIdx(lines).map(i => key(lines[i].text))).forEach(k => counts.set(k, (counts.get(k) || 0) + 1));
    });
    const minRep = Math.max(3, Math.ceil(pages.length * 0.5));
    pages.forEach((lines, p) => edgeIdx(lines).forEach(i => {
        const s = lines[i].text.trim(), k = key(s);
        if (isPageNum(s) || (pages.length >= 3 && k && counts.get(k) >= minRep)) drop.add(p + ':' + i);
    }));
    return drop;
}

function buildPdfText(pages, stripHF) {
    const drop = stripHF ? detectHeaderFooter(pages) : new Set();
    let out = '';
    pages.forEach((lines, p) => {
        const kept = lines.filter((_, i) => !drop.has(p + ':' + i));
        const dys = [];
        for (let i = 1; i < kept.length; i++) { const dy = kept[i - 1].y - kept[i].y; if (dy > 0) dys.push(dy); }
        const typical = median(dys);
        kept.forEach((l, i) => {
            if (i > 0) {
                const dy = kept[i - 1].y - l.y;
                const para = (dy < 0 && -dy > l.fs * 0.5) || (typical > 0 && dy > typical * 1.6);
                out += para ? '\n\n' : '\n';
            }
            out += l.text;
        });
        if (kept.length) out += '\n';
    });
    return { text: out, removed: drop.size };
}

async function createOcrWorker(onMsg) {
    if (typeof Tesseract === 'undefined') throw new Error(t('errLibOcr'));
    return Tesseract.createWorker('kor+eng', 1, {
        ...TESS_OPTS,
        logger: m => {
            if (onMsg && m && m.status && !/recogniz/i.test(m.status)) onMsg(`${t('ocrLoading')} ${Math.round((m.progress || 0) * 100)}%`);
        }
    });
}

async function ocrPdf(file, worker, onPage) {
    const pdf = await loadPdf(file);
    let text = ''; const confs = [];
    try {
        for (let n = 1; n <= pdf.numPages; n++) {
            if (cancelFlag) throw new Error('CANCELLED');
            if (onPage) onPage(n, pdf.numPages);
            const page = await pdf.getPage(n);
            const vp = page.getViewport({ scale: 2 });
            const canvas = document.createElement('canvas');
            canvas.width = Math.ceil(vp.width); canvas.height = Math.ceil(vp.height);
            await page.render({ canvasContext: canvas.getContext('2d', { willReadFrequently: true }), viewport: vp }).promise;
            const { data } = await worker.recognize(canvas);
            text += (data.text || '') + '\n\n';
            if (data.text && data.text.trim()) confs.push(data.confidence);
            canvas.width = canvas.height = 0;
            page.cleanup();
        }
        return { text, confidence: confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : 0, pages: pdf.numPages };
    } finally { pdf.destroy(); }
}

/* ───────────── HWP (5.0, 바이너리) ───────────── */
function readCFB(buf) {
    const sig = [0xD0, 0xCF, 0x11, 0xE0, 0xA1, 0xB1, 0x1A, 0xE1];
    for (let i = 0; i < 8; i++) if (buf[i] !== sig[i]) throw new Error('NOT_CFB');
    const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    const secSize = 1 << dv.getUint16(30, true), miniSize = 1 << dv.getUint16(32, true);
    const numFat = dv.getUint32(44, true), dirStart = dv.getUint32(48, true), miniCutoff = dv.getUint32(56, true);
    const miniFatStart = dv.getUint32(60, true), numMiniFat = dv.getUint32(64, true);
    const END = 0xFFFFFFFA;
    const secOff = s => (s + 1) * secSize;

    const fatSecs = [];
    for (let i = 0; i < 109 && fatSecs.length < numFat; i++) fatSecs.push(dv.getUint32(76 + i * 4, true));
    let d = dv.getUint32(68, true), guard = 0;
    while (fatSecs.length < numFat && d < END && guard++ < 100000) {
        const off = secOff(d), per = secSize / 4 - 1;
        for (let i = 0; i < per && fatSecs.length < numFat; i++) fatSecs.push(dv.getUint32(off + i * 4, true));
        d = dv.getUint32(off + per * 4, true);
    }
    const perSec = secSize / 4;
    const fat = new Uint32Array(fatSecs.length * perSec);
    fatSecs.forEach((s, k) => { const off = secOff(s); for (let i = 0; i < perSec; i++) fat[k * perSec + i] = dv.getUint32(off + i * 4, true); });

    const chain = (start, table) => { const out = []; let s = start, g = 0; while (s < END && g++ <= table.length) { out.push(s); s = table[s]; } return out; };
    const readChain = start => {
        const secs = chain(start, fat), out = new Uint8Array(secs.length * secSize);
        secs.forEach((s, i) => out.set(buf.subarray(secOff(s), secOff(s) + secSize), i * secSize));
        return out;
    };

    const dirBytes = readChain(dirStart), ddv = new DataView(dirBytes.buffer);
    const entries = [];
    for (let off = 0; off + 128 <= dirBytes.length; off += 128) {
        const nameLen = ddv.getUint16(off + 64, true);
        let name = '';
        for (let i = 0; i < Math.max(0, nameLen / 2 - 1); i++) name += String.fromCharCode(ddv.getUint16(off + i * 2, true));
        entries.push({ name, type: dirBytes[off + 66], left: ddv.getUint32(off + 68, true), right: ddv.getUint32(off + 72, true),
            child: ddv.getUint32(off + 76, true), start: ddv.getUint32(off + 116, true), size: ddv.getUint32(off + 120, true) });
    }
    const root = entries[0];
    const miniStream = root && root.start < END ? readChain(root.start) : new Uint8Array(0);
    let miniFat = new Uint32Array(0);
    if (numMiniFat && miniFatStart < END) {
        const b = readChain(miniFatStart), v = new DataView(b.buffer);
        miniFat = new Uint32Array(b.length / 4);
        for (let i = 0; i < miniFat.length; i++) miniFat[i] = v.getUint32(i * 4, true);
    }
    const readStream = e => {
        if (e.size < miniCutoff) {
            const secs = chain(e.start, miniFat), out = new Uint8Array(secs.length * miniSize);
            secs.forEach((s, i) => out.set(miniStream.subarray(s * miniSize, (s + 1) * miniSize), i * miniSize));
            return out.subarray(0, e.size);
        }
        return readChain(e.start).subarray(0, e.size);
    };
    const files = {};
    const walk = (idx, prefix, seen) => {
        if (idx === 0xFFFFFFFF || idx >= entries.length || seen.has(idx)) return;
        seen.add(idx);
        const e = entries[idx]; if (!e || e.type === 0) return;
        walk(e.left, prefix, seen); walk(e.right, prefix, seen);
        if (e.type === 2) files[prefix + e.name] = e;
        else if (e.type === 1) walk(e.child, prefix + e.name + '/', seen);
    };
    if (root) walk(root.child, '', new Set());
    return { files, read: p => (files[p] ? readStream(files[p]) : null) };
}

async function inflateRaw(u8) {
    if (window.pako) return pako.inflateRaw(u8);
    if (typeof DecompressionStream === 'function') {
        const stream = new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return new Uint8Array(await new Response(stream).arrayBuffer());
    }
    throw new Error(t('errLib'));
}

function hwpParaText(dv, off, size) {
    let s = ''; const end = off + size;
    for (let p = off; p + 1 < end;) {
        const c = dv.getUint16(p, true);
        if (c >= 32) { s += String.fromCharCode(c); p += 2; continue; }
        switch (c) {
            case 10: s += '\n'; p += 2; break;
            case 24: s += '-'; p += 2; break;
            case 30: case 31: s += ' '; p += 2; break;
            case 0: case 13: case 25: case 26: case 27: case 28: case 29: p += 2; break;
            case 9: s += '\t'; p += 16; break;
            default: p += 16; // 인라인·확장 컨트롤은 8 WCHAR
        }
    }
    return s;
}

function parseHwpRecords(data) {
    const dv = new DataView(data.buffer, data.byteOffset, data.byteLength);
    let off = 0, out = '';
    while (off + 4 <= data.length) {
        const h = dv.getUint32(off, true); off += 4;
        const tag = h & 0x3FF; let size = (h >>> 20) & 0xFFF;
        if (size === 0xFFF) { if (off + 4 > data.length) break; size = dv.getUint32(off, true); off += 4; }
        if (tag === 67 && off + size <= data.length) out += hwpParaText(dv, off, size) + '\n'; // HWPTAG_PARA_TEXT
        off += size;
    }
    return out;
}

async function extractHwp(file) {
    const buf = new Uint8Array(await file.arrayBuffer());
    if (buf[0] === 0x50 && buf[1] === 0x4B) return extractHwpxFromBuffer(buf); // 확장자만 .hwp인 HWPX
    const cfb = readCFB(buf);
    const header = cfb.read('FileHeader');
    if (!header || header.length < 40) throw new Error('NOT_HWP');
    const props = new DataView(header.buffer, header.byteOffset, header.byteLength).getUint32(36, true);
    if (props & 2) throw new Error('ENCRYPTED');
    if (props & 4) throw new Error('DISTRIBUTION');
    const sections = Object.keys(cfb.files).filter(p => /^BodyText\/Section\d+$/.test(p))
        .sort((a, b) => Number(a.match(/\d+$/)[0]) - Number(b.match(/\d+$/)[0]));
    if (!sections.length) throw new Error('NOT_HWP');
    let out = '';
    for (const p of sections) {
        let data = cfb.read(p);
        if (props & 1) data = await inflateRaw(data);
        out += parseHwpRecords(data);
    }
    return out;
}

/* ───────────── HWPX · TXT ───────────── */
async function extractHwpxFromBuffer(buf) {
    if (!window.JSZip) throw new Error(t('errLib'));
    const zip = await JSZip.loadAsync(buf);
    const names = Object.keys(zip.files).filter(n => /^Contents\/section\d+\.xml$/i.test(n))
        .sort((a, b) => Number(a.match(/(\d+)\.xml$/i)[1]) - Number(b.match(/(\d+)\.xml$/i)[1]));
    if (!names.length) throw new Error('NOT_HWP');
    let out = '';
    for (const n of names) {
        const doc = new DOMParser().parseFromString(await zip.file(n).async('string'), 'application/xml');
        if (doc.getElementsByTagName('parsererror').length) throw new Error('XML');
        let lastP = null;
        for (const el of doc.getElementsByTagNameNS('*', 't')) {
            let p = el.parentNode; while (p && p.localName !== 'p') p = p.parentNode;
            if (lastP && p !== lastP) out += '\n';
            lastP = p;
            for (const node of el.childNodes) {
                if (node.nodeType === 3 || node.nodeType === 4) out += node.nodeValue;
                else if (node.nodeType === 1) {
                    const ln = node.localName;
                    if (ln === 'tab') out += '\t';
                    else if (ln === 'lineBreak') out += '\n';
                    else if (ln === 'nbSpace' || ln === 'fwSpace') out += ' ';
                    else if (ln === 'hyphen') out += '-';
                }
            }
        }
        out += '\n';
    }
    return out;
}
async function extractHwpx(file) { return extractHwpxFromBuffer(new Uint8Array(await file.arrayBuffer())); }

async function extractTxt(file) {
    const buf = new Uint8Array(await file.arrayBuffer());
    if (buf[0] === 0xFF && buf[1] === 0xFE) return new TextDecoder('utf-16le').decode(buf.subarray(2));
    if (buf[0] === 0xFE && buf[1] === 0xFF) return new TextDecoder('utf-16be').decode(buf.subarray(2));
    try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); }
    catch (_) { return new TextDecoder('euc-kr').decode(buf); }
}

/* ───────────── 항목 처리 ───────────── */
function newEntry(file) {
    return { id: 'f' + (++seq), kind: 'file', file, filename: file.name, ext: (file.name.split('.').pop() || '').toLowerCase(),
        status: 'pending', source: '', sourceKind: 'text', mode: 'smart', text: '', edited: false, fmt: null,
        stats: null, rawStats: null, pdfPages: null, emptyPages: [], hfRemoved: 0, ocrConf: null, errorKey: null, errorMsg: null };
}

async function extractEntry(e, onPage) {
    switch (e.ext) {
        case 'pdf': {
            const pages = await extractPdf(e, onPage);
            const q = assessPdf(pages);
            e.pdfPages = pages; e.emptyPages = q.empty; e.mode = 'smart'; e.sourceKind = 'text';
            return q.needOcr;
        }
        case 'docx': {
            if (!window.mammoth) throw new Error(t('errLib'));
            const r = await mammoth.extractRawText({ arrayBuffer: await e.file.arrayBuffer() });
            e.source = r.value.replace(/\n\n/g, '\n'); e.mode = 'keep'; return false;
        }
        case 'hwp': e.source = await extractHwp(e.file); e.mode = 'keep'; return false;
        case 'hwpx': e.source = await extractHwpx(e.file); e.mode = 'keep'; return false;
        case 'txt': e.source = await extractTxt(e.file); e.mode = 'smart'; return false;
        default: throw new Error('UNSUPPORTED');
    }
}

function updateStats(e, withRaw) {
    e.stats = calcStats(e.text);
    if (withRaw || !e.source) e.rawStats = e.source ? calcStats(normalizeBase(e.source)) : e.stats;
}

function reformat(e) {
    if (e.pdfPages && e.sourceKind === 'text') {
        const r = buildPdfText(e.pdfPages, settings.stripHF);
        e.source = r.text; e.hfRemoved = r.removed;
    }
    const f = applyFormatting(e.source, e.mode);
    e.text = f.text; e.fmt = f.info; e.edited = false;
    updateStats(e, true);
}

function failEntry(e, err) {
    const msg = (err && err.message) || String(err);
    const map = { UNSUPPORTED: ['unsupported', 'noteUnsupported'], ENCRYPTED: ['encrypted', 'noteEncrypted'],
        DISTRIBUTION: ['distribution', 'noteDistribution'], NOT_CFB: ['error', 'noteOldHwp'], NOT_HWP: ['error', 'noteOldHwp'] };
    const [st, key] = map[msg] || ['error', null];
    e.status = st; e.errorKey = key; e.errorMsg = key ? null : msg;
    e.text = ''; e.fmt = null; e.edited = false; updateStats(e, true);
    console.error(e.filename, err);
}

function applyOcrResult(e, r, kind) {
    e.source = r.text; e.sourceKind = 'ocr'; e.mode = 'smart'; e.ocrConf = r.confidence;
    const dens = r.pages ? r.text.replace(/\s/g, '').length / r.pages : 0;
    e.status = kind === 'force' ? 'forceOcr' : ((r.confidence < 70 || dens < 30) ? 'ocrLow' : 'ocr');
    reformat(e);
}

function finalizeCancelled(e) { e.sourceKind = 'text'; e.status = 'cancelled'; reformat(e); }

async function processFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    if (busy) return alert(t('alertBusy'));
    if (files.length > MAX_FILES) return alert(t('alertLimit'));
    if (!settings.append) { store.clear(); order = []; }
    busy = true; cancelFlag = false;
    const entries = files.map(f => { const e = newEntry(f); store.set(e.id, e); order.push(e.id); return e; });
    renderTable(); showStatus(true);

    const ocrQueue = [];
    for (let i = 0; i < entries.length; i++) {
        const e = entries[i];
        const label = `${t('extWait')} (${i + 1}/${entries.length}) · ${e.filename}`;
        updateStatus(label, (i / entries.length) * 100);
        e.status = 'working'; renderTable();
        try {
            const needOcr = await extractEntry(e, (p, total) => updateStatus(`${label} · ${pageLbl(p, total)}`, ((i + p / total) / entries.length) * 100));
            if (needOcr) { e.status = 'pending'; ocrQueue.push(e); }
            else { e.status = 'ok'; reformat(e); }
        } catch (err) { failEntry(e, err); }
        renderTable();
    }
    if (ocrQueue.length) await runOcrQueue(ocrQueue);
    busy = false;
    updateStatus(cancelFlag ? t('cancelled') : t('doneAll'), 100);
    cancelFlag = false;
    renderTable();
    setTimeout(() => { if (!busy) showStatus(false); }, 2500);
}

async function runOcrQueue(queue) {
    ocrRunning = true;
    const cancelBtn = $('btn-cancel');
    cancelBtn.hidden = false; cancelBtn.disabled = false; cancelBtn.textContent = t('btnCancel');
    let worker = null;
    for (let k = 0; k < queue.length; k++) {
        const e = queue[k];
        if (cancelFlag) { finalizeCancelled(e); renderTable(); continue; }
        ocrEntryId = e.id; e.status = 'working'; renderTable();
        const pct = p => (k + p) / queue.length * 100;
        try {
            if (!worker) worker = await createOcrWorker(msg => updateStatus(msg, null));
            const r = await ocrPdf(e.file, worker, (p, total) =>
                updateStatus(`${t('ocrScan')} (${k + 1}/${queue.length}) · ${e.filename} · ${pageLbl(p, total)}`, pct((p - 1) / total)));
            applyOcrResult(e, r, 'auto');
        } catch (err) {
            if (cancelFlag) finalizeCancelled(e); else failEntry(e, err);
        }
        renderTable();
    }
    if (worker) { try { await worker.terminate(); } catch (_) {} }
    ocrRunning = false; ocrEntryId = null; cancelBtn.hidden = true;
}

function cancelOcr() {
    if (!ocrRunning) return;
    cancelFlag = true;
    const b = $('btn-cancel'); b.disabled = true; b.textContent = t('btnStopping');
    refreshModal();
}

/* ───────────── 표 ───────────── */
const BADGE_CLASS = { ok: 'b-ok', review: 'b-warn', ocr: 'b-ocr', ocrLow: 'b-warn', forceOcr: 'b-ocr', manual: 'b-info', edited: 'b-info',
    pending: 'b-muted', working: 'b-muted', error: 'b-err', unsupported: 'b-err', encrypted: 'b-err', distribution: 'b-err', cancelled: 'b-warn' };

function statusKeyOf(e) {
    if (e.edited && e.kind !== 'manual') return 'edited';
    if (e.status === 'ok' && ((e.fmt && e.fmt.shattered) || (e.sourceKind === 'text' && e.emptyPages.length))) return 'review';
    return e.status;
}

function pagesStr(pages) { return pages.slice(0, 10).join(', ') + (pages.length > 10 ? ` … (+${pages.length - 10})` : ''); }

function notesOf(e) {
    const out = [];
    if (e.errorKey) out.push(t(e.errorKey)); else if (e.errorMsg) out.push(fill('noteError', e.errorMsg));
    if (e.status === 'cancelled') out.push(t('noteCancelled'));
    if (e.sourceKind === 'ocr' && e.ocrConf != null) out.push(fill('noteOcrConf', Math.round(e.ocrConf)));
    if (e.pdfPages && e.sourceKind === 'text') {
        if (e.emptyPages.length) out.push(fill('noteEmptyPages', pagesStr(e.emptyPages)));
        if (e.hfRemoved) out.push(fill('noteHf', e.hfRemoved));
    }
    if (e.edited) { if (e.kind !== 'manual') out.push(t('noteEdited')); }
    else if (e.fmt) {
        if (e.fmt.shattered) out.push(fill('noteShattered', e.fmt.shattered));
        if (e.fmt.ambBreaks) out.push(fill('noteAmb', e.fmt.ambBreaks));
        if (e.fmt.hyphen) out.push(fill('noteHyphen', e.fmt.hyphen));
        if (e.fmt.keptBreaks && e.mode === 'smart') out.push(t('noteKept'));
    }
    return out;
}

function rangeOf(e) {
    if (!e.fmt || e.edited || !e.stats) return null;
    const lo = e.stats.withSpaces - e.fmt.ambSpace, hi = e.stats.withSpaces + e.fmt.ambJoin;
    return lo === hi ? null : [lo, hi];
}

function amountOf(s) { const p = Number(settings.price) || 0; return (!p || !s) ? 0 : round2(p * (s[settings.priceBasis] || 0)); }

function colVal(e, key) {
    const s = e.stats; if (!s) return -1;
    if (key === 'bytes') return settings.byteMode === 'b2' ? s.b2 : s.utf8;
    if (key === 'amount') return amountOf(s);
    return s[key];
}

function visibleEntries() { return order.map(id => store.get(id)).filter(e => e && !(e.kind === 'manual' && !e.text.trim())); }
function sortedEntries() {
    const list = visibleEntries();
    if (sortState.key) list.sort((a, b) => { const d = colVal(a, sortState.key) - colVal(b, sortState.key); return sortState.asc ? d : -d; });
    return list;
}

function rowEl(e) {
    const tr = document.createElement('tr');
    const td = cls => { const c = document.createElement('td'); if (cls) c.className = cls; tr.appendChild(c); return c; };
    const nm = td('filename'); nm.textContent = nameOf(e); nm.title = nameOf(e);
    const sp = td('num');
    if (e.stats) {
        const b = document.createElement('b'); b.textContent = nf(e.stats.withSpaces); sp.appendChild(b);
        const r = rangeOf(e);
        if (r) { const d = document.createElement('span'); d.className = 'range'; d.textContent = `${t('rangeLbl')} ${nf(r[0])}–${nf(r[1])}`; sp.appendChild(d); }
    } else sp.textContent = '…';
    for (const k of ['withoutSpaces', 'words', 'bytes', 'manuscript']) td('num').textContent = e.stats ? nf(colVal(e, k)) : '…';
    td('num col-price').textContent = e.stats ? nf(amountOf(e.stats)) : '…';
    const st = td(), badge = document.createElement('span'), sk = statusKeyOf(e);
    badge.className = 'badge ' + (BADGE_CLASS[sk] || 'b-info'); badge.textContent = t('st_' + sk);
    const notes = notesOf(e); if (notes.length) badge.title = notes.join('\n');
    st.appendChild(badge);
    const act = td(), btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn-detail'; btn.textContent = t('btnView');
    btn.disabled = e.status === 'pending' || e.status === 'working';
    btn.addEventListener('click', () => openModal(e.id));
    act.appendChild(btn);
    return tr;
}

function totalsOf(list) {
    const done = list.filter(e => e.stats);
    const sum = k => done.reduce((a, e) => a + colVal(e, k), 0);
    let lo = 0, hi = 0;
    done.forEach(e => { const r = rangeOf(e); lo += r ? r[0] : e.stats.withSpaces; hi += r ? r[1] : e.stats.withSpaces; });
    return { count: list.length, withSpaces: sum('withSpaces'), lo, hi, withoutSpaces: sum('withoutSpaces'), words: sum('words'),
        utf8: done.reduce((a, e) => a + e.stats.utf8, 0), b2: done.reduce((a, e) => a + e.stats.b2, 0),
        bytes: sum('bytes'), manuscript: round2(sum('manuscript')), amount: round2(sum('amount')) };
}

function renderTable() {
    const list = sortedEntries();
    $('results').hidden = list.length === 0;
    $('result-tbody').replaceChildren(...list.map(rowEl));
    const tfoot = $('result-tfoot'); tfoot.replaceChildren();
    if (list.length >= 2) {
        const T = totalsOf(list), tr = document.createElement('tr');
        const td = (txt, cls) => { const c = document.createElement('td'); if (cls) c.className = cls; c.textContent = txt; tr.appendChild(c); return c; };
        td(`${t('total')} (${fill('totalCount', T.count)})`);
        const sp = td(nf(T.withSpaces), 'num');
        if (T.lo !== T.hi) { const d = document.createElement('span'); d.className = 'range'; d.textContent = `${t('rangeLbl')} ${nf(T.lo)}–${nf(T.hi)}`; sp.appendChild(d); }
        td(nf(T.withoutSpaces), 'num'); td(nf(T.words), 'num'); td(nf(T.bytes), 'num'); td(nf(T.manuscript), 'num');
        td(nf(T.amount), 'num col-price'); td(''); td('');
        tfoot.appendChild(tr);
    }
    document.querySelectorAll('th.sortable').forEach(th => {
        const active = th.dataset.key === sortState.key;
        th.querySelector('.sort-icon').textContent = active ? (sortState.asc ? ' ▲' : ' ▼') : ' ↕';
        th.setAttribute('aria-sort', active ? (sortState.asc ? 'ascending' : 'descending') : 'none');
    });
    $('result-table').classList.toggle('no-price', !(Number(settings.price) > 0));
}

/* ───────────── 내보내기 ───────────── */
function tableRows() {
    const list = sortedEntries(), hasPrice = Number(settings.price) > 0;
    const head = [t('thFile'), t('thSp'), t('csvMin'), t('csvMax'), t('thNoSp'), t('thWords'), t('stUtf8'), t('st2b'), t('thMs')];
    if (hasPrice) head.push(t('thAmount'));
    head.push(t('thStatus'));
    const rows = [head];
    for (const e of list) {
        const s = e.stats, r = rangeOf(e);
        const row = [nameOf(e), s ? s.withSpaces : '', r ? r[0] : (s ? s.withSpaces : ''), r ? r[1] : (s ? s.withSpaces : ''),
            s ? s.withoutSpaces : '', s ? s.words : '', s ? s.utf8 : '', s ? s.b2 : '', s ? s.manuscript : ''];
        if (hasPrice) row.push(s ? amountOf(s) : '');
        row.push(t('st_' + statusKeyOf(e)));
        rows.push(row);
    }
    if (list.length >= 2) {
        const T = totalsOf(list);
        const row = [t('total'), T.withSpaces, T.lo, T.hi, T.withoutSpaces, T.words, T.utf8, T.b2, T.manuscript];
        if (hasPrice) row.push(T.amount);
        row.push('');
        rows.push(row);
    }
    return rows;
}

function csvCell(v) {
    let s = String(v);
    if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s; // 수식 주입 방지
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function exportCsv() {
    const csv = '\uFEFF' + tableRows().map(r => r.map(csvCell).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const d = new Date(), pad = n => String(n).padStart(2, '0');
    a.download = `ScriptGauge_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function copyTable() {
    const tsv = tableRows().map(r => r.map(v => String(v).replace(/[\t\r\n]/g, ' ')).join('\t')).join('\n');
    try { await navigator.clipboard.writeText(tsv); toast(t('copied')); }
    catch (_) {
        const ta = document.createElement('textarea'); ta.value = tsv; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        let ok = false; try { ok = document.execCommand('copy'); } catch (__) {}
        ta.remove(); toast(t(ok ? 'copied' : 'copyFail'));
    }
}

/* ───────────── 변경 표시 ───────────── */
const mark = (k, content = '') => `<span class="dm dm-${k}" title="${esc(t('diff_' + k))}">${content}</span>`;
function wsSeg(a, b) {
    const nlA = a.includes('\n'), nlB = b.includes('\n');
    if (nlB) return esc(b);
    if (!nlA) { if (!b) return mark('del'); if (!a) return mark('add', ' '); return ' '; }
    return b ? mark('sp', ' ') : mark('join');
}
function renderDiff(base, out) {
    const parts = []; let i = 0, j = 0;
    const isWs = c => c === ' ' || c === '\n' || c === '\t';
    while (i < base.length || j < out.length) {
        let wa = '', wb = '';
        while (i < base.length && (isWs(base[i]) || base[i] === '\u00AD')) { if (base[i] !== '\u00AD') wa += base[i]; i++; }
        while (j < out.length && isWs(out[j])) wb += out[j++];
        if (wa || wb) parts.push(wsSeg(wa, wb));
        if (i >= base.length && j >= out.length) break;
        if (i < base.length && j < out.length && base[i] === out[j]) {
            const st = i;
            while (i < base.length && j < out.length && !isWs(base[i]) && base[i] !== '\u00AD' && base[i] === out[j]) { i++; j++; }
            parts.push(esc(base.slice(st, i)));
            continue;
        }
        if (i < base.length && base[i] === '-') { parts.push('<del class="d-del">-</del>'); i++; continue; }
        parts.push(`<span class="d-rest-note">${esc(t('diffRest'))}</span><span class="d-rest">${esc(out.slice(j))}</span>`);
        break;
    }
    return parts.join('');
}

/* ───────────── 상세 모달 ───────────── */
const modal = $('detail-modal'), textarea = $('modal-textarea'), btnOcr = $('btn-ocr');

function openModal(id) {
    currentId = id; lastFocus = document.activeElement;
    $('diff-toggle').checked = false;
    $('modal-progress').hidden = true;
    refreshModal();
    modal.hidden = false;
    textarea.focus();
}

function closeModal() {
    const e = cur();
    if (e && e.kind === 'manual' && !e.text.trim()) { store.delete(e.id); order = order.filter(x => x !== e.id); }
    modal.hidden = true; currentId = null; renderTable();
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

function setDiffView(on) {
    const e = cur();
    on = !!(on && e && e.source);
    $('diff-toggle').checked = on;
    textarea.hidden = on; $('diff-view').hidden = !on; $('diff-legend').hidden = !on;
    if (on) $('diff-view').innerHTML = renderDiff(normalizeBase(e.source), e.text);
}

function renderModalStats(e) {
    const a = e.stats || calcStats(''), b = e.rawStats || a, r = rangeOf(e);
    const rows = [['stWs', 'withSpaces'], ['stNoWs', 'withoutSpaces'], ['stWords', 'words'], ['stUtf8', 'utf8'], ['st2b', 'b2'], ['stMs', 'manuscript']];
    if (a.cjk || b.cjk) rows.push(['stCjk', 'cjk']);
    let h = `<table class="stats-table"><thead><tr><th></th><th>${esc(t('colAfter'))}</th><th>${esc(t('colRaw'))}</th></tr></thead><tbody>`;
    for (const [lbl, k] of rows) {
        let v = `<b>${nf(a[k])}</b>`;
        if (k === 'withSpaces' && r) v += `<span class="range">(${esc(t('rangeLbl'))} ${nf(r[0])}–${nf(r[1])})</span>`;
        h += `<tr><th>${esc(t(lbl))}</th><td>${v}</td><td${a[k] !== b[k] ? ' class="changed"' : ''}>${nf(b[k])}</td></tr>`;
    }
    $('modal-stats').innerHTML = h + '</tbody></table>';
}

function renderNotes(e) {
    const ul = $('modal-notes'), notes = notesOf(e);
    ul.replaceChildren(...notes.map(n => { const li = document.createElement('li'); li.textContent = n; return li; }));
    ul.hidden = notes.length === 0;
}

function refreshModal() {
    const e = cur(); if (!e) return;
    $('modal-filename').textContent = nameOf(e);
    document.querySelectorAll('input[name="mode"]').forEach(r => { r.checked = r.value === e.mode; });
    const isPdf = e.ext === 'pdf', mine = ocrRunning && ocrEntryId === e.id;
    btnOcr.hidden = !isPdf;
    btnOcr.textContent = mine ? (cancelFlag ? t('btnStopping') : t('btnStop')) : t('btnOcr');
    btnOcr.disabled = (busy && !mine) || (mine && cancelFlag);
    $('btn-textlayer').hidden = !(isPdf && e.pdfPages && e.sourceKind === 'ocr') || mine;
    $('btn-format').disabled = mine;
    textarea.value = e.text;
    textarea.readOnly = mine;
    $('diff-toggle').disabled = !e.source;
    renderModalStats(e); renderNotes(e);
    setDiffView($('diff-toggle').checked);
}

function applyMode(mode) {
    const e = cur(); if (!e) return false;
    if (e.kind === 'manual') {
        const txt = textarea.value;
        if (!txt.trim()) { e.mode = mode; return true; }
        if (e.edited || !e.source) e.source = txt;
    } else if (e.edited && !confirm(t('confirmDiscard'))) return false;
    e.mode = mode; reformat(e); refreshModal(); renderTable();
    return true;
}

const selectedMode = () => (document.querySelector('input[name="mode"]:checked') || {}).value || 'smart';

async function forceOcr() {
    const e = cur(); if (!e || e.ext !== 'pdf' || !e.file) return;
    if (ocrRunning && ocrEntryId === e.id) return cancelOcr();
    if (busy) return alert(t('alertBusy'));
    if (e.edited && !confirm(t('confirmDiscard'))) return;
    busy = ocrRunning = true; cancelFlag = false; ocrEntryId = e.id;
    const prog = $('modal-progress');
    const setProg = msg => { if (currentId === e.id) { prog.hidden = false; prog.textContent = msg; } };
    refreshModal();
    let worker = null;
    try {
        worker = await createOcrWorker(setProg);
        const r = await ocrPdf(e.file, worker, (p, total) => setProg(`${t('ocrScan')} · ${pageLbl(p, total)}`));
        applyOcrResult(e, r, 'force');
    } catch (err) {
        if (!cancelFlag) alert(t('alertScanFail') + ((err && err.message) || err));
    } finally {
        if (worker) { try { await worker.terminate(); } catch (_) {} }
        busy = ocrRunning = false; cancelFlag = false; ocrEntryId = null; prog.hidden = true;
        refreshModal(); renderTable();
    }
}

function useTextLayer() {
    const e = cur(); if (!e || !e.pdfPages) return;
    if (e.edited && !confirm(t('confirmDiscard'))) return;
    e.sourceKind = 'text'; e.status = 'ok'; e.ocrConf = null; e.mode = 'smart';
    reformat(e); refreshModal(); renderTable();
}

function openDirect() {
    const e = { id: 'm' + (++seq), kind: 'manual', seq: ++manualSeq, filename: '', ext: null, file: null, status: 'manual',
        source: '', sourceKind: 'text', mode: 'smart', text: '', edited: false, fmt: null, stats: null, rawStats: null,
        pdfPages: null, emptyPages: [], hfRemoved: 0, ocrConf: null, errorKey: null, errorMsg: null };
    updateStats(e, true);
    store.set(e.id, e); order.push(e.id);
    openModal(e.id);
}

/* ───────────── 공통 UI ───────────── */
function showStatus(on) { $('status-box').hidden = !on; }
function updateStatus(msg, pct) {
    $('status-text').textContent = msg;
    if (pct != null) $('progress-bar').style.width = Math.min(100, Math.max(0, pct)) + '%';
}
let toastTimer;
function toast(msg) { const el = $('toast'); el.textContent = msg; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 2000); }

function recalcAll() { store.forEach(e => { if (e.stats) updateStats(e, true); }); renderTable(); }

function renderUI() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
    $('btn-lang').textContent = currentLang === 'ko' ? '🌐 ENG' : '🌐 KOR';
    const cb = $('btn-cancel'); if (!cb.disabled) cb.textContent = t('btnCancel');
    renderTable(); refreshModal();
}

function bindSettings() {
    const sb = $('set-bytes'), nl = $('set-nl'), hf = $('set-hf'), pr = $('set-price'), ba = $('set-basis'), ap = $('set-append');
    sb.value = settings.byteMode; nl.value = String(settings.nlWeight); hf.checked = settings.stripHF;
    pr.value = settings.price || ''; ba.value = settings.priceBasis; ap.checked = settings.append;
    sb.addEventListener('change', () => { settings.byteMode = sb.value; saveSettings(); renderTable(); });
    nl.addEventListener('change', () => { settings.nlWeight = Number(nl.value) || 0; saveSettings(); recalcAll(); });
    hf.addEventListener('change', () => {
        settings.stripHF = hf.checked; saveSettings();
        store.forEach(e => { if (e.pdfPages && e.sourceKind === 'text' && !e.edited && e.stats) reformat(e); });
        renderTable();
    });
    pr.addEventListener('input', () => { settings.price = Math.max(0, Number(pr.value) || 0); saveSettings(); renderTable(); });
    ba.addEventListener('change', () => { settings.priceBasis = ba.value; saveSettings(); renderTable(); });
    ap.addEventListener('change', () => { settings.append = ap.checked; saveSettings(); });
}

function bindEvents() {
    const dz = $('drop-zone'), fi = $('file-input');
    window.addEventListener('dragover', ev => ev.preventDefault());
    window.addEventListener('drop', ev => ev.preventDefault());
    dz.addEventListener('click', () => fi.click());
    dz.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fi.click(); } });
    dz.addEventListener('dragover', ev => { ev.preventDefault(); dz.classList.add('dragover'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
    dz.addEventListener('drop', ev => { ev.preventDefault(); dz.classList.remove('dragover'); processFiles(ev.dataTransfer.files); });
    fi.addEventListener('change', () => { processFiles(fi.files); fi.value = ''; });

    $('btn-direct').addEventListener('click', openDirect);
    $('btn-lang').addEventListener('click', () => { currentLang = currentLang === 'ko' ? 'en' : 'ko'; settings.lang = currentLang; saveSettings(); renderUI(); });
    $('btn-cancel').addEventListener('click', cancelOcr);
    $('btn-csv').addEventListener('click', exportCsv);
    $('btn-copy').addEventListener('click', copyTable);
    $('btn-clear').addEventListener('click', () => {
        if (busy) return alert(t('alertBusy'));
        if (!store.size || !confirm(t('confirmClear'))) return;
        store.clear(); order = []; sortState = { key: null, asc: false }; renderTable();
    });

    document.querySelectorAll('th.sortable').forEach(th => th.addEventListener('click', () => {
        const k = th.dataset.key;
        if (sortState.key !== k) sortState = { key: k, asc: false };
        else if (!sortState.asc) sortState.asc = true;
        else sortState = { key: null, asc: false };
        renderTable();
    }));

    $('btn-close').addEventListener('click', closeModal);
    modal.addEventListener('click', ev => { if (ev.target === modal) closeModal(); });
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !modal.hidden) closeModal(); });

    const scheduleStats = debounce(() => { const e = cur(); if (!e) return; updateStats(e, false); renderModalStats(e); renderNotes(e); renderTable(); }, 150);
    textarea.addEventListener('input', () => { const e = cur(); if (!e) return; e.text = textarea.value; e.edited = true; scheduleStats(); });

    $('btn-format').addEventListener('click', () => {
        const e = cur(); if (!e) return;
        if (e.kind === 'manual' && !textarea.value.trim()) return alert(t('alertNoText'));
        applyMode(selectedMode());
    });
    document.querySelectorAll('input[name="mode"]').forEach(r => r.addEventListener('change', () => { if (!applyMode(r.value)) refreshModal(); }));
    btnOcr.addEventListener('click', forceOcr);
    $('btn-textlayer').addEventListener('click', useTextLayer);
    $('diff-toggle').addEventListener('change', ev => setDiffView(ev.target.checked));
}

bindSettings();
bindEvents();
renderUI();