function toggleTheme(){
document.body.classList.toggle("dark");
document.body.classList.toggle("light");
}

function animateMeter(risk){
let meter = document.getElementById("riskMeter");
let degree = risk * 3.6;
meter.style.background = `conic-gradient(#00eaff ${degree}deg, #222 ${degree}deg)`;
meter.innerHTML = risk + "%";
}

async function checkWebsite(){

let url = document.getElementById("urlInput").value.trim();
let resultBox = document.getElementById("result");
let progressBar = document.getElementById("progressBar");

if(url === ""){
resultBox.innerHTML = "Please enter a URL";
return;
}

let risk = 0;
let reasons = [];

/* BASIC RULE CHECKS */

if(!url.startsWith("https://")){
risk += 30;
reasons.push("No HTTPS encryption");
}

if(url.includes("@")){
risk += 30;
reasons.push("@ symbol detected");
}

if(url.length > 75){
risk += 10;
reasons.push("Long URL detected");
}

/* SUSPICIOUS DOMAIN EXTENSIONS */

let suspiciousExtensions = [".xyz",".top",".tk",".ml",".gq",".cf"];

for(let ext of suspiciousExtensions){
if(url.includes(ext)){
risk += 25;
reasons.push("Suspicious domain extension detected");
}
}

/* IP ADDRESS CHECK */

let ipPattern = /https?:\/\/\d+\.\d+\.\d+\.\d+/;

if(ipPattern.test(url)){
risk += 30;
reasons.push("IP address used instead of domain");
}

/* LIMIT RISK */

if(risk > 100) risk = 100;

/* UPDATE UI */

animateMeter(risk);
progressBar.style.width = risk + "%";

let status = "SAFE";
let color = "safe";

if(risk >= 60){
status = "DANGEROUS";
color = "danger";
}
else if(risk >= 30){
status = "SUSPICIOUS";
color = "warning";
}

let output = "<h3 class='"+color+"'>" + status + "</h3>";
output += "Risk Score: " + risk + "%<br><br>";

if(reasons.length > 0){
output += "<b>Reasons:</b><br>";
for(let r of reasons){
output += "• " + r + "<br>";
}
}else{
output += "No major threats detected.";
}

resultBox.innerHTML = output;
}

