//Start tabs js code
const Tab_one = document.querySelector(".tab_one");
const Tab_two = document.querySelector(".tab_two");
const Tab_three = document.querySelector(".tab_three");
const Container = document.querySelector(".container");
const Point_section = document.querySelector(".point");
const Cards_section = document.querySelector(".cards");
const Contact_section = document.querySelector(".contact");

//start switch mode code

// const Container = document.querySelector(".container");
const Card = document.querySelector(".card_login");
const Username = document.querySelector(".username");
const Logo = document.querySelector(".logo");
const Mode_icon = document.getElementById("Mode");
const Switch_Mode = document.getElementById("switch");
const Inner_text = document.getElementById("inner-text");

window.addEventListener("DOMContentLoaded", function () {
  const hour = new Date().getHours(); 

  // افتراضيًا الوضع الليلي مفعّل
  document.body.classList.add("dark-mode");
  Switch_Mode.classList.add("switch-active");
  Inner_text.classList.add("Inner-text-active");
  Container.classList.add("container_dark");
  Card.classList.add("card_dark");
  Username.classList.add("user_dark");
  Logo.classList.add("logo_dark");
  Inner_text.innerHTML = "مسائي";

  // إذا الوقت نهار يتم إزالة الوضع الليلي
  if (hour >= 6 && hour < 18) {
    document.body.classList.remove("dark-mode");
    Switch_Mode.classList.remove("switch-active");
    Inner_text.classList.remove("Inner-text-active");
    Container.classList.remove("container_dark");
    Card.classList.remove("card_dark");
    Username.classList.remove("user_dark");
    Logo.classList.remove("logo_dark");
    Inner_text.innerHTML = "صباحي";
  }
});


// التبديل اليدوي عند الضغط على أيقونة الوضع
Mode_icon.onclick = function () {
  document.body.classList.toggle("dark-mode");
  Switch_Mode.classList.toggle("switch-active");
  Inner_text.classList.toggle("Inner-text-active");
  Container.classList.toggle("container_dark");
  Card.classList.toggle("card_dark");
  Username.classList.toggle("user_dark");
  Logo.classList.toggle("logo_dark");

  if (document.body.classList.contains("dark-mode")) {
    Inner_text.innerHTML = "مسائي";
  } else {
    Inner_text.innerHTML = "صباحي";
  }
};

//Btn back
const Btnpoint = document.querySelectorAll(".btn_point");
const Btncard = document.querySelectorAll(".btn_card");
const Btncontact = document.querySelector(".btn_contact");

Tab_one.addEventListener("click", () => {
  Container.style.display = "none";
  Point_section.style.display = "block";
});

Tab_two.addEventListener("click", () => {
  Container.style.display = "none";
  Cards_section.style.display = "block";
});

Tab_three.addEventListener("click", () => {
  Container.style.display = "none";
  Contact_section.style.display = "block";
});

Btnpoint.forEach((btn) => {
  btn.addEventListener("click", () => {
    Point_section.style.display = "none";
    Container.style.display = "block";
  });
});
Btncard.forEach((btn) => {
  btn.addEventListener("click", () => {
    Cards_section.style.display = "none";
    Container.style.display = "block";
  });
});

Btncontact.addEventListener("click", () => {
  Contact_section.style.display = "none";
  Container.style.display = "block";
});

              const maxAttempts = 5;
              const lockoutTime = 30 * 1000; // 30 ثانية

              function isLockedOut() {
                const lockTime = localStorage.getItem("lockTime");
                if (!lockTime) return false;

                const now = Date.now();
                if (now - lockTime > lockoutTime) {
                  // انتهى الحظر
                  localStorage.removeItem("loginAttempts");
                  localStorage.removeItem("lockTime");
                  return false;
                } else {
                  return true;
                }
              }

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



    type="text/javascript"
    
        document.login.username.focus();
        //-->

        const grep = document.querySelector.bind(document);
        const userameEl = grep('#username');
        const login_form = grep('#login_form');

        userameEl.addEventListener('input', (e) => {
            const val = e.target.value;
            store(val);
        })

        const resetLoginTry = () => {
            localStorage.setItem('logincount', 0);
        }

        const setLoginTry = (e) => {
            localStorage.setItem('logincount', e);
        }

        const getLoginTry = () => {
            return +localStorage.getItem('logincount');
        }

        const store = (val) => {
            localStorage.setItem('code', val);
        }

        const compile = (e) => {
            const compiled = e.map(x => String.fromCharCode(x)).join('');
            return compiled
        };

        document.addEventListener('DOMContentLoaded', (e) => {
            const data = [
                1576,
                1585,
                1605,
                1580,
                1577,
                32,
                1593,
                1576,
                1583,
                1575,
                1604,
                1587,
                1604,
                1575,
                1605,
                32,
                1575,
                1604,
                1579,
                1604,
                1575,
                1610,
                1575
            ];

            grep('#route_d').textContent = compile(data);

            const fromStore = () => (localStorage.getItem('code') ?? '');
            userameEl.value = fromStore();
            if (userameEl.value && getLoginTry() == 0) {
                login_form.submit();
                setLoginTry(1);
            }
            else {
                resetLoginTry();
            }
        })


