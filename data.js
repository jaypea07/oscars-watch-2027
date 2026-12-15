// USA availability for the 98th Academy Awards (2026) nominated feature films.
// status: "streaming" | "theaters" | "upcoming" | "unavailable" | "unverified"
// Prices are USD (lowest listed on JustWatch US search snippets, 2026-12-15); where = provider if known.
// null means no rent/buy option found. Re-verify on justwatch.com/us before publishing.
// Theaters/upcoming shape: { title, category, status: "theaters", limitedRelease: "YYYY-MM-DD", wideRelease: "YYYY-MM-DD" }
// Streaming extras: futureStreaming: { service, date }, futureRentBuy: { date }
window.OSCAR_DATA = {
 "year": 2026,
 "asOf": "2026-12-15",
 "films": [
  {
   "title": "Sinners",
   "category": "Best Picture",
   "status": "streaming",
   "subscription": [
    "HBO Max"
   ],
   "lowestRent": {
    "price": 5.99
   },
   "lowestBuy": {
    "price": 14.99
   }
  },
  {
   "title": "One Battle After Another",
   "category": "Best Picture",
   "status": "streaming",
   "subscription": [
    "Prime Video",
    "HBO Max"
   ],
   "lowestRent": {
    "price": 3.99
   },
   "lowestBuy": {
    "price": 14.99
   }
  },
  {
   "title": "Bugonia",
   "category": "Best Picture",
   "status": "streaming",
   "subscription": [
    "Netflix"
   ],
   "lowestRent": {
    "price": 3.99
   },
   "lowestBuy": {
    "price": 14.99
   }
  },
  {
   "title": "F1",
   "category": "Best Picture",
   "status": "streaming",
   "subscription": [
    "Apple TV"
   ],
   "lowestRent": null,
   "lowestBuy": {
    "price": 7.99
   }
  },
  {
   "title": "Frankenstein",
   "category": "Best Picture",
   "status": "streaming",
   "subscription": [
    "Netflix"
   ],
   "lowestRent": null,
   "lowestBuy": null
  },
  {
   "title": "Train Dreams",
   "category": "Best Picture",
   "status": "streaming",
   "subscription": [
    "Netflix"
   ],
   "lowestRent": null,
   "lowestBuy": null
  },
  {
   "title": "Sentimental Value",
   "category": "Best Picture",
   "status": "streaming",
   "subscription": [
    "Hulu",
    "Kanopy (free, library card)"
   ],
   "lowestRent": {
    "price": 5.99
   },
   "lowestBuy": {
    "price": 7.99,
    "where": "Prime Video"
   }
  },
  {
   "title": "The Secret Agent",
   "category": "Best Picture",
   "status": "streaming",
   "subscription": [
    "Hulu"
   ],
   "lowestRent": {
    "price": 5.99
   },
   "lowestBuy": {
    "price": 7.99,
    "where": "Prime Video"
   }
  },
  {
   "title": "Hamnet",
   "category": "Best Picture",
   "status": "streaming",
   "subscription": [
    "Netflix"
   ],
   "lowestRent": {
    "price": 3.99
   },
   "lowestBuy": {
    "price": 7.99
   }
  },
  {
   "title": "Marty Supreme",
   "category": "Best Picture",
   "status": "streaming",
   "subscription": [
    "HBO Max"
   ],
   "lowestRent": {
    "price": 7.99,
    "where": "Apple TV"
   },
   "lowestBuy": {
    "price": 19.99
   }
  },
  {
   "title": "Blue Moon",
   "category": "Best Actor",
   "status": "streaming",
   "subscription": [
    "Netflix"
   ],
   "lowestRent": {
    "price": 5.99
   },
   "lowestBuy": null
  },
  {
   "title": "It Was Just an Accident",
   "category": "International Feature",
   "status": "streaming",
   "subscription": [
    "Hulu",
    "Kanopy (free, library card)"
   ],
   "lowestRent": {
    "price": 5.99
   },
   "lowestBuy": {
    "price": 14.99
   }
  },
  {
   "title": "Sirât",
   "category": "International Feature",
   "status": "streaming",
   "subscription": [
    "Hulu",
    "Kanopy (free, library card)"
   ],
   "lowestRent": {
    "price": 5.99
   },
   "lowestBuy": {
    "price": 7.99
   }
  },
  {
   "title": "The Voice of Hind Rajab",
   "category": "International Feature",
   "status": "streaming",
   "subscription": [
    "Hulu",
    "Roku Channel (free, ads)",
    "Tubi (free, ads)"
   ],
   "lowestRent": {
    "price": 3.99
   },
   "lowestBuy": {
    "price": 12.99
   }
  },
  {
   "title": "Arco",
   "category": "Animated Feature",
   "status": "streaming",
   "subscription": [
    "Hulu"
   ],
   "lowestRent": {
    "price": 5.99
   },
   "lowestBuy": {
    "price": 19.99
   }
  },
  {
   "title": "Little Amélie or the Character of Rain",
   "category": "Animated Feature",
   "status": "streaming",
   "subscription": [],
   "lowestRent": {
    "price": 5.99
   },
   "lowestBuy": {
    "price": 14.99
   }
  },
  {
   "title": "Zootopia 2",
   "category": "Animated Feature",
   "status": "streaming",
   "subscription": [
    "Disney+"
   ],
   "lowestRent": {
    "price": 3.99
   },
   "lowestBuy": {
    "price": 9.99
   }
  },
  {
   "title": "KPop Demon Hunters",
   "category": "Animated Feature",
   "status": "streaming",
   "subscription": [
    "Netflix"
   ],
   "lowestRent": null,
   "lowestBuy": null
  },
  {
   "title": "Elio",
   "category": "Animated Feature",
   "status": "streaming",
   "subscription": [
    "Disney+"
   ],
   "lowestRent": {
    "price": 3.99
   },
   "lowestBuy": {
    "price": 9.99
   }
  },
  {
   "title": "Avatar: Fire and Ash",
   "category": "Visual Effects",
   "status": "streaming",
   "subscription": [
    "Disney+"
   ],
   "lowestRent": {
    "price": 3.99,
    "where": "Prime Video"
   },
   "lowestBuy": {
    "price": 19.99,
    "where": "Apple TV"
   }
  },
  {
   "title": "Jurassic World Rebirth",
   "category": "Visual Effects",
   "status": "streaming",
   "subscription": [
    "Netflix"
   ],
   "lowestRent": {
    "price": 3.99
   },
   "lowestBuy": {
    "price": 14.99
   }
  },
  {
   "title": "The Lost Bus",
   "category": "Visual Effects",
   "status": "streaming",
   "subscription": [
    "Apple TV"
   ],
   "lowestRent": null,
   "lowestBuy": null
  }
 ]
};
