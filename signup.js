const users = [
  { email: "asli@example.com", password: "salom12" },
  { email: "asqar@example.com", password: "parol" },
  { email: "laziz@example.com", password: "lazizjan" }
];
const signupForm = document.getElementById("signupForm");
const signupMsg = document.getElementById("signupMsg");

signupForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!email || !password) {
    signupMsg.textContent = "Iltimos, barcha maydonlarni to‘ldiring!";
    signupMsg.className = "message error";
    return;
  }

  const exists = users.some(u => u.email === email);
  if (exists) {
    signupMsg.textContent = "Bunday email allaqachon mavjud!";
    signupMsg.className = "message error";
    return;
  }

  users.push({ email, password });
  signupMsg.textContent = "Muvaffaqiyatli royxatdan otdingiz!  Endi login qiling.";
  signupMsg.className = "message success";

  signupForm.reset();
});
