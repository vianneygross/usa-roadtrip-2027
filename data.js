// Données de l'itinéraire — Roadtrip Côte Ouest USA, 6 au 22 mai 2027
// driveHours = temps de route estimé depuis l'étape précédente (en heures, hors pauses)
const TRIP = {
  title: "Roadtrip Côte Ouest USA",
  subtitle: "6 → 22 mai 2027 · 17 jours",
  totalDays: 17,
  returnFlight: "22 mai à 20h55 depuis Los Angeles",
  travelers: 4,
  currencyConversion: {
    usdPerEur: 1.0597,
    source: "BCE",
    date: "30/12/2026"
  },
  steps: [
    {
      id: 1,
      dates: "6 mai",
      dayLabel: "J1",
      title: "Los Angeles",
      desc: "Arrivée à LAX à 13h45, repos près de l'aéroport (Inglewood). Point de départ du roadtrip.",
      coords: [33.93523953107, -118.344459570173],
      driveHours: null,
      driveLabel: "Arrivée",
      hotel: {
        city: "Los Angeles",
        checkin: "6 mai",
        checkout: "7 mai",
        nights: 1,
        name: "The Atlas Inn & Suites LAX",
        address: "11025 South Prairie Avenue, Inglewood, CA 90303, États-Unis",
        parking: "payant",
        mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=33.93523953107%2C-118.344459570173&travelmode=driving",
        url: "https://www.booking.com/hotel/us/american-inn-amp-suites-lax-inglewood.fr.html",
        urlLabel: "Booking.com",
        price: { amount: 214.71, currency: "USD" }
      }
    },
    {
      id: 2,
      dates: "7-8 mai",
      dayLabel: "J2-3",
      title: "Las Vegas + Valley of Fire",
      desc: "7 mai : route vers Las Vegas (partir avant 7h, trafic du vendredi). 8 mai : Valley of Fire en demi-journée, puis repos et soirée sur le Strip.",
      coords: [36.111936553434, -115.17211859821],
      driveHours: 5.15,
      driveLabel: "≈ 5h10",
      hotel: {
        city: "Las Vegas",
        checkin: "7 mai",
        checkout: "9 mai",
        nights: 2,
        name: "Paris Las Vegas Hotel & Casino",
        address: "3655 Las Vegas Boulevard South, Las Vegas, NV 89109, États-Unis",
        parking: "payant",
        mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=36.111936553434%2C-115.17211859821&travelmode=driving",
        url: "https://www.booking.com/hotel/us/harrah-s-paris.fr.html",
        urlLabel: "Booking.com",
        price: { amount: 766.13, currency: "USD" }
      }
    },
    {
      id: 3,
      dates: "9 mai",
      dayLabel: "J4",
      title: "Antelope Canyon → Monument Valley",
      desc: "Départ de Vegas à 6h15. Visite de Lower Antelope Canyon à 12h00 (Ken's Tours, heure d'Arizona, enregistrement 11h30), puis Horseshoe Bend et route vers Monument Valley (+1h de décalage horaire). Nuit au cœur du parc.",
      coords: [36.9818118, -110.1121155],
      driveHours: 6.75,
      driveLabel: "≈ 4h30 jusqu'à Page, puis ≈ 2h15 jusqu'à Monument Valley",
      hotel: {
        city: "Monument Valley",
        checkin: "9 mai",
        checkout: "10 mai",
        nights: 1,
        name: "The View Hotel",
        address: "Indian Rte 42, Oljato-Monument Valley, UT 84536, États-Unis",
        parking: "gratuit",
        mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=36.9818118%2C-110.1121155&travelmode=driving",
        price: { amount: 701.30, currency: "USD" },
        url: "https://monumentvalleyview.com/"
      },
      waypoints: [
        {
          name: "Page, AZ",
          desc: "Antelope Canyon & Horseshoe Bend",
          coords: [36.9147, -111.4558]
        }
      ]
    },
    {
      id: 4,
      dates: "10-11 mai",
      dayLabel: "J5-6",
      title: "Grand Canyon",
      desc: "Découverte du South Rim du Grand Canyon (2 nuits pour profiter du lever/coucher de soleil et des rim trails).",
      coords: [35.9713359, -112.1283071],
      driveHours: 4.1167,
      driveLabel: "≈ 4h05",
      hotel: {
        city: "Tusayan",
        checkin: "10 mai",
        checkout: "12 mai",
        nights: 2,
        name: "Grand Canyon Hotel & Suites",
        address: "226 Highway 64, Tusayan, AZ 86023, États-Unis",
        parking: "gratuit",
        mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=35.9713359%2C-112.1283071&travelmode=driving",
        price: { amount: 921.72, currency: "USD" },
        url: "https://www.booking.com/hotel/us/holiday-inn-express-grand-canyon.fr.html",
        urlLabel: "Booking.com"
      }
    },
    {
      id: 5,
      dates: "12 mai",
      dayLabel: "J7",
      title: "Joshua Tree National Park",
      desc: "Départ à 7h du Grand Canyon. Route 66 : Williams, Seligman, Kingman. Longue journée (~9h avec les arrêts).",
      coords: [34.135331946488, -116.325777096826],
      driveHours: 7.1833,
      driveLabel: "≈ 7h10 hors arrêts",
      hotel: {
        city: "Joshua Tree",
        checkin: "12 mai",
        checkout: "13 mai",
        nights: 1,
        name: "High Desert Motel Joshua Tree National Park",
        address: "61310 Twenty Nine Palms Highway, Joshua Tree, CA 92252, États-Unis",
        parking: "gratuit",
        mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=34.135331946488%2C-116.325777096826&travelmode=driving",
        url: "https://www.booking.com/hotel/us/high-desert-motel-joshua-tree-national-park.fr.html",
        urlLabel: "Booking.com",
        price: { amount: 140.46, currency: "USD" }
      },
      waypoints: [
        { name: "Williams", coords: [35.2494, -112.1901] },
        { name: "Seligman", coords: [35.3256, -112.8757] },
        { name: "Kingman", coords: [35.1894, -114.0530] }
      ]
    },
    {
      id: 6,
      dates: "13-14 mai",
      dayLabel: "J8-9",
      title: "Santa Barbara",
      desc: "Pause californienne en bord de mer : plage, boutiques, restaurants et randonnée.",
      coords: [34.418322306321, -119.671333115395],
      driveHours: 4.3667,
      driveLabel: "≈ 4h20",
      hotel: {
        city: "Santa Barbara",
        checkin: "13 mai",
        checkout: "15 mai",
        nights: 2,
        name: "Pacific Crest Hotel",
        address: "433 Corona Del Mar Drive, East Beach, Santa Barbara, CA 93103, États-Unis",
        parking: "gratuit",
        mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=34.418322306321%2C-119.671333115395&travelmode=driving",
        url: "https://www.booking.com/hotel/us/pacific-crest-santa-barbara.fr.html",
        urlLabel: "Booking.com",
        booked: true,
        paid: true,
        price: { amount: 694.88, currency: "EUR" }
      }
    },
    {
      id: 7,
      dates: "15 mai",
      dayLabel: "J10",
      title: "Big Sur → Seaside",
      desc: "Côte spectaculaire le long de la Highway 1, nuit à Seaside près de Monterey.",
      coords: [36.605321651607, -121.832903484736],
      driveHours: 5.3333,
      driveLabel: "≈ 5h20 via Highway 1",
      hotel: {
        city: "Seaside",
        checkin: "15 mai",
        checkout: "16 mai",
        nights: 1,
        name: "Family Friendly Home",
        address: "1361 Darwin Street, Seaside, CA 93955, États-Unis",
        parking: "gratuit",
        mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=36.605321651607%2C-121.832903484736&travelmode=driving",
        url: "https://www.booking.com/hotel/us/family-friendly-home-sleeps-6-and-babies.fr.html",
        urlLabel: "Booking.com",
        price: { amount: 310.78, currency: "USD" }
      },
      waypoints: [
        { name: "Highway 1 (Big Sur)", desc: "Route côtière", coords: [36.2704, -121.8081] }
      ]
    },
    {
      id: 8,
      dates: "16-18 mai",
      dayLabel: "J11-13",
      title: "San Francisco",
      desc: "Golden Gate, quartiers emblématiques, baie de SF.",
      coords: [37.7336708, -122.4434874],
      driveHours: 2.2812,
      driveLabel: "≈ 2h15",
      hotel: {
        city: "San Francisco",
        checkin: "16 mai",
        checkout: "19 mai",
        nights: 3,
        name: "Airbnb",
        address: "63 Melrose Avenue, San Francisco, Californie 94131, États-Unis",
        parking: "gratuit",
        mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.7336708%2C-122.4434874&travelmode=driving",
        url: "https://www.airbnb.fr/rooms/656784926356865918",
        urlLabel: "Airbnb",
        price: { amount: 853.52, currency: "EUR" }
      }
    },
    {
      id: 9,
      dates: "19-22 mai",
      dayLabel: "J14-17",
      title: "Los Angeles (retour)",
      desc: "Retour à Los Angeles, fin du roadtrip le 22 au soir (vol à 20h55).",
      coords: [33.989711675788, -118.432573992029],
      driveHours: 7.2003,
      driveLabel: "≈ 7h10",
      hotel: {
        city: "Los Angeles",
        checkin: "19 mai",
        checkout: "22 mai",
        nights: 3,
        name: "Maison de vacances",
        address: "4341 Beethoven Street, Los Angeles, CA 90066, États-Unis",
        parking: "gratuit",
        mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=33.989711675788%2C-118.432573992029&travelmode=driving",
        url: "https://www.booking.com/hotel/us/casa-de-la-playa-los-angeles.fr.html",
        urlLabel: "Booking.com",
        price: { amount: 868.42, currency: "USD" }
      }
    }
  ]
};
