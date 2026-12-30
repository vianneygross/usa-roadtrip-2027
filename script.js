(function () {
  const steps = TRIP.steps;

  document.getElementById("trip-subtitle").textContent = TRIP.subtitle;

  // --- Stats header ---
  const totalDrive = steps.reduce((sum, s) => sum + (s.driveHours || 0), 0);
  const h = Math.floor(totalDrive);
  const m = Math.round((totalDrive - h) * 60);
  const totalDriveLabel = m > 0 ? `≈ ${h}h${m.toString().padStart(2, "0")}` : `≈ ${h}h`;

  document.getElementById("header-stats").innerHTML = `
    <span class="stat-pill">📍 ${steps.length} étapes</span>
    <span class="stat-pill">🚗 ${totalDriveLabel} de route</span>
    <span class="stat-pill">🗓️ ${TRIP.totalDays} jours</span>
  `;

  // --- Map init ---
  const map = L.map("map", { scrollWheelZoom: true, attributionControl: false }).setView([37, -116], 5);

  L.control.attribution({ position: "bottomright" }).addTo(map);

  const darkMapAttribution = "Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors, and the GIS user community";
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 19,
    attribution: darkMapAttribution
  }).addTo(map);
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 19,
    attribution: darkMapAttribution
  }).addTo(map);

  const markers = [];
  const latlngsForBounds = [];

  function numberedIcon(n) {
    return L.divIcon({
      className: "",
      html: `<div class="marker-num">${n}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14]
    });
  }

  function waypointIcon() {
    return L.divIcon({
      className: "",
      html: `<div class="waypoint-dot"></div>`,
      iconSize: [10, 10],
      iconAnchor: [5, 5]
    });
  }

  // Ordre des points pour le tracé réel (inclut les arrêts Route 66)
  const routeCoords = [];
  steps.forEach((step) => {
    if (step.waypoints) {
      step.waypoints.forEach((wp) => routeCoords.push(wp.coords));
    }
    routeCoords.push(step.coords);
  });

  // Trace le vrai itinéraire routier via OSRM (service de démo public, gratuit, sans clé API)
  // Repli en ligne droite pointillée si une portion échoue.
  async function drawRoadRoute() {
    for (let i = 0; i < routeCoords.length - 1; i++) {
      const start = routeCoords[i];
      const end = routeCoords[i + 1];
      const fallback = () =>
        L.polyline([start, end], {
          color: "#ff7a45",
          weight: 3,
          dashArray: "8 6",
          opacity: 0.6
        }).addTo(map);

      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        const json = await res.json();
        if (json.code === "Ok" && json.routes && json.routes[0]) {
          const latlngs = json.routes[0].geometry.coordinates.map((c) => [c[1], c[0]]);
          L.polyline(latlngs, { color: "#ff7a45", weight: 4, opacity: 0.85 }).addTo(map);
        } else {
          fallback();
        }
      } catch (e) {
        fallback();
      }
    }
  }

  drawRoadRoute();

  function hotelCard(step) {
    if (!step.hotel) return "";
    const hotel = step.hotel;
    const nights = `${hotel.nights} nuit${hotel.nights === 1 ? "" : "s"}`;
    const price = hotel.price
      ? formatPrice(hotel.price.amount, hotel.price.currency)
      : "Prix à renseigner";
    const reservationStatus = hotel.paid ? "Payé" : hotel.booked ? "Réservé" : "";
    const actions = [];
    if (hotel.url) {
      const label = hotel.urlLabel || "Site de l'hôtel";
      actions.push(`<a class="hotel-action hotel-action--primary" href="${hotel.url}" target="_blank" rel="noopener noreferrer">↗ ${label}</a>`);
    }
    if (hotel.mapsUrl) {
      actions.push(`<a class="hotel-action" href="${hotel.mapsUrl}" target="_blank" rel="noopener noreferrer">📍 Itinéraire</a>`);
    }

    return `
      <section class="hotel-details">
        <div class="hotel-heading">
          <div class="hotel-heading-copy">
            <h3 class="hotel-name">${hotel.name || hotel.city}</h3>
            <p class="hotel-dates">${hotel.checkin} → ${hotel.checkout} · ${nights}</p>
          </div>
          ${reservationStatus ? `<span class="hotel-booked">${reservationStatus}</span>` : ""}
        </div>
        ${hotel.address ? `<p class="hotel-address">📍 ${hotel.address}</p>` : ""}
        ${hotel.parking ? `<p class="hotel-parking">🅿️ Parking : ${hotel.parking}</p>` : ""}
        <div class="hotel-price">
          <span>Prix total du séjour</span>
          <strong>${price}</strong>
        </div>
        ${actions.length ? `<div class="hotel-actions">${actions.join("")}</div>` : ""}
      </section>
    `;
  }

  function formatPrice(amount, currency) {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency,
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2
    }).format(amount);
  }

  function budgetSummary() {
    const totals = {};
    const missingPrices = [];
    steps.forEach((step) => {
      if (!step.hotel) return;
      if (!step.hotel.price) {
        missingPrices.push(step.hotel.name || step.hotel.city);
        return;
      }
      const { amount, currency } = step.hotel.price;
      totals[currency] = (totals[currency] || 0) + amount;
    });

    const totalLabel = Object.entries(totals)
      .map(([currency, amount]) => formatPrice(amount, currency))
      .join(" + ");
    const totalEur = (totals.EUR || 0) + (totals.USD || 0) / TRIP.currencyConversion.usdPerEur;
    const perPersonEur = totalEur / TRIP.travelers;
    const rateLabel = new Intl.NumberFormat("fr-FR", {
      minimumFractionDigits: 4,
      maximumFractionDigits: 4
    }).format(TRIP.currencyConversion.usdPerEur);
    const totalTitle = missingPrices.length ? "Sous-total estimé en euros" : "Total estimé en euros";
    const missingLabel = missingPrices.length
      ? `<p class="budget-missing">À renseigner : ${missingPrices.join(", ")}</p>`
      : "";

    return `
      <section class="budget-summary" aria-label="Budget des hébergements">
        <h2>Budget hébergements</h2>
        <p class="budget-source">Sous-totaux : <strong>${totalLabel}</strong></p>
        <div class="budget-total">
          <span>${totalTitle}</span>
          <strong>${formatPrice(totalEur, "EUR")}</strong>
        </div>
        <p class="budget-per-person">Par personne (÷ ${TRIP.travelers}) <strong>${formatPrice(perPersonEur, "EUR")}</strong></p>
        <p class="budget-rate">Taux ${TRIP.currencyConversion.source} du ${TRIP.currencyConversion.date} : 1 € = ${rateLabel} $US</p>
        ${missingLabel}
      </section>
    `;
  }

  steps.forEach((step, idx) => {
    const marker = L.marker(step.coords, { icon: numberedIcon(idx + 1) }).addTo(map);
    markers.push(marker);
    latlngsForBounds.push(step.coords);

    // Arrêts intermédiaires (petits points), si présents
    if (step.waypoints) {
      step.waypoints.forEach((wp) => {
        L.marker(wp.coords, { icon: waypointIcon() }).addTo(map);
        latlngsForBounds.push(wp.coords);
      });
    }
  });

  map.fitBounds(L.latLngBounds(latlngsForBounds), { padding: [40, 40] });
  setTimeout(() => map.invalidateSize(), 200);

  // --- Timeline sidebar ---
  const timelineEl = document.getElementById("timeline");
  let html = "";

  steps.forEach((step, idx) => {
    if (idx > 0) {
      html += `
        <div class="step-connector">
          <span class="drive-badge">🚗 ${step.driveLabel}</span>
        </div>
      `;
    }
    html += `
      <div class="step-card" data-idx="${idx}">
        <div class="step-card-top">
          <div class="step-badge">${idx + 1}</div>
          <div class="step-titles">
            <div class="step-date">${step.dates} · ${step.dayLabel}</div>
            <div class="step-title">${step.title}</div>
          </div>
        </div>
        <p class="step-desc">${step.desc}</p>
        ${hotelCard(step)}
      </div>
    `;
  });

  timelineEl.innerHTML = html;
  timelineEl.insertAdjacentHTML("afterbegin", budgetSummary());

  const cards = Array.from(timelineEl.querySelectorAll(".step-card"));
  timelineEl.querySelectorAll(".hotel-action").forEach((link) => {
    link.addEventListener("click", (event) => event.stopPropagation());
  });

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const idx = parseInt(card.dataset.idx, 10);
      cards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      map.flyTo(steps[idx].coords, 8, { duration: 0.8 });
      if (!isDesktop()) closeDrawer();
    });
  });

  // Sync map marker click -> highlight card (desktop only, sidebar toujours visible)
  const isDesktop = () => window.matchMedia("(min-width: 821px)").matches;

  markers.forEach((marker, idx) => {
    marker.on("click", (e) => {
      if (e.originalEvent) e.originalEvent.stopPropagation();
      cards.forEach((c) => c.classList.remove("active"));
      cards[idx].classList.add("active");
      if (isDesktop()) {
        cards[idx].scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (drawer.classList.contains("expanded")) {
        centerCardInTimeline(cards[idx]);
      } else {
        drawer.addEventListener("transitionend", () => centerCardInTimeline(cards[idx]), { once: true });
        openDrawer();
      }
    });
  });

  // --- Tiroir dépliable (footer) ---
  const drawer = document.getElementById("timeline-drawer");
  const drawerToggle = document.getElementById("drawer-toggle");

  function centerCardInTimeline(card) {
    const timelineBounds = timelineEl.getBoundingClientRect();
    const cardBounds = card.getBoundingClientRect();
    const targetTop =
      timelineEl.scrollTop +
      cardBounds.top -
      timelineBounds.top -
      (timelineEl.clientHeight - cardBounds.height) / 2;
    timelineEl.scrollTo({ top: targetTop, behavior: "smooth" });
  }

  function openDrawer() {
    drawer.classList.add("expanded");
    drawerToggle.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    drawer.classList.remove("expanded");
    drawer.style.maxHeight = "";
    drawerToggle.setAttribute("aria-expanded", "false");
  }

  drawerToggle.addEventListener("click", () => {
    if (drawer.classList.contains("expanded")) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  // Ferme le tiroir si on clique ailleurs (ex: sur la carte)
  document.addEventListener("click", (e) => {
    if (drawer.classList.contains("expanded") && !drawer.contains(e.target)) {
      closeDrawer();
    }
  });
})();
