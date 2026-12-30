(function () {
  const steps = TRIP.steps;

  function formatHours(hours) {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return m > 0 ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
  }

  function formatPrice(amount, currency) {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency,
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2
    }).format(amount);
  }

  function buildPlanText() {
    const lines = [];
    const totalDrive = steps.reduce((sum, s) => sum + (s.driveHours || 0), 0);
    const totalNights = steps.reduce((sum, s) => sum + (s.hotel ? s.hotel.nights : 0), 0);
    const hotelTotals = {};
    const hotelsWithoutPrice = [];

    lines.push(`🇺🇸 ${TRIP.title.toUpperCase()}`);
    lines.push(TRIP.subtitle);
    if (TRIP.returnFlight) lines.push(`✈️ Vol retour : ${TRIP.returnFlight}`);
    lines.push("");

    steps.forEach((step, idx) => {
      if (idx > 0) {
        lines.push(`🚗 ${step.driveLabel}`);
        lines.push("");
      }
      lines.push(`📍 ${idx + 1}. ${step.title.toUpperCase()} — ${step.dates} (${step.dayLabel})`);
      lines.push(step.desc);
      if (step.waypoints) {
        const stops = step.waypoints.map((wp) => (wp.desc ? `${wp.name} (${wp.desc})` : wp.name));
        lines.push(`↳ Arrêts : ${stops.join(", ")}`);
      }
      if (step.hotel) {
        const n = step.hotel.nights;
        const details = [
          step.hotel.name,
          step.hotel.price
            ? `${formatPrice(step.hotel.price.amount, step.hotel.price.currency)} total séjour`
            : "prix à renseigner",
          step.hotel.booked ? "réservation confirmée" : "",
        ].filter(Boolean);
        const reservation = details.length ? ` · ${details.join(" · ")}` : "";
        lines.push(`🏨 ${step.hotel.city} : nuits du ${step.hotel.checkin} au ${step.hotel.checkout} (${n} nuit${n > 1 ? "s" : ""})${reservation}`);
        if (step.hotel.address) lines.push(`↳ Adresse : ${step.hotel.address}`);
        if (step.hotel.url) lines.push(`↳ ${step.hotel.url}`);
        if (step.hotel.mapsUrl) lines.push(`↳ Itinéraire : ${step.hotel.mapsUrl}`);
        if (step.hotel.phone) lines.push(`↳ Téléphone : ${step.hotel.phone} (tel:${step.hotel.phone.replace(/[^\d+]/g, "")})`);
        if (step.hotel.price) {
          const { amount, currency } = step.hotel.price;
          hotelTotals[currency] = (hotelTotals[currency] || 0) + amount;
        } else {
          hotelsWithoutPrice.push(step.hotel.name || step.hotel.city);
        }
      }
      lines.push("");
    });

    lines.push("— RÉCAP —");
    lines.push(`🚗 Route totale : ≈ ${formatHours(totalDrive)} (hors pauses et visites)`);
    lines.push(`🏨 ${totalNights} nuits d'hôtel : ${steps.filter((s) => s.hotel).map((s) => `${s.hotel.city} ${s.hotel.nights}`).join(" · ")}`);
    const hotelTotalLabel = Object.entries(hotelTotals)
      .map(([currency, amount]) => formatPrice(amount, currency))
      .join(" + ");
    lines.push(`💰 Budget hébergements (tarifs renseignés) : ${hotelTotalLabel}`);
    if (hotelsWithoutPrice.length) {
      lines.push(`↳ Tarifs à renseigner : ${hotelsWithoutPrice.join(", ")}`);
    }

    return lines.join("\n");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("visible"), 2200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    if (!ok) throw new Error("copy failed");
  }

  document.getElementById("export-copy").addEventListener("click", async () => {
    try {
      await copyText(buildPlanText());
      showToast("✅ Plan copié dans le presse-papiers");
    } catch (e) {
      showToast("❌ Copie impossible, réessaie");
    }
  });

  document.getElementById("export-whatsapp").addEventListener("click", () => {
    const url = `https://wa.me/?text=${encodeURIComponent(buildPlanText())}`;
    window.open(url, "_blank", "noopener");
  });
})();
