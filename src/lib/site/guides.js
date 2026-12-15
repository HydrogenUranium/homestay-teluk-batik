// Local guide cards and checked facts. Facts were checked on 15 Dec 2026 against
// the sources listed with each guide. Anything not confirmed is left out.
// Photos: Wikimedia Commons (licence and author below) or supplied by the owner.

export const GUIDES_CHECKED_ON = "2026-12-15";

export const GUIDE_CARDS = [
  {
    slug: "teluk-batik",
    name: "Pantai Teluk Batik",
    photo: {
      src: "/images/guides/guide-teluk-batik.jpg",
      alt: "Pantai Teluk Batik at sunset",
      credit: "Ryan Albrey, CC BY 2.0",
      source: "https://commons.wikimedia.org/wiki/File:Pantai_Teluk_Batik_-_Perak,_Malaysia.jpg",
    },
    tag: { en: "Beach", bm: "Pantai" },
    fact: { en: "Free entry", bm: "Masuk percuma" },
    factNote: { en: "Toilets, showers, food stalls", bm: "Tandas, bilik mandi, gerai makan" },
    blurb: {
      en: "Calm family beach, about 10 min from Lumut town. Busy at weekends.",
      bm: "Pantai keluarga yang tenang, kira-kira 10 minit dari bandar Lumut. Sesak pada hujung minggu.",
    },
    facts: [
      { en: "Entry to the beach is free.", bm: "Masuk ke pantai adalah percuma." },
      {
        en: "Public toilets, showers and food stalls are along the beach.",
        bm: "Tandas awam, bilik mandi dan gerai makan ada di sepanjang pantai.",
      },
      { en: "It gets busy at weekends and in school holidays.", bm: "Pantai sesak pada hujung minggu dan cuti sekolah." },
    ],
    sources: [
      { name: "Bagasi.my, 11 Tempat Menarik di Lumut (15 Jun 2026)", url: "https://bagasi.my/tempat-menarik-di-lumut/" },
      { name: "Malaysia Traveller, Teluk Batik Beach", url: "https://www.malaysia-traveller.com/teluk-batik-beach.html" },
    ],
  },
  {
    slug: "pulau-pangkor-route",
    name: { en: "Ferry to Pulau Pangkor", bm: "Feri ke Pulau Pangkor" },
    photo: {
      src: "/images/guides/guide-pangkor-jetty.jpg",
      alt: "Pangkor Island ferry jetty",
      credit: "Michael, public domain",
      source: "https://commons.wikimedia.org/wiki/File:Pangkor_Island_Jetty.jpg",
    },
    tag: { en: "Island day trip", bm: "Trip sehari ke pulau" },
    fact: { en: "RM21.60", bm: "RM21.60" },
    factNote: { en: "Adult return ticket", bm: "Tiket dewasa pergi balik" },
    blurb: {
      en: "First boat 7.15 am from Lumut Jetty or Marina Island. Last boat back 6.15 pm from Pangkor to Lumut.",
      bm: "Bot pertama 7.15 pagi dari Jeti Lumut atau Marina Island. Bot terakhir pulang 6.15 petang dari Pangkor ke Lumut.",
    },
    facts: [
      {
        en: "Adult return ticket RM21.60 (includes RM1.60 fuel charge). Child return RM11.80. Return tickets only.",
        bm: "Tiket dewasa pergi balik RM21.60 (termasuk caj bahan api RM1.60). Kanak-kanak RM11.80. Tiket pergi balik sahaja.",
      },
      {
        en: "From Lumut Jetty: about 20 minutes, 8 boats a day, 7.15 am to 7 pm.",
        bm: "Dari Jeti Lumut: kira-kira 20 minit, 8 bot sehari, 7.15 pagi hingga 7 malam.",
      },
      {
        en: "From Marina Island: about 10 minutes, 9 boats a day, 7.15 am to 7.15 pm.",
        bm: "Dari Marina Island: kira-kira 10 minit, 9 bot sehari, 7.15 pagi hingga 7.15 malam.",
      },
      {
        en: "Last boats back from Pangkor: 6.15 pm to Lumut, 6.45 pm to Marina Island.",
        bm: "Bot terakhir dari Pangkor: 6.15 petang ke Lumut, 6.45 petang ke Marina Island.",
      },
    ],
    sources: [{ name: "We Go With Anuar, Pangkor Island Ferry (checked May 2026)", url: "https://www.wegowithanuar.com/destinations-in-malaysia/pangkor-island/pangkor-island-ferry/" }],
  },
  {
    slug: "bukit-300-lumut",
    name: "Bukit 300",
    photo: null,
    tag: { en: "Morning hike", bm: "Mendaki waktu pagi" },
    fact: { en: "5.3 km", bm: "5.3 km" },
    factNote: { en: "Loop, about 2 hours", bm: "Laluan bulat, kira-kira 2 jam" },
    blurb: {
      en: "Moderate climb with ropes on steep parts. Start before 8 am.",
      bm: "Pendakian sederhana dengan tali di bahagian curam. Mula sebelum 8 pagi.",
    },
    facts: [
      {
        en: "A 5.3 km loop to the 322 m top, about 2 hours.",
        bm: "Laluan bulat 5.3 km ke puncak 322 m, kira-kira 2 jam.",
      },
      {
        en: "The trail starts near Teluk Batik Resort. Resort parking costs RM5.",
        bm: "Laluan bermula berhampiran Teluk Batik Resort. Parking resort RM5.",
      },
      {
        en: "Steep parts have ropes. Go early, before the heat.",
        bm: "Bahagian curam ada tali. Pergi awal sebelum panas.",
      },
    ],
    sources: [{ name: "Malaysia Vacation Guide, Bukit 300 (no date)", url: "https://www.malaysiavacationguide.com/bukit-300.html" }],
  },
  {
    slug: "tldm-lumut",
    name: { en: "Lumut Waterfront", bm: "Lumut Waterfront" },
    photo: {
      src: "/images/guides/guide-lumut-waterfront.jpg",
      alt: "Boats moored along the Lumut waterfront",
      credit: "Ahmad Saiful Bahri, CC BY 3.0",
      source: "https://commons.wikimedia.org/wiki/File:Lumut,_Perak,_Malaysia_-_panoramio.jpg",
    },
    tag: { en: "Sunset and food", bm: "Senja dan makanan" },
    fact: { en: "Free", bm: "Percuma" },
    factNote: { en: "Seaside walk, food stalls", bm: "Siar kaki tepi laut, gerai makan" },
    blurb: {
      en: "Best in the late afternoon, near the ferry jetty.",
      bm: "Paling seronok lewat petang, berhampiran jeti feri.",
    },
    facts: [
      {
        en: "The seaside walk in Lumut town is free and close to the ferry jetty.",
        bm: "Siar kaki tepi laut di bandar Lumut adalah percuma dan dekat dengan jeti feri.",
      },
      {
        en: "The RAHMAT Maritime Museum is reported to be closed for good.",
        bm: "Muzium Maritim RAHMAT dilaporkan telah ditutup.",
      },
      {
        en: "Navy (TLDM) areas are restricted. Visit only places open to the public.",
        bm: "Kawasan TLDM adalah kawasan larangan. Lawati tempat yang dibuka kepada orang awam sahaja.",
      },
    ],
    sources: [
      {
        name: "Tripadvisor, The RAHMAT Maritime Museum",
        url: "https://www.tripadvisor.com/Attraction_Review-g298299-d3164041-Reviews-The_RAHMAT_Maritime_Museum-Lumut_Manjung_District_Perak.html",
      },
    ],
  },
  {
    slug: "marina-island",
    name: "Marina Island",
    photo: {
      src: "/images/guides/guide-marina-island.jpg",
      alt: "Palm trees, a pool and the water at Marina Island",
      credit: { en: "supplied by the owner", bm: "dibekalkan oleh pemilik" },
      source: null,
    },
    tag: { en: "Short evening walk", bm: "Jalan-jalan petang" },
    fact: { en: "Free", bm: "Percuma" },
    factNote: { en: "Open seafront areas", bm: "Kawasan tepi laut terbuka" },
    blurb: {
      en: "The quickest ferry point to Pangkor, about 10 min across.",
      bm: "Titik feri paling cepat ke Pangkor, kira-kira 10 minit menyeberang.",
    },
    facts: [
      {
        en: "Ferries to Pangkor take about 10 minutes, 9 boats a day, 7.15 am to 7.15 pm.",
        bm: "Feri ke Pangkor mengambil kira-kira 10 minit, 9 bot sehari, 7.15 pagi hingga 7.15 malam.",
      },
      {
        en: "Last boat back from Pangkor to Marina Island is at 6.45 pm.",
        bm: "Bot terakhir dari Pangkor ke Marina Island pada 6.45 petang.",
      },
    ],
    sources: [{ name: "We Go With Anuar, Pangkor Island Ferry (checked May 2026)", url: "https://www.wegowithanuar.com/destinations-in-malaysia/pangkor-island/pangkor-island-ferry/" }],
  },
  {
    slug: "lumut-bay-waterpark",
    name: "Lumut Bay Waterpark",
    photo: {
      src: "/images/guides/guide-lumut-bay-waterpark.jpg",
      alt: "Water slides and the big inflatable pool at Lumut Bay Waterpark",
      credit: { en: "supplied by the owner", bm: "dibekalkan oleh pemilik" },
      source: null,
    },
    tag: { en: "Family fun", bm: "Seronok sekeluarga" },
    fact: { en: "From 10 am", bm: "Dari 10 pagi" },
    factNote: { en: "Weekends and holidays, to 9 pm", bm: "Hujung minggu dan cuti, hingga 9 malam" },
    blurb: {
      en: "Water slides and a big inflatable pool on Jalan Teluk Batik. Weekdays 3 to 9 pm, closed Tuesdays outside school holidays. No outside food.",
      bm: "Gelongsor air dan kolam kembung besar di Jalan Teluk Batik. Hari biasa 3 hingga 9 malam, tutup hari Selasa kecuali cuti sekolah. Makanan luar tidak dibenarkan.",
    },
    facts: [
      {
        en: "Weekdays 3 pm to 9 pm. Closed on Tuesdays, except in school holidays.",
        bm: "Hari biasa 3 petang hingga 9 malam. Tutup hari Selasa, kecuali cuti sekolah.",
      },
      {
        en: "Weekends, school holidays and public holidays 10 am to 9 pm.",
        bm: "Hujung minggu, cuti sekolah dan cuti umum 10 pagi hingga 9 malam.",
      },
      {
        en: "No outside food or drink. Lockers and tubes can be rented.",
        bm: "Makanan dan minuman luar tidak dibenarkan. Loker dan tiub boleh disewa.",
      },
      {
        en: "Children aged 12 and under must come with someone aged 18 or over.",
        bm: "Kanak-kanak berumur 12 tahun ke bawah mesti ditemani orang berumur 18 tahun ke atas.",
      },
      {
        en: "Address: Jalan Teluk Batik, 32200 Lumut, Perak. Ticket prices are on Ticket2u.",
        bm: "Alamat: Jalan Teluk Batik, 32200 Lumut, Perak. Harga tiket ada di Ticket2u.",
      },
    ],
    sources: [
      { name: "Opening hours sign at the park, photographed by the owner", url: null },
      { name: "Ticket2u event page, read 15 Dec 2026", url: "https://www.ticket2u.com.my/event/48439/lumut-bay-waterpark" },
    ],
  },
];

export function pick(value, language) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[language] ?? value.en ?? "";
}

export function getGuideCard(slug) {
  return GUIDE_CARDS.find((card) => card.slug === slug);
}
