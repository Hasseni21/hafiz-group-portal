const LOGO_BASE = "https://media.base44.com/images/public/user_693deaa4aea684e1f2b0b919/";

export const CONTACT_EMAIL = "HHafiz@Protonmail.com";
export const CONTACT_PHONE = "(703) 789-7891";
export const CONTACT_PHONE_HREF = "tel:+17037897891";
export const CAPABILITY_PDF_URL =
  "https://base44.app/api/apps/6b34c71c83c89d6316fece94/files/mp/public/6b34c71c83c89d6316fece94/31235b7c19b1dcd651abd0e91f65a1c3_hafiz-federal-capability-statement.pdf";

export const BRANDS = {
  group: {
    key: "group",
    name: "Hafiz Group LLC",
    short: "Group",
    path: "/",
    phase: "Parent company",
    phaseShort: "Parent",
    accent: "#0F0F12",
    cta: "#0F0F12",
    ctaText: "#FFFFFF",
    dot: "#FFFFFF",
    tagline:
      "The holding company: capital, standards and shared services behind four operating companies.",
    logoLight: LOGO_BASE + "bc467a3f1e032bcedcde84366e1d4d1e_Hafiz_Group_Logo_Light.png",
    logoInverted:
      LOGO_BASE + "0efcf73dd792b8c6d2b6929c7f5f7fc9_Hafiz_Group_Logo_Inverted_DarkBG.png",
  },
  federal: {
    key: "federal",
    name: "Hafiz Federal LLC",
    short: "Federal",
    path: "/federal",
    phase: "Phase I · Launching January 2027",
    phaseShort: "Phase I",
    accent: "#4B1D52",
    cta: "#B98BD4",
    ctaText: "#1E0B24",
    dot: "#B98BD4",
    tagline:
      "Facilities, program and administrative support for federal, defense and state agencies — compliance built in.",
    logoLight: LOGO_BASE + "de9f1ff5284e9ad3c88e6dc67f0aee0d_Hafiz_Federal_Logo_Light.png",
    logoInverted:
      LOGO_BASE + "52f40b7b19ea5f508533981d250f91aa_Hafiz_Federal_Logo_Inverted_DarkBG.png",
  },
  wellness: {
    key: "wellness",
    name: "Hafiz Wellness LLC",
    short: "Wellness",
    path: "/wellness",
    phase: "Phase I · Fitness franchising",
    phaseShort: "Phase I",
    accent: "#1F8A7E",
    cta: "#1F8A7E",
    ctaText: "#FFFFFF",
    dot: "#2AA79B",
    tagline:
      "A compact studio format and an owner-operated franchise model built to repeat.",
    logoLight: LOGO_BASE + "911f2b7b75125728c396c1b7c2bc1b39_Hafiz_Wellness_Logo_Light.png",
    logoInverted:
      LOGO_BASE + "bfe2b856763581df815f0b2e2b572096_Hafiz_Wellness_Logo_Inverted_DarkBG.png",
  },
  build: {
    key: "build",
    name: "Hafiz Build",
    short: "Build",
    path: "/build",
    phase: "Phase II · Future state",
    phaseShort: "Phase II",
    accent: "#D99B26",
    cta: "#D99B26",
    ctaText: "#0F0F12",
    dot: "#E5A93B",
    tagline:
      "Commercial construction and renovation — a trades-led arm in development for Phase II.",
    logoLight: LOGO_BASE + "fc17d21c5fcfcbc83de904cd51ae2711_Hafiz_Build_Logo_Light.png",
    logoInverted:
      LOGO_BASE + "aeb33fba49b2ba2df1f345fbe392e063_Hafiz_Build_Logo_Inverted_DarkBG.png",
  },
  realty: {
    key: "realty",
    name: "Hafiz Realty",
    short: "Realty",
    path: "/realty",
    phase: "Phase II · Future state",
    phaseShort: "Phase II",
    accent: "#2C3E50",
    cta: "#2C3E50",
    ctaText: "#FFFFFF",
    dot: "#7A93AA",
    tagline:
      "Brokerage and long-horizon asset stewardship for the group and its clients.",
    logoLight: LOGO_BASE + "138e9bf80d311ef33565323a84b54d0e_Hafiz_Realty_Logo_Light.png",
    logoInverted:
      LOGO_BASE + "4891120f158d0b5de9a896082b6a5cae_Hafiz_Realty_Logo_Inverted_DarkBG.png",
  },
};

export const SWITCHER = ["group", "federal", "wellness", "build", "realty"].map((key) => BRANDS[key]);

export const DIVISIONS = ["federal", "wellness", "build", "realty"].map((key) => BRANDS[key]);

export const IMAGES = {
  federal: "https://media.base44.com/images/public/6b34c71c83c89d6316fece94/09050c979d45e1e1841c2750dc55553d_generated_c17a40fd.png",
  wellness: "https://media.base44.com/images/public/6b34c71c83c89d6316fece94/5db6d3c62ab336b757fe3d8c04e9443b_generated_a871653c.png",
  build: "https://media.base44.com/images/public/6b34c71c83c89d6316fece94/bda60d3f7cbd76b10d1b12f25acf67aa_generated_2634522d.png",
  realty: "https://media.base44.com/images/public/6b34c71c83c89d6316fece94/a1e783a803ce36819fb58550207d2108_generated_4495e88e.png",
};