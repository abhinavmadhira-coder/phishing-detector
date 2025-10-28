const blacklist = [
  "phishy-login.com",
  "secure-update.net",
  "verify-now.xyz"
];

function checkURL() {
  const url = document.getElementById("urlInput").value.trim();
  const result = document.getElementById("result");

  if (!url) {
    result.textContent = "Please enter a URL.";
    result.style.color = "gray";
    return;
  }

  const suspiciousPatterns = /(login|verify|update|secure|account|bank)/i;
  const ipPattern = /^(http|https):\/\/\d{1,3}(\.\d{1,3}){3}/;

  const isBlacklisted = blacklist.some(domain => url.includes(domain));
  const hasSuspiciousWords = suspiciousPatterns.test(url);
  const usesIP = ipPattern.test(url);

  if (isBlacklisted || hasSuspiciousWords || usesIP) {
    result.textContent = "⚠️ This URL looks suspicious!";
    result.style.color = "red";
  } else {
    result.textContent = "✅ This URL looks safe (basic check).";
    result.style.color = "green";
  }
}
