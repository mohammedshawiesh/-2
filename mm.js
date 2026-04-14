
let started = false;

function startCounter() {
  const counters = document.querySelectorAll(".count");

  counters.forEach(counter => {
    const update = () => {
      const target = +counter.getAttribute("data-target");
      const current = +counter.innerText;

      const step = target / 100;

      if (current < target) {
        counter.innerText = Math.ceil(current + step);
        setTimeout(update, 20);
      } else {
        counter.innerText = target;
      }
    };

    update();
  });
}


const statsSection = document.querySelector(".stats");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !started) {
      started = true;
      startCounter();
    }
  });
}, {
 
});

observer.observe(statsSection);
let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

