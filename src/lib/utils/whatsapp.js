// WhatsApp enquiries are always written in Malay, whatever language the
// visitor has chosen on the site (owner's request, 15 Dec 2026).

const DEFAULT_NUMBER = "60195100510";

function whatsappNumber() {
  const url = process.env.NEXT_PUBLIC_WHATSAPP_URL || "";
  const digits = url.replace(/\D/g, "");
  return digits || DEFAULT_NUMBER;
}

function formatMalayDate(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("ms-MY", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function buildWhatsappEnquiryUrl({ homestayName, checkIn, checkOut, guests } = {}) {
  let text = "Salam, saya ingin bertanya tentang homestay di Teluk Batik.";
  if (homestayName && checkIn && checkOut) {
    const nights = Math.round((new Date(checkOut) - new Date(checkIn)) / 864e5);
    text =
      `Salam, saya ingin menginap di ${homestayName} dari ${formatMalayDate(checkIn)} ` +
      `hingga ${formatMalayDate(checkOut)} (${nights} malam)` +
      (guests ? `, ${guests} orang` : "") +
      ". Adakah tarikh ini masih kosong?";
  }
  return `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(text)}`;
}
