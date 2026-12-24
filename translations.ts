export type Language = 'sl' | 'en';

export interface Translations {
  nav: {
    about: string;
    skills: string;
    projects: string;
    pricing: string;
    contact: string;
    hireMe: string;
  };
  hero: {
    titleLead: string;
    titleLines: string[];
    bio: string;
    exploreWork: string;
    contactMe: string;
    age: string;
    ageLabel: string;
    highlights: Array<{ title: string; label: string }>;
    status: string;
  };
  marquee: string;
  about: {
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    p1: string;
    p2: string;
    p3: string;
    p4: string;
    factsTitle: string;
    facts: string[];
    statusBadge: string;
    nicknameLabel: string;
  };
  services: {
    title: string;
    subtitle: string;
    viewPricing: string;
    items: Array<{
      id: string;
      number: string;
      title: string;
      tag: string;
      desc: string;
      highlights: string[];
      ctaText: string;
      categoryFilter: string;
    }>;
  };
  projects: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    filters: {
      web: string;
      keti: string;
      photoVideo: string;
      apps: string;
    };
    comingSoonBadge: string;
    openApp: string;
    visitSite: string;
    webPending: string;
    dtfTitle: string;
    dtfDesc: string;
    dtfPending: string;
    watchVideo: string;
    chooseApp: string;
    videoTitle: string;
    videoDesc: string;
    videoPending: string;
    photosTitle: string;
    photosPending: string;
  };
  pricing: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    introTitle: string;
    introText: string;
    cards: Array<{
      title: string;
      desc: string;
      perk: string;
    }>;
    ctaButton: string;
    directContactCta: string;
  };
  contact: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      serviceLabel: string;
      services: {
        web: string;
        photoVideo: string;
        keti: string;
        other: string;
      };
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      sendingBtn: string;
      successTitle: string;
      successMsg: string;
      backBtn: string;
      errorMsg: string;
      errorTooMany: string;
      errorLink: string;
      deliveryNote: string;
    };
    socialsTitle: string;
    emailLabel: string;
  };
  footer: {
    builtWith: string;
    allRightsReserved: string;
  };
}

