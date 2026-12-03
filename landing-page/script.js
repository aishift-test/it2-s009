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

// 2. Only one FAQ answer open at a time, so the page stays short.
var allFaq = document.querySelectorAll("details");
allFaq.forEach(function (item) {
  item.addEventListener("toggle", function () {
    if (!item.open) return;
    allFaq.forEach(function (other) {
      if (other !== item) other.open = false;
    });
  });
});
