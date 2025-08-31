document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for your message, V.Pavithra will get back to you soon!");
  this.reset();
});