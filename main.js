const CountSpan = document.getElementById("count");
const plusBtn = document.getElementById("plusBtn");
const minusBtn = document.getElementById("#minusbtn");
let count = 0

plusBtn.addEventListener("click", () => {
    count += 1;
    CountSpan.textCount = count;
});
minusBtn.addEventListener("click", () => {
    if (count > 0) {
        count -= 1;
        CountSpan.textCount = count;
    }
});
