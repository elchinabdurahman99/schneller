export const staticServices = {
  de: [
    {
      _id: "s1",
      title: "Rohrverstopfung beheben",
      description:
        "Professionelle Beseitigung von Verstopfungen und Undichtigkeiten in allen Rohrleitungen. Wir setzen modernste Technik ein — schnell, sauber, zuverlässig.",
      icon: "Pipe",
      order: 1,
    },
    {
      _id: "s2",
      title: "Sanitärinstallation",
      description:
        "Installation und Reparatur aller Sanitäranlagen — Duschen, Badewannen, Waschmaschinenanschlüsse und mehr. Fachmännisch und termingerecht.",
      icon: "Wrench",
      order: 2,
    },
    {
      _id: "s3",
      title: "Heizung & Kesselinstallation",
      description:
        "Einbau, Wartung und Reparatur von Heizungsanlagen und Kesseln. Für warme Räume — auch im Notfall rund um die Uhr erreichbar.",
      icon: "Flame",
      order: 3,
    },
    {
      _id: "s4",
      title: "Hochdruckreinigung",
      description:
        "Druckspülung des Abwassersystems, Fett- und Sandabscheider-Reinigung. Mit Kamerainspektion bis 20 m für präzise Diagnose.",
      icon: "Drop",
      order: 4,
    },
  ],
  en: [
    {
      _id: "s1",
      title: "Drain Blockage Removal",
      description:
        "Professional removal of blockages and leaks in all pipelines. We use state-of-the-art technology — fast, clean, and reliable.",
      icon: "Pipe",
      order: 1,
    },
    {
      _id: "s2",
      title: "Plumbing Installation",
      description:
        "Installation and repair of all sanitary facilities — showers, bathtubs, washing machine connections and more. Professional and on schedule.",
      icon: "Wrench",
      order: 2,
    },
    {
      _id: "s3",
      title: "Heating & Boiler Installation",
      description:
        "Installation, maintenance and repair of heating systems and boilers. For warm rooms — available around the clock even in emergencies.",
      icon: "Flame",
      order: 3,
    },
    {
      _id: "s4",
      title: "High-Pressure Cleaning",
      description:
        "Pressure flushing of the wastewater system, grease and sand trap cleaning. With camera inspection up to 20m for precise diagnosis.",
      icon: "Drop",
      order: 4,
    },
  ],
};

export const staticTestimonials = [
  {
    _id: "t1",
    name: "Aloïsia Schmitt",
    role: "Lehrerin / Teacher",
    rating: 5,
    textDe:
      "Die Heizungsreparatur wurde schnell und professionell durchgeführt. Das Team war pünktlich, ordentlich und hat alles sauber hinterlassen. Sehr empfehlenswert!",
    textEn:
      "The heating repair was carried out quickly and professionally. The team was punctual, tidy and left everything clean. Highly recommended!",
    approved: true,
  },
  {
    _id: "t2",
    name: "Engelbert Hall",
    role: "Vertriebsleiter / Sales Manager",
    rating: 5,
    textDe:
      "Rohr verstopft am Sonntagnacht — Schnellerklempner war innerhalb von 45 Minuten da. Blitzschnelle Entstopfung, fairer Preis. Besser geht nicht!",
    textEn:
      "Pipe blocked on Sunday night — Schnellerklempner was there within 45 minutes. Lightning-fast unblocking, fair price. It doesn't get better than this!",
    approved: true,
  },
  {
    _id: "t3",
    name: "Heinrich Böhm",
    role: "Buchhalter / Accountant",
    rating: 5,
    textDe:
      "Kesselinstallation top gemacht! Der Techniker hat alles gründlich erklärt und geprüft. Endlich eine Firma, der man vertrauen kann. Volle 5 Sterne.",
    textEn:
      "Boiler installation done perfectly! The technician explained and checked everything thoroughly. Finally a company you can trust. Full 5 stars.",
    approved: true,
  },
  {
    _id: "t4",
    name: "Margarethe Brandt",
    role: "Architektin / Architect",
    rating: 5,
    textDe:
      "Als Architektin empfehle ich Schnellerklempner regelmäßig meinen Kunden. Zuverlässig, sauber und immer auf dem neuesten technischen Stand.",
    textEn:
      "As an architect, I regularly recommend Schnellerklempner to my clients. Reliable, clean and always up to date with the latest technology.",
    approved: true,
  },
];

