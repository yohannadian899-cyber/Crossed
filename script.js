
const creatorTile = document.getElementById("creatorTile");
const creator = document.getElementById("creator");
const enterBtn = document.getElementById("enterBtn");

creatorTile.addEventListener("click", () => {

  creatorTile.classList.add("zoomed");

  setTimeout(() => {
    creator.classList.remove("hidden");

    creator.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  }, 350);

});

enterBtn.addEventListener("click", () => {
  window.location.href = "create.html";
});
