$(document).ready(function () {
  var flame = $("#flame");
  var txt = $("h1");
  var letter = $("#letter");
  var closeBtn = $("#close-btn");

  flame.on("click", function () {
    if ($(this).hasClass("puff")) return;

    // Tắt nến
    flame.removeClass("burn").addClass("puff");
    $(".smoke").each(function () {
      $(this).addClass("puff-bubble");
    });
    $("#glow").remove();

    // Đổi câu chúc thành "i wish you happy birthday"
    txt.fadeOut(300, function() {
      $(this).html("i wish you happy birthday").fadeIn(300);
    });

    // Làm mờ nến
    $("#candle").animate({ opacity: "0.5" }, 300);

    // Hiện bức thư sau khi thổi nến 1 giây
    setTimeout(function () {
      letter.addClass("show");
    }, 1000);
  });

  // Đóng bức thư
  closeBtn.on("click", function () {
    letter.removeClass("show");
  });
});