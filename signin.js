const users = [
  { email: "asli@example.com", password: "salom12" },
  { email: "asqar@example.com", password: "parol" },
  { email: "laziz@example.com", password: "lazizjan" }
];

const signinForm = document.getElementById("signinForm");
const signinMsg = document.getElementById("signinMsg");

signinForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("signinEmail").value.trim();
  const password = document.getElementById("signinPassword").value.trim();

if (!email || !password) {
    signinMsg.textContent = "Iltimos, barcha maydonlarni toldiring!";
    signinMsg.className = "message error";
    return;
  }

  const user = users.find(u => u.email === email && u.password === password);

if (user) {
    signinMsg.textContent = "Tabriklaymiz! Muvaffaqiyatli kirdingiz ";
    signinMsg.className = "message success";
  } else {
    signinMsg.textContent = "Xatolik! Email yoki parol notogri.";
    signinMsg.className = "message error";
  }
});
