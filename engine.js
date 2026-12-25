function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-section').forEach(el => el.classList.add('hidden'));
  document.getElementById(tabId).classList.remove('hidden');
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function runScamShield() {
  const text = document.getElementById('scamInput').value.trim();
  if (!text) { alert("Please paste a message, email, or URL to analyze."); return; }

  const lower = text.toLowerCase();
  let riskScore = 0;
  const findings = [];

  const urgentWords = ["urgent", "immediately", "suspended", "verify now", "24 hours", "act now", "final warning", "account locked"];
  if (urgentWords.some(w => lower.includes(w))) {
    riskScore += 30;
    findings.push("URGENCY TRIGGER — High-pressure language detected. Automated phishing scripts use artificial deadlines to force hasty decisions.");
  }

  const financialWords = ["wire transfer", "gift card", "crypto", "seed phrase", "ssn", "social security", "bank login", "routing number", "upfront fee", "processing fee"];
  if (financialWords.some(w => lower.includes(w))) {
    riskScore += 40;
    findings.push("FINANCIAL / CREDENTIAL EXPOSURE — Requests for sensitive credentials, seed phrases, or upfront fees detected.");
  }

  const aiPatterns = ["kindly", "dear valued customer", "greetings of the day", "i hope this email finds you well", "delve into", "tapestry", "testament to"];
  if (aiPatterns.some(w => lower.includes(w))) {
    riskScore += 15;
    findings.push("SYNTHETIC CADENCE — Text exhibits high-probability automated or templated phrasing markers.");
  }

  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const urls = text.match(urlRegex) || [];
  urls.forEach(u => {
    if (u.includes("bit.ly") || u.includes("tinyurl") || u.includes("@") || (u.match(/\./g) || []).length > 3) {
      riskScore += 30;
      findings.push(`OBFUSCATED ENDPOINT (${u}) — Link uses redirection shorteners or multi-subdomain masking.`);
    }
  });

  if (findings.length === 0) {
    findings.push("NOMINAL — No standard phishing triggers, synthetic urgency traps, or obfuscated links detected. Always verify sender identity independently.");
  }

  riskScore = Math.min(riskScore, 99);
  const banner = document.getElementById('scamBanner');
  banner.className = "score-banner " + (riskScore >= 50 ? "score-danger" : riskScore >= 20 ? "score-warn" : "score-safe");
  banner.innerHTML = `<span>THREAT & SYNTHETIC INDEX</span><span>${riskScore} / 100 — ${riskScore >= 50 ? "CRITICAL RISK" : riskScore >= 20 ? "ELEVATED CAUTION" : "LOW RISK"}</span>`;

  document.getElementById('scamFindings').innerHTML = findings.map(f => `<div class="flag-item">${f}</div>`).join('');
  document.getElementById('scamResult').classList.add('show');
}function runTrapDetector() {
  const text = document.getElementById('contractInput').value.trim();
  if (!text) { alert("Please paste contract terms, NDA, or Terms of Service text."); return; }

  const lower = text.toLowerCase();
  const traps = [];

  if (lower.includes("auto-renew") || lower.includes("automatically renew") || lower.includes("recurring charge")) {
    traps.push("AUTO-RENEWAL CLAUSE — Agreement triggers recurring billing automatically unless canceled prior to a strict window.");
  }
  if (lower.includes("non-refundable") || lower.includes("no refunds")) {
    traps.push("NON-REFUNDABLE TERMS — Forfeits right to reimbursement once payment is executed.");
  }
  if (lower.includes("arbitration") || lower.includes("waive your right to a jury") || lower.includes("class action waiver")) {
    traps.push("JURISDICTION WAIVER — Mandates private arbitration and waives right to public court litigation.");
  }
  if (lower.includes("perpetual") || lower.includes("irrevocable") || lower.includes("royalty-free license")) {
    traps.push("IP OWNERSHIP TRANSFER — Grants perpetual, irrevocable rights over your submitted work or data.");
  }
  if (lower.includes("sell your data") || lower.includes("third-party partners") || lower.includes("share personal information")) {
    traps.push("DATA MONETIZATION — Authorizes distribution or sale of personal data to external entities.");
  }
  if (lower.includes("sole discretion") || lower.includes("without prior notice") || lower.includes("terminate at any time")) {
    traps.push("UNILATERAL CONTROL — Counterparty reserves the right to alter terms or terminate access without prior notice.");
  }

  if (traps.length === 0) {
    traps.push("CLEAR — No standard billing traps, IP grabs, or unilateral termination clauses detected in this excerpt.");
  }

  document.getElementById('trapFindings').innerHTML = traps.map(t => `<div class="flag-item">${t}</div>`).join('');
  document.getElementById('trapResult').classList.add('show');
}async function generateProofSeal() {
  const author = document.getElementById('proofAuthor').value.trim() || "Verified Signer";
  const title = document.getElementById('proofTitle').value.trim();
  const content = document.getElementById('proofContent').value.trim();

  if (!title || !content) { alert("Please enter a document title and the exact text to seal."); return; }

  const timestamp = new Date().toISOString();
  const payload = `${author}|${title}|${content}|${timestamp}`;
  const msgBuffer = new TextEncoder().encode(payload);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const sha256 = hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();

  const certificate = `====================================================
VEYRAN CRYPTOGRAPHIC PROOF OF AUTHENTICITY [SHA-256]
====================================================
SIGNER / ENTITY : ${author}
DOCUMENT / DEAL : ${title}
UTC TIMESTAMP   : ${timestamp}
SHA-256 DIGEST  : ${sha256}
----------------------------------------------------
ATTESTATION:
This cryptographic digest proves that the exact record
above existed in its unaltered state at the recorded UTC
timestamp under the identity of ${author}.
Altering a single character invalidates this signature.

Issued by VEYRAN (Veyran Industries)
https://github.io
====================================================`;

  document.getElementById('proofOutput').textContent = certificate;
  document.getElementById('proofResult').classList.add('show');
}