export const staticPriceItems = {
  de: [
    { _id: "p1", category: "Standardleistungen", name: "Notfalleinsatz & allgemeine Klempnerarbeiten", price: 50, unit: "/Stunde", note: "Mindestpreis 1 Stunde, danach 30-Min.-Takt", order: 1 },
    { _id: "p2", category: "Standardleistungen", name: "Rohrverstopfung (Rothenberger R-600)", price: 50, unit: "/Stunde", note: "", order: 2 },
    { _id: "p3", category: "Standardleistungen", name: "Kamerainspektion (bis 20 m)", price: 50, unit: "/Stunde", note: "Rothenberger i2000", order: 3 },
    { _id: "p4", category: "Spezialleistungen", name: "Hochdruckreinigung Abwasser", price: 105, unit: "/Stunde", note: "", order: 4 },
    { _id: "p5", category: "Spezialleistungen", name: "PEM-Rohrverschweißung", price: 50, unit: "/m³", note: "", order: 5 },
    { _id: "p6", category: "Spezialleistungen", name: "Fett-/Sandabscheider-Reinigung", price: 250, unit: "pauschal", note: "zzgl. Entsorgungskosten", order: 6 },
    { _id: "p7", category: "Spezialleistungen", name: "Auftauen Kunststoffrohre", price: 90, unit: "/Stunde", note: "", order: 7 },
    { _id: "p8", category: "Spezialleistungen", name: "Auftauen Metallrohre", price: 90, unit: "/Stunde", note: "", order: 8 },
    { _id: "p9", category: "Zusatzkosten", name: "Entsorgung (Abfall/Fett/Sand)", price: 95, unit: "/m³", note: "", order: 9 },
    { _id: "p10", category: "Zusatzkosten", name: "Nachtzuschlag (19:00–08:00 Uhr)", price: 25, unit: "pauschal", note: "Zusätzlich zum Stundensatz", order: 10 },
  ],
  en: [
    { _id: "p1", category: "Standard Services", name: "Emergency call & general plumbing", price: 50, unit: "/hour", note: "Min. 1 hour, then 30-min intervals", order: 1 },
    { _id: "p2", category: "Standard Services", name: "Drain blockage (Rothenberger R-600)", price: 50, unit: "/hour", note: "", order: 2 },
    { _id: "p3", category: "Standard Services", name: "Camera inspection (up to 20m)", price: 50, unit: "/hour", note: "Rothenberger i2000", order: 3 },
    { _id: "p4", category: "Specialist Services", name: "High-pressure drain cleaning", price: 105, unit: "/hour", note: "", order: 4 },
    { _id: "p5", category: "Specialist Services", name: "PEM pipe welding", price: 50, unit: "/m³", note: "", order: 5 },
    { _id: "p6", category: "Specialist Services", name: "Grease/sand trap cleaning", price: 250, unit: "flat rate", note: "plus disposal fees", order: 6 },
    { _id: "p7", category: "Specialist Services", name: "Thawing plastic pipes", price: 90, unit: "/hour", note: "", order: 7 },
    { _id: "p8", category: "Specialist Services", name: "Thawing metal pipes", price: 90, unit: "/hour", note: "", order: 8 },
    { _id: "p9", category: "Additional Fees", name: "Waste/grease/sand disposal", price: 95, unit: "/m³", note: "", order: 9 },
    { _id: "p10", category: "Additional Fees", name: "Night surcharge (7 PM–8 AM)", price: 25, unit: "flat rate", note: "In addition to hourly rate", order: 10 },
  ],
};
