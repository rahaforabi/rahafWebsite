const steps = document.querySelectorAll(".form-step");
const nextBtns = document.querySelectorAll(".next-btn");
const backBtns = document.querySelectorAll(".back-btn");
let currentStep = 0;

// العنوان الرئيسي
const pageTitle = document.getElementById("page-title");

// العناوين حسب كل صفحة
const stepTitles = [
  "Personal Information",
  "Address Details",
  "Payment Information",
  "Review Order",
  "Payment Result"
];

// تحديث العنوان عند تغيير الصفحة
function updateTitle() {
  if (pageTitle) {
    pageTitle.innerText = stepTitles[currentStep];
    // إذا كانت الصفحة الأخيرة (result) نخفي اللوغو والعنوان إذا بدك
    const logo = document.querySelector(".logo");
    if (currentStep === 4) {
      pageTitle.style.display = "none";
      if (logo) logo.style.display = "none";
    } else {
      pageTitle.style.display = "block";
      if (logo) logo.style.display = "block";
    }
  }
}

// Move to next or previous step
nextBtns.forEach(btn => btn.addEventListener("click", nextStep));
backBtns.forEach(btn => btn.addEventListener("click", prevStep));

function nextStep() {
  if (!validateStep(currentStep)) return;
  steps[currentStep].classList.remove("active");
  steps[++currentStep].classList.add("active");
  if (currentStep === 3) fillReview();
  updateTitle();
}

function prevStep() {
  steps[currentStep].classList.remove("active");
  steps[--currentStep].classList.add("active");
  updateTitle();
}

// Mask card number after entry
const cardInput = document.getElementById("cardNumber");
cardInput.addEventListener("input", e => {
  let value = e.target.value.replace(/\D/g, "");
  value = value.match(/.{1,4}/g)?.join(" ") || "";
  e.target.value = value;
});

// Validate inputs
function validateStep(step) {
  const stepEl = steps[step];
  const inputs = stepEl.querySelectorAll("input[required]");
  let valid = true;

  inputs.forEach(input => {
    input.classList.remove("invalid");
    if (!input.value.trim()) {
      showError(input, "This field is required");
      valid = false;
    } else if (input.type === "email" && !validateEmail(input.value)) {
      showError(input, "Enter a valid email");
      valid = false;
    } else if (input.id === "cardNumber" && !luhnCheck(input.value)) {
      showError(input, "Invalid card number");
      valid = false;
    } else {
      clearError(input);
    }
  });
  return valid;
}

function showError(input, msg) {
  clearError(input);
  const err = document.createElement("div");
  err.className = "error";
  err.innerText = msg;
  input.insertAdjacentElement("afterend", err);
}

function clearError(input) {
  const next = input.nextElementSibling;
  if (next && next.classList.contains("error")) next.remove();
}

function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

// Luhn algorithm
function luhnCheck(num) {
  const digits = num.replace(/\D/g, "");
  let sum = 0, shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = parseInt(digits.charAt(i));
    if (shouldDouble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

// Fill review page
function fillReview() {
  const review = document.getElementById("review");
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const address = document.getElementById("address").value;
  const card = document.getElementById("cardNumber").value;
  const masked = "•••• •••• •••• " + card.slice(-4);

  review.innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Address:</strong> ${address}</p>
    <p><strong>Card:</strong> ${masked}</p>
  `;
}

// Handle form submission
document.getElementById("paymentForm").addEventListener("submit", e => {
  e.preventDefault();
  steps[currentStep].classList.remove("active");
  steps[4].classList.add("active");
  currentStep = 4;
  updateTitle();

  const title = document.getElementById("result-title");
  const msg = document.getElementById("result-message");

  // Simulate loading
  title.innerText = "Processing...";
  msg.innerText = "Please wait...";
  setTimeout(() => {
    const success = Math.random() > 0.2; // 80% chance success
    if (success) {
      title.innerText = "Payment Successful!";
      msg.innerText = "Thank you for your purchase.";
    } else {
      title.innerText = "Payment Failed";
      msg.innerText = "There was an issue processing your payment.";
    }
  }, 1500);
});

// تحديث العنوان أول ما تفتح الصفحة
updateTitle();