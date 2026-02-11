//Remove errors
const errorsMsg = document.querySelector(".errors");
const backDrop = document.querySelector(".backdrop");
errorsMsg.addEventListener("click", () => {
  errorsMsg.style.display = "none";
  backDrop.style.display = "none";
});
backDrop.addEventListener("click", () => {
  backDrop.style.display = "none";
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

//PreventFefault
