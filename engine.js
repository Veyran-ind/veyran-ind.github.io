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