export const translations: Record<Language, Translations> = {
  sl: {
    nav: {
      about: "O meni",
      skills: "Storitve",
      projects: "Primeri del",
      pricing: "Sodelovanje",
      contact: "Kontakt",
      hireMe: "Najemi me"
    },
    hero: {
      titleLead: "Tvoja ideja.",
      titleLines: ["Na spletu.", "Na majici.", "Na videu."],
      bio: "Sem Kevin Kralj in stojim za Keti Studios. Izdelujem spletne strani, tiskam na tekstil ter fotografiram in snemam. Ti prineseš idejo, jaz poskrbim, da jo ljudje vidijo.",
      exploreWork: "Poglej moje delo",
      contactMe: "Stopi v stik",
      age: "21",
      ageLabel: "Let energije",
      highlights: [
        { title: "Splet", label: "Od preprostih do zahtevnih strani" },
        { title: "DTF tisk", label: "Na vse vrste tekstila" },
        { title: "Foto & video", label: "Fotografiranje in snemanje" }
      ],
      status: "Odprt za nove projekte in sodelovanja"
    },
    marquee: "SPLETNE STRANI • DTF TISK NA TEKSTIL • FOTOGRAFIJA • VIDEOGRAFIJA • KETI STUDIOS • ",
    about: {
      titlePrefix: "Sem",
      titleHighlight: "Kevin Kralj.",
      titleSuffix: "",
      p1: "Star sem 21 let, prihajam iz Slovenije, prijatelji pa me kličejo Keti. Od tod ime Keti Studios. To je moja ustvarjalna znamka, pod katero izdelujem spletne strani, tiskam na tekstil ter fotografiram in snemam.",
      p2: "Začelo se je na srednji računalniški šoli, kjer sem spoznal osnove spletnega razvoja. Znanje sem nadgradil na višji strokovni šoli, smer Računalništvo in informatika, ob tem pa sem se veliko učil tudi sam. Danes izdelujem vse od preprostih predstavitvenih strani do zahtevnejših projektov in spletnih trgovin, v Reactu ali WordPressu.",
      p3: "Fotografiral in snemal sem že prej, vedno s telefonom. Zdaj sem naredil korak naprej in kupil pravo kamero. Na tem področju sem še na začetku in se z vsakim snemanjem učim.",
      p4: "Tiskam s tehnologijo DTF, ki deluje na vseh vrstah tekstila: majicah, puloverjih, kapah, torbah in delovnih oblačilih. Lahko je en sam unikaten kos ali serija za celo ekipo.",
      factsTitle: "Hitra dejstva:",
      facts: [
        "Višja strokovna šola, smer Računalništvo in informatika",
        "Spletne strani v Reactu in WordPressu",
        "DTF tisk na vse vrste tekstila",
        "Foto in video, zdaj s pravo kamero"
      ],
      statusBadge: "21 LET • KETI STUDIOS",
      nicknameLabel: "KETI"
    },
    services: {
      title: "Kaj Počnem &",
      subtitle: "Tri storitve za stranke in aplikacije, ki sem jih naredil sam.",
      viewPricing: "Povpraševanje",
      items: [
        {
          id: "web-dev",
          number: "01",
          title: "Spletne strani",
          tag: "REACT • WORDPRESS • PO MERI",
          desc: "Izdelava spletnih strani po meri: od preproste predstavitvene strani do zahtevnejšega projekta ali spletne trgovine. Poveš mi, kaj potrebuješ, in naredim stran, ki ustreza temu.",
          highlights: [
            "Enostranske in večstranske spletne strani",
            "Spletne trgovine z WooCommerce",
            "Prilagojeno za telefon, tablico in računalnik",
            "Urejene osnove za iskalnike (SEO)"
          ],
          ctaText: "Poglej spletne strani",
          categoryFilter: "web"
        },
        {
          id: "dtf-print",
          number: "02",
          title: "DTF tisk",
          tag: "TISK NA VSE VRSTE TEKSTILA",
          desc: "Potisk majic in drugega tekstila: tvoj motiv, logotip ali napis na poljubnem kosu. Za posameznike, ekipe in podjetja.",
          highlights: [
            "Majice, puloverji, kape, torbe in delovna oblačila",
            "Večbarvni motivi brez omejitve barv",
            "Od enega samega kosa do večje serije",
            "Pošlješ motiv ali ga pripraviva skupaj"
          ],
          ctaText: "Poglej tisk",
          categoryFilter: "keti"
        },
        {
          id: "photo-video",
          number: "03",
          title: "Foto & video",
          tag: "FOTOGRAFIJA • VIDEOGRAFIJA",
          desc: "Po letih snemanja s telefonom zdaj delam s pravo kamero. Področje je pri meni novo, zato je to dobra priložnost za prva sodelovanja.",
          highlights: [
            "Fotografije izdelkov, ljudi in prostorov",
            "Kratki videi za družbena omrežja",
            "Daljši posnetki in predstavitve"
          ],
          ctaText: "Poglej video",
          categoryFilter: "photo"
        },
        {
          id: "apps",
          number: "04",
          title: "Aplikacije",
          tag: "SPLETNE APLIKACIJE, KI SEM JIH NAREDIL",
          desc: "Poleg dela za stranke delam tudi svoje aplikacije. Obe tečeta kar v brskalniku na ketistudios.com.",
          highlights: [
            "ErasmusGo: izmenjave, usposabljanja in prostovoljstvo Erasmus+",
            "Ajde!: 13 družabnih iger za en telefon",
            "Brez namestitve, delujeta na telefonu in računalniku"
          ],
          ctaText: "Poglej aplikacije",
          categoryFilter: "apps"
        }
      ]
    },
    projects: {
      title: "Pregled &",
      titleHighlight: "Primeri Del.",
      subtitle: "Izberi področje in si oglej, kaj sem naredil.",
      filters: {
        web: "Spletne strani",
        keti: "DTF tisk",
        photoVideo: "Foto & video",
        apps: "Aplikacije"
      },
      comingSoonBadge: "Kmalu",
      openApp: "Odpri aplikacijo",
      visitSite: "Obišči stran",
      webPending: "Spletne strani, ki sem jih izdelal, bodo kmalu objavljene tukaj.",
      dtfTitle: "DTF tisk v praksi",
      dtfDesc: "Klikni na video in izberi Instagram ali TikTok.",
      dtfPending: "Video tiska bo kmalu objavljen tukaj.",
      watchVideo: "Poglej video",
      chooseApp: "Kje želiš gledati?",
      videoTitle: "Video",
      videoDesc: "Posneto in zmontirano v Keti Studios.",
      videoPending: "Video bo kmalu objavljen tukaj.",
      photosTitle: "Fotografije",
      photosPending: "Prve fotografije s kamero pridejo kmalu."
    },
    pricing: {
      title: "Sodelovanje &",
      titleHighlight: "Investicija.",
      subtitle: "Kakovostno, cenovno dostopno in po meri tvojih potreb.",
      introTitle: "Kako sodelujemo?",
      introText: "Vsak projekt je drugačen, zato nimam fiksnega cenika. Piši mi po mailu ali na družbenih omrežjih, poveš mi, kaj potrebuješ, in pripravim ti ponudbo. To velja za spletne strani, DTF tisk ter foto in video.",
      cards: [
        {
          title: "Po Meri Tvojih Ciljev",
          desc: "Vsak projekt obravnavam individualno – brez vnaprej določenih toghih šablon.",
          perk: "Popolna prilagodljivost"
        },
        {
          title: "Cenovno Dostopno",
          desc: "Poštena in pregledna ponudba glede na tvoj obseg dela in proračun.",
          perk: "Brez skritih stroškov"
        },
        {
          title: "Hitra Odzivnost",
          desc: "Direktna komunikacija z mano od prvega sporočila do končnega rezultata.",
          perk: "Brez kompliciranja"
        },
        {
          title: "Vse na Enem Mestu",
          desc: "Spletna stran, tisk na tekstil ter foto in video pri isti osebi.",
          perk: "Celostna izvedba"
        }
      ],
      ctaButton: "Piši mi za ponudbo",
      directContactCta: "Kontaktiraj me na socialnih medijih ali preko maila ->"
    },
    contact: {
      title: "Narediva Nekaj",
      titleHighlight: "Norega.",
      subtitle: "Potrebuješ spletno stran, tisk na tekstil ali foto in video? Piši mi!",
      form: {
        nameLabel: "01. Tvoje Ime / Podjetje",
        namePlaceholder: "Janez Novak",
        emailLabel: "02. Tvoj Email",
        emailPlaceholder: "janez@tvoj-projekt.si",
        serviceLabel: "03. O čem se pogovarjamo?",
        services: {
          web: "Izdelava spletne strani / trgovine",
          photoVideo: "Fotografija & Videografija",
          keti: "DTF tisk na tekstil",
          other: "Nekaj drugega / Samo klepet"
        },
        messageLabel: "04. Opiši svojo idejo ali vprašanje",
        messagePlaceholder: "Rabil bi spletno stran / tisk na majice / fotografiranje ali video...",
        submitBtn: "POŠLJI SPOROČILO",
        sendingBtn: "POŠILJAM ...",
        successTitle: "Sporočilo je poslano",
        successMsg: "Hvala! Odgovoril ti bom na:",
        backBtn: "Pošlji novo sporočilo",
        errorMsg: "Sporočila ni bilo mogoče poslati. Preveri e-naslov in poskusi znova.",
        errorTooMany: "Poslanih je bilo preveč sporočil. Poskusi znova malo kasneje.",
        errorLink: "Ali pa ga pošlji iz svojega e-poštnega programa",
        deliveryNote: "Sporočilo mi dostavi storitev"
      },
      socialsTitle: "Direkten stik & družbena omrežja",
      emailLabel: "Email naslov"
    },
    footer: {
      builtWith: "Keti Studios, Kevin Kralj",
      allRightsReserved: "Vse pravice pridržane."
    }
  },
  en: {
    nav: {
      about: "About Me",
      skills: "Services",
      projects: "Showcase",
      pricing: "Collaboration",
      contact: "Contact",
      hireMe: "Hire Me"
    },
    hero: {
      titleLead: "Your idea.",
      titleLines: ["On the web.", "On a shirt.", "On video."],
      bio: "I'm Kevin Kralj, the person behind Keti Studios. I build websites, print on fabric, and shoot photos and video. You bring the idea, I make sure people see it.",
      exploreWork: "See my work",
      contactMe: "Get in touch",
      age: "21",
      ageLabel: "Years of energy",
      highlights: [
        { title: "Websites", label: "From simple to complex" },
        { title: "DTF print", label: "On any fabric" },
        { title: "Photo & video", label: "Photography and filming" }
      ],
      status: "Open for new projects and collaborations"
    },
    marquee: "WEBSITES • DTF PRINTING ON ANY FABRIC • PHOTOGRAPHY • VIDEOGRAPHY • KETI STUDIOS • ",
    about: {
      titlePrefix: "I'm",
      titleHighlight: "Kevin Kralj.",
      titleSuffix: "",
      p1: "I'm 21, from Slovenia, and my friends call me Keti. That's where the name Keti Studios comes from. It's my creative brand, where I build websites, print on fabric, and shoot photos and video.",
      p2: "It started at a computer science high school, where I learned the basics of web development. I built on that at a higher vocational college, studying Computer Science and Informatics, and taught myself a lot along the way. Today I build everything from simple presentation sites to more complex projects and online stores, in React or WordPress.",
      p3: "I've been taking photos and recording for a while, always on my phone. Now I've taken the next step and bought a real camera. I'm still at the beginning here and learning with every shoot.",
      p4: "I print with DTF, which works on any fabric: t-shirts, hoodies, caps, bags and workwear. It can be a single one-off piece or a batch for a whole team.",
      factsTitle: "Quick facts:",
      facts: [
        "Higher vocational college, Computer Science and Informatics",
        "Websites in React and WordPress",
        "DTF printing on any fabric",
        "Photo and video, now with a real camera"
      ],
      statusBadge: "21 Y/O • KETI STUDIOS",
      nicknameLabel: "KETI"
    },
    services: {
      title: "What I Do &",
      subtitle: "Three services for clients, plus apps I have built myself.",
      viewPricing: "Inquire",
      items: [
        {
          id: "web-dev",
          number: "01",
          title: "Websites",
          tag: "REACT • WORDPRESS • CUSTOM",
          desc: "Custom website design and development: from a simple presentation page to a more complex project or online store. Tell me what you need and I'll build a site that fits.",
          highlights: [
            "One-page and multi-page websites",
            "Online stores with WooCommerce",
            "Works on phone, tablet and desktop",
            "Search engine (SEO) basics in place"
          ],
          ctaText: "See websites",
          categoryFilter: "web"
        },
        {
          id: "dtf-print",
          number: "02",
          title: "DTF printing",
          tag: "PRINT ON ANY FABRIC",
          desc: "Custom t-shirt and fabric printing: your design, logo or text on any piece. For individuals, teams and businesses.",
          highlights: [
            "T-shirts, hoodies, caps, bags and workwear",
            "Full-color designs with no color limit",
            "From a single piece to larger batches",
            "Send your design or we prepare it together"
          ],
          ctaText: "See the prints",
          categoryFilter: "keti"
        },
        {
          id: "photo-video",
          number: "03",
          title: "Photo & video",
          tag: "PHOTOGRAPHY • VIDEOGRAPHY",
          desc: "After years of shooting on my phone, I now work with a real camera. This is a new field for me, so it's a good time for first collaborations.",
          highlights: [
            "Photos of products, people and spaces",
            "Short videos for social media",
            "Longer videos and presentations"
          ],
          ctaText: "See the video",
          categoryFilter: "photo"
        },
        {
          id: "apps",
          number: "04",
          title: "Apps",
          tag: "WEB APPS I HAVE BUILT",
          desc: "Besides client work, I build my own apps. Both run right in your browser on ketistudios.com.",
          highlights: [
            "ErasmusGo: Erasmus+ exchanges, training courses and volunteering",
            "Ajde!: 13 party games for one phone",
            "Nothing to install, works on phone and computer"
          ],
          ctaText: "See the apps",
          categoryFilter: "apps"
        }
      ]
    },
    projects: {
      title: "Showcase &",
      titleHighlight: "Portfolio.",
      subtitle: "Pick a category and see what I have made.",
      filters: {
        web: "Websites",
        keti: "DTF printing",
        photoVideo: "Photo & video",
        apps: "Apps"
      },
      comingSoonBadge: "Coming soon",
      openApp: "Open the app",
      visitSite: "Visit site",
      webPending: "The websites I've built will be published here soon.",
      dtfTitle: "DTF printing in action",
      dtfDesc: "Click a video and choose Instagram or TikTok.",
      dtfPending: "The printing video will be published here soon.",
      watchVideo: "Watch video",
      chooseApp: "Where do you want to watch?",
      videoTitle: "Video",
      videoDesc: "Filmed and edited at Keti Studios.",
      videoPending: "The video will be published here soon.",
      photosTitle: "Photos",
      photosPending: "The first photos from the new camera are coming soon."
    },
    pricing: {
      title: "Collaboration &",
      titleHighlight: "Investment.",
      subtitle: "Quality, affordable work tailored to your specific project needs.",
      introTitle: "How We Work Together",
      introText: "Every project is different, so I do not have a fixed price list. Message me by email or on social media, tell me what you need, and I will prepare a quote. That goes for websites, DTF printing, and photo and video.",
      cards: [
        {
          title: "Tailored to Your Goals",
          desc: "Every project is crafted specifically for your needs—no rigid templates or cookie-cutter solutions.",
          perk: "Complete flexibility"
        },
        {
          title: "Affordable & Fair",
          desc: "Transparent, honest pricing based on the actual scope of work and your budget.",
          perk: "Zero hidden costs"
        },
        {
          title: "Direct & Fast Turnaround",
          desc: "Direct communication with me from the first message to final project delivery.",
          perk: "No bureaucracy"
        },
        {
          title: "All Under One Roof",
          desc: "Website, fabric printing, and photo and video from the same person.",
          perk: "Full creative stack"
        }
      ],
      ctaButton: "Get in touch for a quote",
      directContactCta: "Message me directly on social media or via email ->"
    },
    contact: {
      title: "Let's Build Something",
      titleHighlight: "Crazy.",
      subtitle: "Need a website, printing on fabric, or photo and video? Hit me up!",
      form: {
        nameLabel: "01. Your Name / Company",
        namePlaceholder: "John Doe",
        emailLabel: "02. Your Email",
        emailPlaceholder: "john@yourcompany.com",
        serviceLabel: "03. What are we talking about?",
        services: {
          web: "Website or Online Store",
          photoVideo: "Photography & Videography",
          keti: "DTF printing on fabric",
          other: "Something else / Just saying hi"
        },
        messageLabel: "04. Describe your vision or question",
        messagePlaceholder: "I'm looking for a website / printed t-shirts / photos or video...",
        submitBtn: "SEND MESSAGE",
        sendingBtn: "SENDING ...",
        successTitle: "Message sent",
        successMsg: "Thank you! I'll reply to:",
        backBtn: "Send another message",
        errorMsg: "Your message couldn't be sent. Check your email address and try again.",
        errorTooMany: "Too many messages have been sent. Please try again a little later.",
        errorLink: "Or send it from your own email app",
        deliveryNote: "Your message is delivered to me by"
      },
      socialsTitle: "Direct Contact & Social Media",
      emailLabel: "Email address"
    },
    footer: {
      builtWith: "Keti Studios, Kevin Kralj",
      allRightsReserved: "All rights reserved."
    }
  }
};

export function getTranslation(lang?: string | null): Translations {
  if (lang === 'en') return translations.en;
  return translations.sl;
}
