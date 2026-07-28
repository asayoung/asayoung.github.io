document.querySelectorAll("details.pub-entry").forEach(function (entry) {
  entry.addEventListener("toggle", function () {
    if (!entry.open) return;
    entry.querySelectorAll("iframe[data-src]").forEach(function (frame) {
      if (!frame.getAttribute("src")) {
        frame.setAttribute("src", frame.getAttribute("data-src"));
      }
    });
  });
});
