document.querySelectorAll(".gallery-event").forEach((album) => {
  const track = album.querySelector(".gallery-track");
  const buttons = album.querySelectorAll(".gallery-arrow");

  if (!track || buttons.length === 0) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.direction === "prev" ? -1 : 1;
      track.scrollBy({
        left: direction * track.clientWidth,
        behavior: "smooth"
      });
    });
  });
});
