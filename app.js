const form = document.getElementById("loginForm");
const message = document.getElementById("message");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = document.getElementById("username").value.trim();
    if (!username) {
      message.textContent = "Vui lòng nhập tên đăng nhập.";
      return;
    }
    message.textContent = `Xin chào ${username}, đăng nhập thành công (demo)!`;
  });
}
