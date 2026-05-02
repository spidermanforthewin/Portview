const coinCounter = document.querySelector("#coinCount");
const coinTargets = document.querySelectorAll("[data-coin]");
const starMode = document.querySelector("#starMode");
const secretBlock = document.querySelector("#secretBlock");
const bonusFact = document.querySelector("#bonusFact");

let coins = 0;

const padCoins = (value) => String(value).padStart(3, "0");

const addCoin = (target) => {
  coins += 1;
  coinCounter.textContent = padCoins(coins);

  const rect = target.getBoundingClientRect();
  const pop = document.createElement("span");
  pop.className = "collect-pop";
  pop.style.left = `${rect.left + rect.width - 42}px`;
  pop.style.top = `${rect.top + 18}px`;
  document.body.appendChild(pop);

  window.setTimeout(() => pop.remove(), 700);
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

coinTargets.forEach((target) => {
  target.addEventListener("click", () => addCoin(target));
  target.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      addCoin(target);
    }
  });
  target.tabIndex = 0;
});

starMode.addEventListener("click", () => {
  document.body.classList.toggle("star-power");
  addCoin(starMode);
});

secretBlock.addEventListener("click", () => {
  secretBlock.classList.remove("bump");
  void secretBlock.offsetWidth;
  secretBlock.classList.add("bump");
  bonusFact.classList.toggle("visible");
  addCoin(secretBlock);
});
