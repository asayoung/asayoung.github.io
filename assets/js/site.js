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

var photoCards = document.querySelectorAll("details.photo-card");
if (photoCards.length) {
  var syncBackdrop = function () {
    var anyOpen = document.querySelector("details.photo-card[open]");
    document.body.classList.toggle("scrapbook-open", !!anyOpen);
  };

  photoCards.forEach(function (card) {
    card.addEventListener("toggle", function () {
      if (card.open) {
        photoCards.forEach(function (other) {
          if (other !== card) other.open = false;
        });
      }
      syncBackdrop();
    });
  });

  var backdrop = document.getElementById("scrapbook-backdrop");
  if (backdrop) {
    backdrop.addEventListener("click", function () {
      photoCards.forEach(function (card) {
        card.open = false;
      });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      photoCards.forEach(function (card) {
        card.open = false;
      });
    }
  });
}

var highlightsList = document.getElementById("highlights-list");
if (highlightsList) {
  fetch("cv.html")
    .then(function (response) {
      return response.text();
    })
    .then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var items = Array.from(doc.querySelectorAll("[data-date][data-type]"));

      items.sort(function (a, b) {
        return b.getAttribute("data-date").localeCompare(a.getAttribute("data-date"));
      });

      var top = items.slice(0, 3);
      highlightsList.innerHTML = "";

      if (!top.length) {
        var empty = document.createElement("li");
        empty.textContent = "No recent items yet.";
        highlightsList.appendChild(empty);
        return;
      }

      top.forEach(function (item) {
        var li = document.createElement("li");
        li.className = "highlight-item";

        var label = document.createElement("strong");
        label.className = "highlight-label";
        label.textContent = "New " + item.getAttribute("data-type") + ": ";
        li.appendChild(label);

        var body = document.createElement("span");
        body.innerHTML = item.innerHTML;
        li.appendChild(body);

        highlightsList.appendChild(li);
      });
    })
    .catch(function () {
      highlightsList.innerHTML = '<li>Recent highlights are temporarily unavailable &mdash; see the <a href="cv.html">CV</a> page instead.</li>';
    });
}
