// Every FAQ that was already in the code (faq.items in language.js, English and
// Malay, plus faqStructuredItems in seo/content.js), merged so each question
// appears once. Wording is tidied but the meaning is unchanged.
// The pool question is kept as the owner wrote it; see the note on that item.

export const SITE_FAQ = [
  {
    id: "near-beach",
    q: {
      en: "Are these homestays near Pantai Teluk Batik?",
      bm: "Adakah homestay ini dekat Pantai Teluk Batik?",
    },
    a: {
      en: "Yes. Both houses suit guests who want to stay around Teluk Batik and Lumut. They are not on the beachfront.",
      bm: "Ya. Kedua-dua homestay sesuai untuk pengunjung yang mahu menginap di kawasan Teluk Batik dan Lumut. Ia bukan di tepi pantai.",
    },
  },
  {
    id: "families",
    q: {
      en: "Are the homestays suitable for a family trip to Pantai Teluk Batik?",
      bm: "Adakah homestay ini sesuai untuk trip keluarga ke Pantai Teluk Batik?",
    },
    a: {
      en: "Yes. Both houses are set up for families, with a living room, bedrooms, free parking and easy access to Teluk Batik and Lumut.",
      bm: "Ya. Kedua-dua homestay direka untuk penginapan keluarga dengan ruang tamu, bilik tidur, parking percuma, dan akses mudah ke kawasan Teluk Batik dan Lumut.",
    },
  },
  {
    id: "availability",
    q: {
      en: "How do I check available dates and book?",
      bm: "Bagaimana cara semak tarikh kosong dan buat tempahan?",
    },
    a: {
      en: "Check the availability calendar on each house page. Red dates are taken. Then send your dates on WhatsApp and we confirm the booking.",
      bm: "Semak kalendar ketersediaan pada halaman setiap homestay. Tarikh merah sudah ditempah. Kemudian hantar tarikh anda melalui WhatsApp untuk pengesahan tempahan.",
    },
  },
  {
    id: "book-online",
    q: {
      en: "Can I book directly online?",
      bm: "Boleh tempah terus secara online?",
    },
    a: {
      en: "Bookings are made on WhatsApp after you check the dates. Your stay is booked once we reply to confirm.",
      bm: "Tempahan dibuat melalui WhatsApp selepas anda semak tarikh. Tempahan sah selepas kami membalas untuk mengesahkan.",
    },
  },
  {
    id: "attractions",
    q: {
      en: "Is it a good base for Marina Island, the ferry to Pulau Pangkor and Bukit 300?",
      bm: "Sesuai tak homestay ini untuk ke Marina Island, laluan Pulau Pangkor dan Bukit 300?",
    },
    a: {
      en: "Yes. Both houses are a practical base for these places around Lumut, including a night before or after a trip to Pangkor.",
      bm: "Ya. Kedua-dua homestay sesuai dijadikan tempat penginapan untuk tarikan sekitar Lumut, termasuk bermalam sebelum atau selepas perjalanan ke Pangkor.",
    },
  },
  {
    id: "bbq",
    q: {
      en: "Which house is best if we want a BBQ?",
      bm: "Homestay mana sesuai untuk tetamu yang mahu ruang BBQ?",
    },
    a: {
      en: "Homestay Lekir Tanjung Kepah. It has more outdoor space, suited to a small BBQ.",
      bm: "Homestay Lekir Tanjung Kepah mempunyai ruang yang lebih luas dan sesuai untuk BBQ berskala kecil.",
    },
  },
  {
    id: "tldm",
    q: {
      en: "Is the location practical for TLDM Lumut and Bukit 300?",
      bm: "Adakah lokasi ini praktikal untuk urusan sekitar TLDM Lumut dan Bukit 300?",
    },
    a: {
      en: "Yes. Both houses are in the Lumut and Manjung area, practical for visits around TLDM Lumut and for walks at Bukit 300.",
      bm: "Ya. Kedua-dua homestay berada dalam kawasan Lumut/Manjung yang praktikal untuk urusan sekitar TLDM Lumut serta aktiviti di Bukit 300.",
    },
  },
  {
    // OWNER TO CONFIRM: does either house have a pool? If not, change the
    // answer to a clear "No". Kept close to the original wording until then.
    id: "pool",
    q: {
      en: "Do you have a Teluk Batik homestay with a pool?",
      bm: "Ada homestay Teluk Batik dengan kolam?",
    },
    a: {
      en: "Our two houses focus on comfortable stays near the beach. Message us on WhatsApp for current options.",
      bm: "Buat masa ini kami fokus pada penginapan selesa berhampiran pantai. Hubungi kami melalui WhatsApp untuk pilihan semasa.",
    },
  },
];

export function faqSchemaItems(language = "en") {
  return SITE_FAQ.map((item) => ({ question: item.q[language], answer: item.a[language] }));
}
