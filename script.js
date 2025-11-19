// let like = document.querySelector(".like");
// let img = document.querySelector("img");
// let heart = document.querySelector(".heart");
// let likeCount = document.querySelector(".like-count");
// let count = 150;

// img.addEventListener("dblclick", () => {
//   if (heart.style.color !== "red") {
//     like.style.opacity = 1;
//     like.style.transform = "translate(-50%, -50%) scale(1) rotate(0deg)";
//     heart.style.color = "red";
//     count++;
//     likeCount.textContent = count + "K";
//   }

//   setTimeout(() => {
//     like.style.top = "-20%";
//     like.style.transform = "translate(-50%, -50%) scale(1) rotate(45deg)";
//     like.style.opacity = 0;
//   }, 500);
// });
// heart.addEventListener("click", () => {
//   if (heart.style.color === "red") {
//     heart.style.color = "";
//     count--;
//     likeCount.textContent = count + "K";
//   }
// });

let like = document.querySelector(".like");
let img = document.querySelector("img");
let heart = document.querySelector(".heart");
let likeCount = document.querySelector(".like-count");
let count = 150;

function resetAnimation() {
  like.style.transition = "none";
  like.style.top = "50%";
  like.style.opacity = 0;
  like.style.transform = "translate(-50%, -50%) scale(0) rotate(0deg)";
  like.offsetHeight;
  like.style.transition = "all ease .3s";
}

img.addEventListener("dblclick", () => {
  if (heart.style.color === "red") return;

  resetAnimation();

  like.style.opacity = 1;
  like.style.transform = "translate(-50%, -50%) scale(1) rotate(0deg)";

  heart.style.color = "red";
  count++;
  likeCount.textContent = count + "K";

  setTimeout(() => {
    like.style.top = "-20%";
    like.style.transform = "translate(-50%, -50%) scale(1) rotate(45deg)";
    like.style.opacity = 0;
  }, 500);
});

heart.addEventListener("click", () => {
  if (heart.style.color === "red") {
    // Unlike
    heart.style.color = "";
    count--;
    likeCount.textContent = count + "K";

    // Reset so animation can run next time
    resetAnimation();
  }
});
