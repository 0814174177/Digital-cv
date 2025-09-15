let button = document.querySelector(".btn--2");
let input = document.querySelector(".btn--1");
let info_btn = document.querySelector(".info-btn");
let ss = document.querySelectorAll(".ss");
function isGmail(email) {
  const regexGmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  return regexGmail.test(email);
}
button.addEventListener("click", () => {
  if (isGmail(input.value) === false) alert("Doesn't Email");
  else {
    if (isGmail(input.value) === true) {
      // Hiện thông tin
      ss.forEach((el) => {
        el.classList.remove("hidden");
      });
      info_btn.classList.add("hidden");
    }
  }
});
