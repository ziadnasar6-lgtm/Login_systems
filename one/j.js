function switchForm(type) {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const loginBtn = document.getElementById("loginToggle");
  const regBtn = document.getElementById("registerToggle");
  const indicator = document.getElementById("toggleIndicator");

  // Re-trigger animation by removing and re-adding form
  const resetAnimation = (el) => {
    el.style.animation = 'none';
    el.offsetHeight; /* trigger reflow */
    el.style.animation = null; 
  };

  if (type === "register") {
    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
    resetAnimation(registerForm);
    
    regBtn.classList.add("active");
    loginBtn.classList.remove("active");
    indicator.style.transform = "translateX(100%) translateX(12px)";
  } else {
    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    resetAnimation(loginForm);
    
    loginBtn.classList.add("active");
    regBtn.classList.remove("active");
    indicator.style.transform = "translateX(0)";
  }
}

function handleAuth(event, type) {
  event.preventDefault();
  let name = "User";

  if (type === "register") {
    name = document.getElementById("regName").value;
  } else {
    // في الدخول الحقيقي بنجيب الاسم من الداتابيز، هنا هنقصه من الإيميل كمثال
    const email = document.getElementById("loginEmail").value;
    name = email.split("@")[0];
  }

  // تخزين الاسم في المتصفح عشان صفحة Welcome تشوفه
  localStorage.setItem("activeUser", name);

  // الانتقال لصفحة الترحيب
  window.location.href = "welcome.html";
}
