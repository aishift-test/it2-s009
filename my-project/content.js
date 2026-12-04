/* ============================================================
   VIVA CREW - WORDS FILE (the one place for all the wording)
   ------------------------------------------------------------
   Every page reads its words from here.
   To change a word on the whole website, change it once, here.
   Nothing technical is stored here - only words and sample data.
   ============================================================ */

var VIVA = (function () {

  /* ---------- 1. The brand ---------- */
  var BRAND = {
    name: "VIVA CREW",
    promise: "Exceptional People. Unforgettable Events.",
    short: "Luxury event crew, thoughtfully arranged."
  };

  /* ---------- 2. Premium terminology ----------
     key  = the plain idea
     text = the word we show on the website            */
  var TERMS = {
    crewMember: "Crew Member",
    crewMembers: "Crew Members",
    eventHost: "Event Host",
    eventHosts: "Event Hosts",
    bookYourCrew: "Book Your Crew",
    crewBooking: "Crew Booking",
    crewMembership: "Crew Membership",
    membershipEnrollment: "Membership Enrollment",
    serviceFacilitationFee: "Service Facilitation Fee",
    serviceRates: "Service Rates",
    hourlyRate: "Hourly Service Rate",
    halfShiftRate: "Half-Shift Service Rate",
    fullShiftRate: "Full-Shift Service Rate",
    yourIncome: "Your Income",
    crewDashboard: "Crew Member Dashboard",
    hostDashboard: "Event Host Dashboard",
    identityVerification: "Identity Verification",
    identityVerified: "Identity Verified Crew Member",
    profileUnderReview: "Profile Under Review",
    bookingInvitation: "Booking Invitation",
    availableProfessionals: "Available Professionals",
    featuredCrew: "Featured Crew Members",
    crewManagement: "Crew Management",
    managementPortal: "Management Portal",
    secureCheckout: "Secure Checkout",
    eventHistory: "Your Event History",
    bookingWithdrawal: "Booking Withdrawal",
    crewProfile: "Crew Member Profile",
    guestAssistance: "Guest Assistance",
    joinVivaCrew: "Join VIVA CREW",
    eventOpportunities: "Event Opportunities",
    serviceCategories: "Service Categories",
    eventRequirements: "Event Requirements",
    corporateSolutions: "Corporate Event Solutions",
    weddingServices: "Signature Wedding Services",
    transparentRates: "Transparent Service Rates",
    trust: "Your Trust Matters to Us.",
    verificationLine: "Every Crew Member Goes Through Our Identity Verification Process."
  };

  /* ---------- 3. Button words ---------- */
  var BUTTONS = {
    login: "Welcome Back",
    register: "Join VIVA CREW",
    hireNow: "Book Your Crew",
    viewCrew: "Explore Our Crew",
    viewProfile: "Discover Profile",
    submitBooking: "Send Booking Invitation",
    applyNow: "Explore Opportunities",
    registerAsCrew: "Become a Crew Member",
    payNow: "Proceed to Secure Checkout",
    viewMore: "Explore More",
    contactUs: "Connect With Our Team",
    findStaff: "Discover Your Perfect Crew"
  };

  /* ---------- 3b. Standard service rates ----------
     Change a price here once and it changes on every page. */
  var RATES = {
    hourly: 99,        /* per hour */
    half: 549,         /* half day = 5 hours */
    full: 1199,        /* full day = 10 hours */
    halfHours: 5,
    fullHours: 10
  };

  /* The words shown next to each price. */
  var RATE_LABELS = {
    hourly: "Hourly Service Rate · per hour",
    half: "Half-Shift Service Rate · " + RATES.halfHours + " hours",
    full: "Full-Shift Service Rate · " + RATES.fullHours + " hours"
  };

  /* The Service Facilitation Fee is paid by the Event Host, on top of the
     service rate. The Crew Member keeps the full service rate. */
  var FACILITATION_FEE_PERCENT = 12;

  function facilitationFee(serviceRate) {
    return Math.round(serviceRate * FACILITATION_FEE_PERCENT / 100);
  }

  function hostTotal(serviceRate) {
    return serviceRate + facilitationFee(serviceRate);
  }

  /* ---------- 4. Booking statuses (the real status is always shown) ---------- */
  var BOOKING_STATUS = {
    invitationSent: "Invitation Sent",
    awaitingResponse: "Awaiting Response",
    accepted: "Accepted",
    confirmed: "Confirmed",
    experienceCompleted: "Experience Completed",
    bookingWithdrawn: "Booking Withdrawn"
  };

  /* ---------- 5. Identity verification statuses ---------- */
  var VERIFY_STATUS = {
    required: "Verification Required",
    submitted: "Verification Submitted",
    review: "Under Review",
    verified: "Identity Verified",
    moreInfo: "Additional Information Required"
  };

  /* ---------- 6. Service categories ---------- */
  var SERVICES = [
    { name: "Signature Wedding Services", line: "Weddings", text: "Warm, well-presented crew for the ceremony, the reception and every quiet moment in between." },
    { name: "Corporate Event Solutions", line: "Corporate", text: "Polished professionals for conferences, product launches and guest receptions." },
    { name: "Hospitality & Guest Care", line: "Hospitality", text: "Gracious hosts and hostesses who welcome your guests and look after them all evening." },
    { name: "Culinary & Service Support", line: "Culinary", text: "Trained service crew for plated dinners, buffets and live counters." },
    { name: "Family & Personal Assistance", line: "Family Care", text: "Kind, patient helpers who look after children and elders, so your family can relax." },
    { name: "Celebrations & Private Parties", line: "Celebrations", text: "Friendly crew for birthdays, anniversaries, engagements and intimate gatherings." }
  ];

  /* ---------- 7. Sample crew members (demo data for the website) ---------- */
  var CREW = [
    { id: "arjun",  name: "Arjun Mehta",     role: "Banquet Service Professional", city: "Mumbai",    exp: "6 years",  verified: true,  rating: "4.9", events: 128, hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Weddings", "Corporate"] },
    { id: "priya",  name: "Priya Nair",      role: "Guest Relations Hostess",      city: "Bengaluru", exp: "5 years",  verified: true,  rating: "4.8", events: 96,  hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Hospitality", "Receptions"] },
    { id: "rohit",  name: "Rohit Sharma",    role: "Event Steward",               city: "Delhi NCR", exp: "7 years",  verified: true,  rating: "4.9", events: 174, hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Corporate", "Large Events"] },
    { id: "sneha",  name: "Sneha Iyer",      role: "Childcare & Family Assistant",city: "Chennai",   exp: "4 years",  verified: true,  rating: "5.0", events: 62,  hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Family Care"] },
    { id: "imran",  name: "Imran Qureshi",   role: "Culinary Service Crew",       city: "Hyderabad", exp: "8 years",  verified: true,  rating: "4.8", events: 203, hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Culinary", "Live Counters"] },
    { id: "kavya",  name: "Kavya Reddy",     role: "Event Coordinator Support",   city: "Pune",      exp: "3 years",  verified: false, rating: "4.6", events: 34,  hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Celebrations"] },
    { id: "vikram", name: "Vikram Singh",    role: "Guest Services Professional", city: "Jaipur",    exp: "9 years",  verified: true,  rating: "4.9", events: 241, hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Signature Weddings"] },
    { id: "ananya", name: "Ananya Bose",     role: "Hospitality Hostess",         city: "Kolkata",   exp: "5 years",  verified: true,  rating: "4.7", events: 88,  hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Hospitality", "Celebrations"] }
  ];

  /* ---------- 8. Revenue categories (Management Portal only) ---------- */
  var REVENUE = [
    { name: "Crew Membership Revenue",        amount: 24010, note: "One-time membership enrollment" },
    { name: "Service Facilitation Revenue",   amount: 186400, note: "Fee on confirmed bookings" },
    { name: "Premium Visibility Revenue",     amount: 42750, note: "Featured crew placements" },
    { name: "Elite Membership Revenue",       amount: 96400, note: "Elite tier enrollments" },
    { name: "Signature Event Revenue",        amount: 218900, note: "Weddings and signature celebrations" },
    { name: "Corporate Event Revenue",        amount: 152300, note: "Corporate event solutions" }
  ];

  /* ---------- 9. Money helper ---------- */
  function rupees(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  /* ---------- 10. Put a word on the page ----------
     Any tag with data-term="crewMember" gets the premium word.
     Any tag with data-btn="hireNow" gets the premium button word. */
  function applyWords(root) {
    var scope = root || document;
    var i, nodes;

    nodes = scope.querySelectorAll("[data-term]");
    for (i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-term");
      if (TERMS[key]) { nodes[i].textContent = TERMS[key]; }
    }

    nodes = scope.querySelectorAll("[data-btn]");
    for (i = 0; i < nodes.length; i++) {
      var bkey = nodes[i].getAttribute("data-btn");
      if (BUTTONS[bkey]) { nodes[i].textContent = BUTTONS[bkey]; }
    }

    nodes = scope.querySelectorAll("[data-rupees]");
    for (i = 0; i < nodes.length; i++) {
      nodes[i].textContent = rupees(nodes[i].getAttribute("data-rupees"));
    }
  }

  return {
    BRAND: BRAND,
    TERMS: TERMS,
    BUTTONS: BUTTONS,
    RATES: RATES,
    RATE_LABELS: RATE_LABELS,
    FACILITATION_FEE_PERCENT: FACILITATION_FEE_PERCENT,
    facilitationFee: facilitationFee,
    hostTotal: hostTotal,
    BOOKING_STATUS: BOOKING_STATUS,
    VERIFY_STATUS: VERIFY_STATUS,
    SERVICES: SERVICES,
    CREW: CREW,
    REVENUE: REVENUE,
    rupees: rupees,
    applyWords: applyWords
  };
})();
