/*  Zentrust Widget – Venue Themes  */
window.ZT_THEMES = {
  grand_manor: {
    venue_id:    "grand_manor",
    widgetFile:  "widget-v3.html",   /* new chat. Delete this line to go back to the old one */
    venue:       "The Grand Manor",
    greet:       "Hi! I'm Ava, your AI concierge for The Grand Manor. \ud83d\udc4b\n\nI can help you browse packages, pricing & menus \u2014 or book your tour instantly with real-time availability.",
    accent:      "8E7CA5",
    accentHover: "a08db8",
    mode:        "light",
    bg:          "faf8f6",
    surface:     "ffffff",
    headerBg:    "8E7CA5",
    text:        "3d3d3d",
    textSec:     "888888",
    toggleLabel: "Check Availability",
    bookingLabel: "Tour",
    entityLabel:  "venue",
    tourHoursLabel: "Tue\u2013Thu \u00b7 8 AM \u2013 4 PM",
    tourStartHour: 8,
    tourEndHour:   17,
    tourDays:      "2,3,4",
    tourSlotInterval: 60
  },
  renaissance_catering: {
    venue_id:    "renaissance_catering",
    venue:       "Renaissance Catering",
    widgetFile:  "widget-v3.html",
    greet:       "Hi! I'm Ava, your AI concierge for Renaissance Catering. \ud83d\udc4b\n\nI can help you browse menus, packages & pricing \u2014 or book your tasting instantly with real-time availability.",
    accent:      "c9a84c",
    accentHover: "d4b95e",
    mode:        "dark",
    toggleLabel: "Book a Tasting",
    bookingLabel: "Tasting",
    entityLabel:  "catering",
    tourHoursLabel: "Wed \u00b7 5 PM \u2013 8 PM",
    tourStartHour: 17,
    tourEndHour:   20,
    tourDays:      "3",
    tourSlotInterval: 30,
    minLeadDays: 4
  },
avalon_demo: {
  venue_id:    "grand_manor",   /* real data — swap to "avalon_demo" once the demo venue clone exists */
  venue:       "Avalon Concierge",
  greet:       "Hi! I'm Ava \u2014 this is a live demo of Avalon running on real venue data. \ud83d\udc4b\n\nAsk about packages, pricing & menus, or book a tour to see real-time availability in action.",
  accent:      "7eb88c",        /* --sage */
  accentHover: "6da37b",        /* --sage-hover */
  mode:        "dark",
  bg:          "0d1117",        /* --bg */
  surface:     "131b2e",        /* --surface */
  headerBg:    "161f30",        /* --card */
  text:        "f0f2f5",        /* --white */
  textSec:     "8b95a5",        /* --dim */
  toggleLabel: "Demo Chat",
  bookingLabel: "Tour",
  entityLabel:  "venue",
  tourHoursLabel: "Tue\u2013Thu \u00b7 8 AM \u2013 4 PM",
  tourStartHour: 8,
  tourEndHour:   17,
  tourDays:      "2,3,4",
  tourSlotInterval: 60
},
};
