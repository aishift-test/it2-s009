// Small helpers for the landing page.

// 1. If your photo is not in the images folder yet, show a friendly box
//    instead of a broken image. Add your photo and it appears by itself.
var photo = document.getElementById("my-photo");
var placeholder = document.getElementById("photo-placeholder");

if (photo && placeholder) {
  photo.addEventListener("error", function () {
    photo.style.display = "none";
    placeholder.style.display = "flex";
  });

  // The photo may have already failed before this script ran.
  if (photo.complete && photo.naturalWidth === 0) {
    photo.style.display = "none";
    placeholder.style.display = "flex";
  }
}

// 2. The menu button at the top opens and closes the small menu.
var menuBtn = document.getElementById("menu-btn");
var menu = document.getElementById("menu");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", function () {
    menu.classList.toggle("open");
  });

  // Tapping a link closes the menu again.
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("open");
    });
  });
}

// 3. Only one FAQ answer open at a time, so the page stays short.
var allFaq = document.querySelectorAll("details");
allFaq.forEach(function (item) {
  item.addEventListener("toggle", function () {
    if (!item.open) return;
    allFaq.forEach(function (other) {
      if (other !== item) other.open = false;
    });
  });
});
