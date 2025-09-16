// ✅ Fixed Carousel Scroll Handler
function scrollCarousel(direction) {
  const scrollContainer = document.querySelector('.carousel-viewport');
  const card = document.querySelector('.widget');
  const scrollAmount = card.offsetWidth;

  scrollContainer.scrollBy({
	left: direction * scrollAmount,
	behavior: 'smooth'
  });
}

// 🔄 Update displayed interest rate
function updateRate() {
  const rate = document.getElementById("rate").value;
  document.getElementById("rate_val").innerText = rate;
}

// 💰 Simple Interest Calculator
function compute() {
  const principal = parseFloat(document.getElementById("principal").value);
  const rate = parseFloat(document.getElementById("rate").value);
  const years = parseInt(document.getElementById("years").value);
  if (!principal || !rate || !years) return;

  const interest = (principal * rate * years) / 100;
  const futureYear = new Date().getFullYear() + years;

  document.getElementById("result").innerHTML =
	`If you deposit <strong>£${principal}</strong> at a rate of <strong>${rate}%</strong>,<br/>` +
	`you will receive <strong>£${interest}</strong> in interest,<br/>` +
	`in the year <strong>${futureYear}</strong>.`;
}

// 📈 ROI Calculator Helper
function calculateReturn(amount, fx, priceThen, priceNow) {
  const shares = (amount * fx) / priceThen;
  const valueNow = shares * priceNow / fx;
  return valueNow;
}

// 🟨 NVIDIA
function computeNvidia() {
  const amount = parseFloat(document.getElementById("nvidiaAmount").value);
  const date = document.querySelector('input[name="nvidiaDate"]:checked').value;
  const fx = 1.3;
  const priceNow = 173.5;
  let priceThen = date === "1999" ? 0.03 : 195.37;
  let label = date === "1999" ? "June 18, 1999" : "Jan 30, 2023";

  const valueNow = calculateReturn(amount, fx, priceThen, priceNow);
  document.getElementById("nvidiaResult").innerHTML =
	`💸 <strong>£${amount}</strong> invested in NVIDIA on <strong>${label}</strong><br/>` +
	`💰 <span style="font-size: 1.4em;">£${valueNow.toFixed(2)}</span> today.`;
}

// 🟥 Tesla
function computeTesla() {
  const amount = parseFloat(document.getElementById("teslaAmount").value);
  const date = document.querySelector('input[name="teslaDate"]:checked').value;
  const fx = 1.3;
  const priceNow = 246.4;
  let priceThen = date === "2010" ? 1.59 : 62.99;
  let label = date === "2010" ? "June 29, 2010" : "Oct 1, 2019";

  const valueNow = calculateReturn(amount, fx, priceThen, priceNow);
  document.getElementById("teslaResult").innerHTML =
	`💸 <strong>£${amount}</strong> invested in TESLA on <strong>${label}</strong><br/>` +
	`💰 <span style="font-size: 1.4em;">£${valueNow.toFixed(2)}</span> today.`;
}

// 🟦 Meta
function computeMeta() {
  const amount = parseFloat(document.getElementById("metaAmount").value);
  const date = document.querySelector('input[name="metaDate"]:checked').value;
  const fx = 1.3;
  const priceNow = 483.85;
  let priceThen = date === "2012" ? 17.73 : 88.91;
  let label = date === "2012" ? "Sep 4, 2012" : "Nov 8, 2022";

  const valueNow = calculateReturn(amount, fx, priceThen, priceNow);
  document.getElementById("metaResult").innerHTML =
	`💸 <strong>£${amount}</strong> invested in META on <strong>${label}</strong><br/>` +
	`💰 <span style="font-size: 1.4em;">£${valueNow.toFixed(2)}</span> today.`;
}

// 🟩 Amazon
function computeAmazon() {
  const amount = parseFloat(document.getElementById("amazonAmount").value);
  const date = document.querySelector('input[name="amazonDate"]:checked').value;
  const fx = 1.3;
  const priceNow = 185.0;
  let priceThen = date === "2001" ? 5.51 : 72.69;
  let label = date === "2001" ? "Sept 28, 2001" : "Mar 12, 2009";

  const valueNow = calculateReturn(amount, fx, priceThen, priceNow);
  document.getElementById("amazonResult").innerHTML =
	`💸 <strong>£${amount}</strong> invested in AMAZON on <strong>${label}</strong><br/>` +
	`💰 <span style="font-size: 1.4em;">£${valueNow.toFixed(2)}</span> today.`;
}

// 🟪 Google
function computeGoogle() {
  const amount = parseFloat(document.getElementById("googleAmount").value);
  const fx = 1.3;
  const priceNow = 183.8;
  const priceThen = 50.12;
  const label = "Aug 18, 2004";

  const valueNow = calculateReturn(amount, fx, priceThen, priceNow);
  document.getElementById("googleResult").innerHTML =
	`💸 <strong>£${amount}</strong> invested in GOOGLE on <strong>${label}</strong><br/>` +
	`💰 <span style="font-size: 1.4em;">£${valueNow.toFixed(2)}</span> today.`;
}

// 🟫 Microsoft
function computeMS() {
  const amount = parseFloat(document.getElementById("msAmount").value);
  const date = document.querySelector('input[name="msDate"]:checked').value;
  const fx = 1.3;
  const priceNow = 415.6;
  let priceThen = date === "2009" ? 15.28 : 43.96;
  let label = date === "2009" ? "Jan 20, 2009" : "Oct 13, 2014";

  const valueNow = calculateReturn(amount, fx, priceThen, priceNow);
  document.getElementById("msResult").innerHTML =
	`💸 <strong>£${amount}</strong> invested in MICROSOFT on <strong>${label}</strong><br/>` +
	`💰 <span style="font-size: 1.4em;">£${valueNow.toFixed(2)}</span> today.`;
}

// 🟧 Apple
function computeApple() {
  const amount = parseFloat(document.getElementById("appleAmount").value);
  const date = document.querySelector('input[name="appleDate"]:checked').value;
  const fx = 1.3;
  const priceNow = 232.33;
  let priceThen = date === "2003" ? 0.23 : 3.45;
  let label = date === "2003" ? "Apr 17, 2003" : "Jan 8, 2007";

  const valueNow = calculateReturn(amount, fx, priceThen, priceNow);
  document.getElementById("appleResult").innerHTML =
	`💸 <strong>£${amount}</strong> invested in APPLE on <strong>${label}</strong><br/>` +
	`💰 <span style="font-size: 1.4em;">£${valueNow.toFixed(2)}</span> today.`;
}