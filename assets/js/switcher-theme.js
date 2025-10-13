$(document).ready(function () {
  // Buka/tutup panel switcher
  $(".switcher-btn").on("click", function () {
    $(".switcher-wrapper").toggleClass("switcher-toggled");
  });

  $(".close-switcher").on("click", function () {
    $(".switcher-wrapper").removeClass("switcher-toggled");
  });

  // Loop semua theme
  for (let i = 1; i <= 15; i++) {
    $(`#theme${i}`).on("click", function () {
      $("body").attr("class", `bg-theme bg-theme${i}`);
    });
  }
});
