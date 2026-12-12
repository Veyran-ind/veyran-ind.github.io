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
  }const aiPatterns = ["kindly", "dear valued customer", "greetings of the day", "i hope this email finds you well", "delve into", "tapestry", "testament to"];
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
}
