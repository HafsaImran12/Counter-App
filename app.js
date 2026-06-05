let increment = document.querySelector(".increment");
let decrement = document.querySelector(".decrement");
let reset = document.querySelector(".reset");
let count = document.getElementById("count");

let counting = 0;
increment.addEventListener("click", () => {
  counting++;
  count.innerHTML = counting;
});

decrement.addEventListener("click", () => {
  counting--;
  count.innerHTML = counting;
});

reset.addEventListener("click", () => {
    counting = 0
    count.innerHTML = counting;
});
