(function () {
  const steps = TRIP.steps;

  function formatHours(hours) {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return m > 0 ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
  }

  function buildPlanText() {
    const lines = [];
    const totalDrive = steps.reduce((sum, s) => sum + (s.driveHours || 0), 0);
    const totalNights = steps.reduce((sum, s) => sum + (s.hotel ? s.hotel.nights : 0), 0);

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
        lines.push(`🏨 ${step.hotel.city} : nuits du ${step.hotel.checkin} au ${step.hotel.checkout} (${n} nuit${n > 1 ? "s" : ""})`);
      }
      lines.push("");
    });

    lines.push("— RÉCAP —");
    lines.push(`🚗 Route totale : ≈ ${formatHours(totalDrive)} (hors pauses et visites)`);
    lines.push(`🏨 ${totalNights} nuits d'hôtel : ${steps.filter((s) => s.hotel).map((s) => `${s.hotel.city} ${s.hotel.nights}`).join(" · ")}`);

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