function copyProof() {
  navigator.clipboard.writeText(document.getElementById('proofOutput').textContent).then(() => {
    alert("Cryptographic Proof Certificate copied.");
  });
}
function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

const SCAM_RULES = [
  { weight: 20, title: 'URGENCY / PRESSURE', why: 'Scammers create deadlines so you act before you think.',
    words: ['urgent','immediately','act now','final warning','within 24 hours','last chance','account will be closed','account locked','suspended','expires today','verify now'] },
  { weight: 35, title: 'ASKS FOR SENSITIVE DATA', why: 'Real companies never ask for passwords, codes or seed phrases by message.',
    words: ['password','otp','verification code','one-time code','seed phrase','recovery phrase','private key','pin number','cvv','card number','bank login','social security','ssn','routing number'] },
  { weight: 35, title: 'UNUSUAL PAYMENT OR UPFRONT FEE', why: 'Gift cards, crypto and wire transfers are almost impossible to reverse. Upfront fees are a classic advance-fee scam.',
    words: ['gift card','wire transfer','western union','moneygram','bitcoin','usdt','crypto','upfront fee','processing fee','registration fee','pay a fee','send money','cash app'] },
  { weight: 30, title: 'PRIZE / LOTTERY / INHERITANCE', why: 'You cannot win a contest you never entered.',
    words: ['you have won','you won','lottery','claim your prize','congratulations','inheritance','unclaimed funds','beneficiary','free gift','selected winner'] },
  { weight: 25, title: 'TOO-GOOD-TO-BE-TRUE JOB OFFER', why: 'Fake jobs promise high pay for little work, then ask for fees or bank details.',
    words: ['work from home','no experience needed','easy money','guaranteed income','be your own boss','part-time job offer','earn $','per day'] },
  { weight: 20, title: 'SECRECY', why: 'Scammers ask you to stay quiet so nobody can warn you.',
    words: ["do not tell anyone","don't tell anyone",'keep this confidential','keep it secret','do not share this with'] },
  { weight: 15, title: 'MOVES YOU TO ANOTHER APP', why: 'Chats are moved to WhatsApp or Telegram where there is less protection.',
    words: ['whatsapp me','contact me on whatsapp','move to whatsapp','telegram','chat on signal','text me on'] },
  { weight: 30, title: 'OVERPAYMENT / FAKE CHEQUE', why: 'They "overpay" and ask you to send the difference back. The cheque later bounces and you lose the money.',
    words: ['overpaid','overpayment','send back the difference','refund the difference','cheque','certified check'] },
  { weight: 15, title: 'GENERIC GREETING', why: 'Mass-sent scams rarely use your real name.',
    words: ['dear customer','dear valued customer','dear user','dear sir/madam','dear account holder','greetings of the day','dear beneficiary'] }
];const SHORTENERS = ['bit.ly','tinyurl.com','t.co','goo.gl','is.gd','cutt.ly','rb.gy','shorturl.at','ow.ly','buff.ly','tiny.cc'];
const RISKY_TLDS = ['.zip','.mov','.xyz','.top','.click','.work','.support','.rest','.gq','.tk','.ml','.cf','.ga','.icu','.cyou','.monster'];
const BRANDS = ['paypal','apple','microsoft','google','amazon','netflix','facebook','instagram','whatsapp','binance','coinbase','metamask','dhl','fedex','visa','mastercard','telegram','tiktok'];

