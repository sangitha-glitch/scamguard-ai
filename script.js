function checkScam() {

let message = document.getElementById("message").value.toLowerCase();

let score = 0;

if (message.includes("urgent")) score += 30;
if (message.includes("winner")) score += 25;
if (message.includes("free money")) score += 30;
if (message.includes("click")) score += 20;
if (message.includes("limited time")) score += 20;
if (message.includes("bank")) score += 15;

let resultText = "";

if (score >= 50) {
    resultText = "🚨 HIGH SCAM RISK (" + score + "%) - Do NOT trust this message.";
} else if (score >= 20) {
    resultText = "⚠ MEDIUM RISK (" + score + "%) - Be careful.";
} else {
    resultText = "✅ LOW RISK (" + score + "%) - Likely safe.";
}

document.getElementById("result").innerText = resultText;

}