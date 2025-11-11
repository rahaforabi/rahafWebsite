# Design & Technical Decisions

## 🧩 Overview
The goal was to build a clean, functional, and accessible payment form using only *HTML, **CSS, and **JavaScript*, without any external frameworks or libraries.

---

## 🧱 Structure
- *Single-page multi-step form*: All steps are in one HTML file, shown/hidden using CSS and JavaScript (.active class).
- *Sections (steps)*: Personal Info → Address → Payment → Review → Result.

---

## 🎨 Styling
- Pure CSS (no frameworks) with a mobile-first layout.
- Rounded cards, soft shadows, and clear input spacing for readability.
- Responsive up to 400–500px minimum screen width.

---

## ⚙️ Validation
- *Required fields*: Checked with JavaScript before advancing to next step.
- *Email validation*: Regex pattern \S+@\S+\.\S+.
- *Card number validation: Implemented with the **Luhn algorithm* to verify the number is structurally valid.
- *Masking*: Displays only the last four digits on the review screen (e.g. •••• •••• •••• 4242).

---

## 🔒 Security & Privacy
- Card data is not stored or sent anywhere.
- Masked numbers are displayed to protect sensitive information.
- Project simulates payment only — no real processing.

---

## 🧭 Accessibility
- Every input has a <label> for screen readers.
- Clear inline error messages appear next to invalid fields.
- Keyboard navigation supported with Tab keys.
- Color contrast and text size tested for readability.

---

## 🌀 Loading & Result State
- “Processing...” message displayed with a delay (1.5 seconds) to simulate real payment.
- Random success or failure displayed for realism.

---

## 🧪 Testing
- Luhn check verified with known valid and invalid numbers.
- Required field and email validation tested manually.
- Browser-tested in Chrome, Edge, and Firefox.

---

## ⚖️ Trade-offs
- Chose vanilla JS over React or frameworks to keep it lightweight and dependency-free.
- Simple CSS instead of utility frameworks (Tailwind/Bootstrap) for clarity.
- No real API integration — simulates result locally for demonstration purposes.

---

## ✅ Outcome
The final product meets all assignment requirements:
- Validation ✅  
- Masking ✅  
- Error messages ✅  
- Loading state ✅  
- Success/failure flow ✅  
- Responsive design ✅  
- Clean and readable code ✅