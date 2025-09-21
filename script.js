// Contact form handling
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("formStatus").innerText = "✅ Message Sent Successfully!";
  this.reset();
});
