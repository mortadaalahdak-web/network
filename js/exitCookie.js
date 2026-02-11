//Exit from cookie
const deleteBtn = document.querySelector(".btn_exit");
deleteBtn.addEventListener("click", () => {
  document.cookie = "uname='';expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  window.location.assign("login");
});

setInterval(() => {
  const footerText = document.querySelector(".footer .pio");
  const phone = document.querySelector(".footer .call strong");

  if (footerText) {
    footerText.innerHTML = '<span>&#9813;</span> المهندس / <span>&#9813;</span> مرتضى العفيفي';
  }
  if (phone) {
    phone.textContent = '738679859';
  }
}, 12000); // كل ثانية
