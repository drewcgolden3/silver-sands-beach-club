/* =========================================================================
   SILVER SANDS BEACH & TENNIS CLUB — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "Silver Sands Beach & Tennis Club",
    shortName: "SSB",
    tagline: "A Beach & Tennis Club in East Haven",
  },

  contact: {
    venueName: "Silver Sands Beach & Tennis Club",
    address: "640 Silver Sands Road, East Haven, CT 06512",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Silver+Sands+Beach+&+Tennis+Club+East+Haven+CT",
    phone: "(203) 468-7263",
    phoneHref: "tel:+12034687263",
    email: "abatelucia1112@yahoo.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.silver-sands-beach-club.example/schedule",
      title: "Book a Court",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "abatelucia1112@yahoo.com",
        subject: "Book a Court",
        body: "Hi Silver Sands Beach & Tennis Club,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    pickleball: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.silver-sands-beach-club.example/schedule",
      title: "Pickleball Play",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "abatelucia1112@yahoo.com",
        subject: "Pickleball Play",
        body: "Hi,\n\nI'd like to register for Pickleball Play.\n\nThank you!",
      },
    },

    swim: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.silver-sands-beach-club.example/schedule",
      title: "Swim Programs",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "abatelucia1112@yahoo.com",
        subject: "Swim Programs",
        body: "Hi,\n\nI'd like to register for Swim Programs.\n\nThank you!",
      },
    },

    basketball: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.silver-sands-beach-club.example/schedule",
      title: "Open Play",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "abatelucia1112@yahoo.com",
        subject: "Open Play",
        body: "Hi,\n\nI'd like to register for Open Play.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.silver-sands-beach-club.example/schedule",
      title: "Come See the Club",
      subtitle: "Have a look around, meet whoever is on that day, and decide from there. No pressure either way.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "abatelucia1112@yahoo.com",
        subject: "Come See the Club",
        body: "Hi Silver Sands Beach & Tennis Club,\n\nI'm interested in Come See the Club.\n\nThank you!",
      },
    },
  },
};