function analyzeUrl(raw) {
  const out = [];
  let u;
  try { u = new URL(raw.replace(/[),.;]+$/, '')); } catch (e) { return out; }
  const host = u.hostname.toLowerCase();
  const labels = host.split('.');
  const add = (pts, title, why) => out.push({ pts: pts, title: title, why: why, ref: 'Link: ' + host });

  if (u.protocol === 'http:') add(10, 'NOT ENCRYPTED (HTTP)', 'This link does not use HTTPS, so what you type could be intercepted.');
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) add(30, 'IP ADDRESS INSTEAD OF A NAME', 'Real services use a domain name, not a raw IP address.');
  if (SHORTENERS.indexOf(host) !== -1) add(20, 'SHORTENED LINK', 'You cannot see where it really goes. Expand it with a link checker before opening.');
  if (host.indexOf('xn--') !== -1) add(30, 'LOOK-ALIKE LETTERS (PUNYCODE)', 'The domain may use foreign letters that look like English ones.');
  if (u.username || raw.indexOf('@') !== -1) add(30, '"@" TRICK IN LINK', 'The browser ignores everything before the @. The real site is after it.');
  if (labels.length > 4) add(15, 'TOO MANY SUBDOMAINS', 'Long chains like login.bank.secure.example.com hide the real domain.');
  if ((host.match(/-/g) || []).length >= 2) add(10, 'MANY HYPHENS', 'Fake domains often chain words together with hyphens.');
  if (RISKY_TLDS.some(t => host.endsWith(t))) add(15, 'RISKY DOMAIN ENDING', 'This ending is often used for throwaway scam sites.');

  const second = labels[labels.length - 2] || '';
  const third = labels[labels.length - 3] || '';
  const brand = BRANDS.find(b => host.indexOf(b) !== -1);
  if (brand && second !== brand && !(second.length <= 3 && third === brand)) {
    add(30, 'BRAND NAME ON A DIFFERENT DOMAIN', 'The link mentions "' + brand + '" but does not belong to it.');
  }
  const fixed = host.replace(/0/g, 'o').replace(/1/g, 'l').replace(/3/g, 'e').replace(/5/g, 's');
  const fake = BRANDS.find(b => fixed.indexOf(b) !== -1 && host.indexOf(b) === -1);
  if (fake) add(35, 'LOOK-ALIKE SPELLING', 'The domain imitates "' + fake + '" using numbers instead of letters.');
  return out;
}function runScamShield() {
  const text = document.getElementById('scamInput').value.trim().slice(0, 20000);
  if (!text) { alert("Please paste a message, email, or URL to analyze."); return; }

  const lower = text.toLowerCase();
  const findings = [];
  let score = 0;

  SCAM_RULES.forEach(r => {
    const hits = r.words.filter(w => lower.indexOf(w) !== -1);
    if (hits.length) {
      const pts = Math.min(r.weight + (hits.length - 1) * 5, r.weight + 10);
      score += pts;
      findings.push({ pts: pts, title: r.title, why: r.why, ref: 'Matched: ' + hits.slice(0, 4).join(', ') });
    }
  });

  let urls = text.match(/https?:\/\/[^\s<>"]+/gi) || [];
  if (!urls.length && !/\s/.test(text) && text.indexOf('.') !== -1) urls = ['https://' + text];
  urls.slice(0, 5).forEach(u => analyzeUrl(u).forEach(f => { score += f.pts; findings.push(f); }));

  score = Math.min(score, 99);
  const level = score >= 50 ? 'danger' : score >= 20 ? 'warn' : 'safe';
  const label = score >= 50 ? 'HIGH RISK — LIKELY A SCAM' : score >= 20 ? 'SUSPICIOUS — VERIFY BEFORE ACTING' : 'NO COMMON SCAM SIGNS FOUND';

  const banner = document.getElementById('scamBanner');
  banner.className = 'score-banner score-' + level;
  banner.innerHTML = '<span>THREAT INDEX</span><span>' + score + ' / 100 — ' + label + '</span>';

  findings.sort((a, b) => b.pts - a.pts);
  let html = findings.map(f =>
    '<div class="flag-item"><strong>' + escapeHTML(f.title) + '</strong><br>' +
    escapeHTML(f.why) + '<br><small>' + escapeHTML(f.ref) + '</small></div>'
  ).join('');

  if (level === 'safe') {
    html += '<div class="flag-item"><strong>NOTHING OBVIOUS FOUND</strong><br>Always confirm the sender through the official website or app, not through this message.</div>';
  } else {
    html += '<div class="flag-item"><strong>WHAT TO DO NOW</strong><br>Do not click links, reply, or send money. Contact the company through its official website or app. If you already shared a password, change it now and turn on 2-step verification.</div>';
  }
  html += '<div class="flag-item"><small>This tool checks common warning signs on your own device. It cannot guarantee that a message is safe or fake.</small></div>';

  document.getElementById('scamFindings').innerHTML = html;
  document.getElementById('scamResult').classList.add('show');
}async function generateProofSeal() {
  const author = document.getElementById('proofAuthor').value.trim() || "Verified Signer";
  const title = document.getElementById('proofTitle').value.trim();
  const content = document.getElementById('proofContent').value.trim();

  if (!title || !content) { alert("Please enter a document title and the exact text to seal."); return; }

  const timestamp = new Date().toISOString();
  const payload = `${author}|${title}|${content}|${timestamp}`;
  const msgBuffer = new TextEncoder().encode(payload);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const sha256 = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();

  const certificate = `====================================================
VEYRAN INTEGRITY SEAL [SHA-256]
====================================================
SIGNER / ENTITY : ${author}
DOCUMENT / DEAL : ${title}
TEXT LENGTH     : ${content.length} characters
TIMESTAMP (UTC) : ${timestamp}
SHA-256 DIGEST  : ${sha256}
----------------------------------------------------
HOW TO USE THIS SEAL:
This fingerprint is unique to the exact text, signer,
title and time above. If even one character changes,
the fingerprint will no longer match.
KEEP the original text. Without it, the seal cannot be
checked again.

LIMITS:
The time comes from the signer's own device clock and
is not independently verified. This seal is an integrity
check, not a legal signature or notarization.

Issued by VEYRAN (Veyran Industries)
https://veyran-ind.github.io
====================================================`;

  document.getElementById('proofOutput').textContent = certificate;
  document.getElementById('proofResult').classList.add('show');
}
function showSealResult(level, head, lines) {
  const banner = document.getElementById('verifyBanner');
  banner.className = 'score-banner score-' + level;
  banner.innerHTML = '<span>SEAL CHECK</span><span>' + head + '</span>';
  document.getElementById('verifyFindings').innerHTML =
    lines.map(l => '<div class="flag-item">' + escapeHTML(l) + '</div>').join('');
  document.getElementById('verifyResult').classList.add('show');
}
async function verifySeal() {
  const cert = document.getElementById('verifyCert').value;
  const text = document.getElementById('verifyText').value.trim();
  if (!cert.trim() || !text) { alert("Please paste both the certificate and the original text."); return; }

  const pick = re => { const m = cert.match(re); return m ? m[1].trim() : ''; };
  const author = pick(/SIGNER \/ ENTITY\s*:\s*(.+)/);
  const title = pick(/DOCUMENT \/ DEAL\s*:\s*(.+)/);
  const timestamp = pick(/TIMESTAMP(?: \(UTC\))?\s*:\s*(\S+)/);
  const digest = pick(/SHA-256 DIGEST\s*:\s*([0-9A-Fa-f]{64})/).toUpperCase();

  if (!author || !title || !timestamp || !digest) {
    showSealResult('warn', 'CERTIFICATE NOT READABLE', ['Paste the complete certificate, including the SIGNER, DOCUMENT, TIMESTAMP and SHA-256 DIGEST lines.']);
    return;
  }

  const payload = author + '|' + title + '|' + text + '|' + timestamp;
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(payload));
  const computed = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();

  if (computed === digest) {
    showSealResult('safe', 'MATCH — TEXT IS UNCHANGED', [
      'This text produces exactly the same fingerprint as the certificate.',
      'Signer: ' + author,
      'Document: ' + title,
      'Time recorded: ' + timestamp + " (from the signer's device clock, not independently verified)."
    ]);
  } else {
    showSealResult('danger', 'NO MATCH — SOMETHING CHANGED', [
      'The text, signer, title or time is different from the original, or the certificate was edited.',
      'Check for extra spaces, missing lines or changed words.',
      'Certificate: ' + digest,
      'Computed: ' + computed
    ]);
  }
}
function veyranDetectContractExtras(text) {
  const value = String(text || "").toLowerCase();
  const findings = [];

  if (/\b(intellectual property|ip rights|transfer.*rights|assign.*rights)\b/i.test(value)) {
    findings.push("IP_RIGHTS_TRANSFER");
  }

  if (/\b(indemnify|hold harmless|unlimited liability|not liable)\b/i.test(value)) {
    findings.push("LIABILITY_CLAUSE");
  }

  return findings;
}
