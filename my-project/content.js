/* ============================================================
   KAPOOR PRIVÉ - WORDS FILE (the one place for all the wording)
   ------------------------------------------------------------
   Every page reads its words from here.
   To change a word on the whole website, change it once, here.
   Nothing technical is stored here - only words and sample data.
   ============================================================ */

var VIVA = (function () {

  /* ---------- 1. The brand ---------- */
  var BRAND = {
    name: "KAPOOR PRIVÉ",
    descriptor: "Luxury Event Hospitality",
    promise: "Where Every Celebration Becomes Extraordinary.",
    statement: "Exceptional People. Extraordinary Experiences.",
    short: "Luxury event hospitality, thoughtfully arranged.",
    about: "KAPOOR PRIVÉ is a luxury event hospitality platform bringing together exceptional professionals and extraordinary celebrations."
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
    serviceCharge: "Service Charge",
    totalPayable: "Total Payable",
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
    joinVivaCrew: "Join the KAPOOR PRIVÉ Community",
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
    register: "Join the KAPOOR PRIVÉ Community",
    hireNow: "Book Your Crew",
    viewCrew: "Explore Our Crew",
    viewProfile: "Discover Profile",
    submitBooking: "Send Booking Invitation",
    applyNow: "Explore Opportunities",
    registerAsCrew: "Join Our Professional Community",
    payNow: "Proceed to Secure Checkout",
    viewMore: "Explore More",
    contactUs: "Connect With Our Team",
    findStaff: "Discover Your Perfect Crew"
  };

  /* ---------- 3b. Standard service rates ----------
     These are suggested starting rates only.
     Change a price here once and it changes on every page.
     A Crew Member may set their own rates in their profile - see below. */
  var RATES = {
    hourly: 149,       /* per hour */
    half: 699,         /* half shift = 5 hours */
    full: 1299,        /* full shift = 10 hours */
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

  /* The three amounts shown to the Event Host, kept apart and always in
     this order: the Crew Member's service charge, the fee, then the total. */
  function priceBreakdown(serviceRate) {
    var serviceCharge = Math.round(Number(serviceRate) || 0);
    var fee = facilitationFee(serviceCharge);
    return {
      serviceCharge: serviceCharge,
      facilitationFee: fee,
      total: serviceCharge + fee
    };
  }

  /* ---------- 3c. A Crew Member's own service rates ----------
     Every Crew Member starts on the standard rates above, and may set
     their own rates in their profile. Those rates are kept in this
     browser only (there is no server). */
  var CREW_RATES_KEY = "viva_crew_rates";

  function readAllCrewRates() {
    try {
      var saved = JSON.parse(localStorage.getItem(CREW_RATES_KEY) || "{}");
      return (saved && typeof saved === "object") ? saved : {};
    } catch (e) {
      return {};
    }
  }

  /* The rates a Crew Member charges. Falls back to the standard rates. */
  function crewRates(id) {
    var mine = readAllCrewRates()[id] || {};
    function pick(key) {
      var value = Number(mine[key]);
      return value > 0 ? Math.round(value) : RATES[key];
    }
    return { hourly: pick("hourly"), half: pick("half"), full: pick("full") };
  }

  /* Save the rates a Crew Member typed into their profile. */
  function saveCrewRates(id, rates) {
    var all = readAllCrewRates();
    var mine = {
      hourly: Number(rates.hourly) > 0 ? Math.round(Number(rates.hourly)) : RATES.hourly,
      half:   Number(rates.half)   > 0 ? Math.round(Number(rates.half))   : RATES.half,
      full:   Number(rates.full)   > 0 ? Math.round(Number(rates.full))   : RATES.full
    };
    all[id] = mine;
    try { localStorage.setItem(CREW_RATES_KEY, JSON.stringify(all)); } catch (e) {}
    return mine;
  }

  /* The service charge for one shift, for one Crew Member. */
  function rateFor(id, shift) {
    var rates = crewRates(id);
    return shift === "half" ? rates.half : (shift === "full" ? rates.full : rates.hourly);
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

  /* ---------- 6b. Weddings across India ----------
     One entry per region. "photo" is the picture in the images folder,
     and "alt" describes that picture for people who cannot see it.
     Leave "photo" as "" to show the region without a picture. */
  var REGIONS = [
    { key: "punjab", name: "Punjab", line: "Anand Karaj & Baraat",
      photo: "punjab", alt: "A Punjabi wedding family portrait: the groom in a red turban wearing a traditional garland of notes, with his family in pink and red beside a bright phulkari backdrop",
      points: ["Traditional Anand Karaj ceremonies", "Grand Punjabi baraat celebrations", "Phulkari-inspired wedding decorations", "Traditional Punjabi wedding attire", "Beautiful Punjabi wedding receptions"] },

    { key: "rajasthan", name: "Rajasthan", line: "Royal Palace Weddings",
      photo: "rajasthan", alt: "The carved sandstone courtyard of a heritage Rajasthani palace",
      points: ["Udaipur palace weddings", "Jaipur royal wedding celebrations", "Traditional Rajasthani bride and groom attire", "Heritage palace mandaps", "Traditional Rajasthani decorations and ceremonies"] },

    { key: "gujarat", name: "Gujarat", line: "Garba & Sangeet",
      photo: "gujarat",
      alt: "A Gujarati Garba ceremony in a courtyard: a couple in a purple kurta and a red bandhani ghagra choli dance hand in hand, while women seated on striped mats around them clap and sing",
      points: ["Traditional Gujarati wedding ceremonies", "Beautiful Garba and Sangeet celebrations", "Colourful Gujarati wedding attire", "Traditional mandap decorations", "Authentic Gujarati wedding rituals"] },

    { key: "maharashtra", name: "Maharashtra", line: "Antarpat Ceremony",
      photo: "maharashtra",
      alt: "A Maharashtrian wedding family portrait: the groom in a grey brocade sherwani with a white pheta cap and a pearl mundavalya across his forehead, the bride in a green silk saree with a nath and mundavalya, with four family members beside them",
      points: ["Traditional Maharashtrian bride and groom attire", "The Antarpat wedding ceremony", "Traditional Maharashtrian decorations", "Beautiful Marathi wedding celebrations"] },

    { key: "tamil-nadu", name: "Tamil Nadu", line: "Kanchipuram Silk",
      photo: "tamil-nadu",
      alt: "A Tamil wedding couple seated side by side, both smiling: the bride in a deep red Kanchipuram silk saree with a gold border and heavy temple gold jewellery, the groom in white, both wearing thick garlands of yellow and white jasmine and red roses",
      points: ["Traditional Tamil wedding ceremonies", "Kanchipuram silk sarees", "Temple-inspired gold bridal jewellery", "Jasmine and rose wedding garlands"] },

    { key: "kerala", name: "Kerala", line: "Kasavu Traditions",
      photo: "kerala",
      alt: "A Kerala Hindu wedding in Kannur: the groom in a white kurta and cream Kasavu mundu sits smiling beside the bride in a red and gold silk saree with jasmine flowers in her hair, with a tall lit brass nilavilakku oil lamp and a peacock finial beside them",
      points: ["Traditional Kerala Kasavu attire", "The tall brass nilavilakku oil lamp", "Red and white wedding drapes", "Authentic Kerala wedding traditions"] },

    { key: "andhra-telangana", name: "Andhra Pradesh & Telangana", line: "Telugu Ceremonies",
      photo: "andhra-telangana",
      alt: "A Telugu wedding ritual: the bride in a red and gold silk saree and temple jewellery pours a stream of rice over the groom bowed head, in front of a red mandap with gold temple figures and flower garlands",
      points: ["Traditional Telugu wedding ceremonies", "Beautiful regional bridal attire", "Traditional wedding mandap decorations"] },

    { key: "karnataka", name: "Karnataka", line: "Mysore Aesthetics",
      photo: "karnataka",
      alt: "A Kodagu wedding couple in Karnataka: the bride in a magenta silk saree with a gold border, the groom in white with a red checked cloth, a Mysore-style turban and heavy red bead garlands",
      points: ["Traditional Kannada wedding ceremonies", "Authentic Mysore-inspired wedding aesthetics"] },

    { key: "west-bengal", name: "West Bengal", line: "Topor & Mukut",
      photo: "west-bengal",
      alt: "A Bengali bride in a red Benarasi saree with a gold border and a white mukut headpiece, holding out a sheer dupatta in front of a wedding stage decorated with a red flower arch and hanging birdcages",
      points: ["Traditional red and white bridal sarees", "Authentic Bengali wedding rituals", "Traditional topor and mukut", "Beautiful Bengali wedding decorations"] },

    { key: "uttar-pradesh-bihar", name: "Uttar Pradesh & Bihar", line: "North Indian Traditions",
      photo: "uttar-pradesh-bihar",
      alt: "A North Indian bride's hands in close-up: deep red mehndi patterns, a stack of red and gold chooda bangles with hanging gold kalire tassels, resting on a red bridal lehenga embroidered with gold zari, with warm out-of-focus fairy lights behind",
      points: ["Traditional Hindu wedding ceremonies", "Red bridal lehengas and traditional jewellery", "Beautifully decorated mandaps", "Varmala, pheras and other rituals"] },

    { key: "kashmir", name: "Kashmir", line: "Kashmiri Traditions",
      photo: "kashmir",
      alt: "A Kashmiri Pandit wedding: the bride and groom seated under a red canopy covered with yellow marigolds, the groom in a red and gold turban with a sehra, the bride in red and gold with a nath nose ring and heavy gold jewellery",
      points: ["Traditional Kashmiri bridal attire", "The nath and traditional Kashmiri jewellery", "Kashmiri Pandit wedding rituals", "Beautiful Kashmiri wedding settings"] },

    { key: "goa", name: "Goa", line: "Goan Celebrations",
      photo: "goa",
      alt: "Our Lady of the Immaculate Conception Church in Panaji, Goa: a bright whitewashed Portuguese-colonial church facade with a bell tower against a deep blue sky, palm trees on both sides, and the wide white zigzag staircase with red flower pots in front",
      points: ["Portuguese-colonial church wedding settings", "Goan Catholic wedding traditions", "Beach and church wedding venues", "Traditional Goan wedding customs"] },
  ];

  /* ---------- 7. Sample crew members (demo data for the website) ---------- */
  var CREW = [
    { id: "arjun",  name: "Bhaskar",     role: "Banquet Service Professional", city: "Mumbai",    exp: "6 years",  verified: true,  rating: "4.9", events: 128, hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Weddings", "Corporate"] },
    { id: "priya",  name: "Satnam",      role: "Guest Relations Hostess",      city: "Bengaluru", exp: "5 years",  verified: true,  rating: "4.8", events: 96,  hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Hospitality", "Receptions"] },
    { id: "rohit",  name: "Harsh",    role: "Event Steward",               city: "Delhi NCR", exp: "7 years",  verified: true,  rating: "4.9", events: 174, hourly: RATES.hourly, half: RATES.half, full: RATES.full, tags: ["Corporate", "Large Events"] },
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
    priceBreakdown: priceBreakdown,
    crewRates: crewRates,
    saveCrewRates: saveCrewRates,
    rateFor: rateFor,
    BOOKING_STATUS: BOOKING_STATUS,
    VERIFY_STATUS: VERIFY_STATUS,
    SERVICES: SERVICES,
    REGIONS: REGIONS,
    CREW: CREW,
    REVENUE: REVENUE,
    rupees: rupees,
    applyWords: applyWords
  };
})();
