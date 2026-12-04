/* ============================================================
   KAPOOR PRIVÉ - shared behaviour for every page.
   Small helpers only. No server, no login service.
   Demo bookings are kept in this browser only (localStorage).
   ============================================================ */

/* ---------- Phone menu ---------- */
function setupMenu() {
  var btn = document.getElementById("menu-btn");
  var menu = document.getElementById("menu");
  if (!btn || !menu) return;
  btn.addEventListener("click", function () {
    menu.classList.toggle("open");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") menu.classList.remove("open");
  });
}

/* ---------- Mark the page we are on ---------- */
function markCurrentPage() {
  var here = location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".menu a");
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute("href");
    if (href === here) links[i].classList.add("active");
  }
}

/* ---------- Sample bookings kept in this browser ---------- */
function getBookings() {
  try {
    return JSON.parse(localStorage.getItem("viva_bookings") || "[]");
  } catch (e) {
    return [];
  }
}
function saveBooking(booking) {
  var all = getBookings();
  all.unshift(booking);
  localStorage.setItem("viva_bookings", JSON.stringify(all));
}
function clearBookings() {
  localStorage.removeItem("viva_bookings");
}

/* ---------- Build one crew card ---------- */
function crewCard(person, link) {
  var initials = person.name.split(" ").map(function (w) { return w.charAt(0); }).join("");
  var verified = person.verified
    ? '<span class="badge badge-verified">' + VIVA.VERIFY_STATUS.verified + '</span>'
    : '<span class="badge badge-review">' + VIVA.VERIFY_STATUS.review + '</span>';

  var tags = person.tags.map(function (t) {
    return '<span class="badge badge-gold">' + t + '</span>';
  }).join(" ");

  var href = link || ("crew-profile.html?id=" + person.id);

  /* The rates this Crew Member actually charges: their own if they set
     them in their profile, otherwise the standard rates. */
  var rates = VIVA.crewRates(person.id);

  return '' +
    '<article class="crew-card">' +
      '<div class="crew-top">' +
        '<div class="avatar">' + initials + '</div>' +
        '<div>' +
          '<h3 class="crew-name">' + person.name + '</h3>' +
          '<p class="crew-role">' + person.role + '</p>' +
          '<p class="crew-role">' + person.city + ' &middot; ' + person.exp + ' experience</p>' +
        '</div>' +
      '</div>' +
      '<div>' + verified + ' ' + tags + '</div>' +
      '<div class="crew-meta">' +
        '<span class="gold">&#9733; ' + person.rating + '</span>' +
        '<span>' + person.events + ' events completed</span>' +
      '</div>' +
      '<div class="rates">' +
        '<div class="rate-row"><span>' + VIVA.RATE_LABELS.hourly + '</span><b>' + VIVA.rupees(rates.hourly) + '</b></div>' +
        '<div class="rate-row"><span>' + VIVA.RATE_LABELS.half + '</span><b>' + VIVA.rupees(rates.half) + '</b></div>' +
        '<div class="rate-row"><span>' + VIVA.RATE_LABELS.full + '</span><b>' + VIVA.rupees(rates.full) + '</b></div>' +
      '</div>' +
      '<a class="btn btn-line btn-small" href="' + href + '">' + VIVA.BUTTONS.viewProfile + '</a>' +
    '</article>';
}

/* ---------- Fill a list of crew cards into a page slot ---------- */
function fillCrew(slotId, people, limit) {
  var slot = document.getElementById(slotId);
  if (!slot) return;
  var list = limit ? people.slice(0, limit) : people;
  slot.innerHTML = list.map(function (p) { return crewCard(p); }).join("");
}

/* ---------- Start everything ---------- */
document.addEventListener("DOMContentLoaded", function () {
  setupMenu();
  markCurrentPage();
  VIVA.applyWords();
});
