export const site = {
  name: "Luca Angioloni",
  url: "https://lucaangioloni.github.io",
  title: "Luca Angioloni — Computer engineer, founder and researcher",
  description:
    "Luca Angioloni is a computer engineer, founder and researcher in Florence, Italy. CTO and co-founder of Aidia, founder and CEO of Sphera.",
  shortDescription:
    "Computer engineer, founder and researcher in Florence, Italy. CTO and co-founder of Aidia, founder and CEO of Sphera.",
  location: "Florence, Italy",
  email: "",
};

export const socials = {
  github: "https://github.com/LucaAngioloni",
  linkedin: "https://www.linkedin.com/in/luca-angioloni-634a48b8/",
  scholar: "https://scholar.google.it/citations?hl=it&user=QyFPe8EAAAAJ",
};

export const companies = {
  aidia: "https://aidia.it",
  sphera: "https://sphera.ai",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#research", label: "Research" },
  { href: "#education", label: "Education" },
  { href: "#publications", label: "Publications" },
  { href: "#contact", label: "Contact" },
];

export const work = [
  {
    period: "Jun 2020 — Now · Florence",
    name: "Aidia",
    url: companies.aidia,
    role: "CTO & Founder",
    description:
      "I design and supervise the development of the technological solutions the company offers, selecting the right tools, frameworks and methods and managing the development engineering team. The fields of application include AI and ML, microservices architecture and platforms, and big data. My responsibilities include company management, project management, technological and strategic decision making, and team building.",
  },
  {
    period: "Apr 2022 — Now · Florence",
    name: "Sphera",
    url: companies.sphera,
    role: "CEO & Founder",
    description:
      "Sphera is a company that offers high-tech, disruptive software products, integrated with AI and BI. The main product is a modular software suite to manage businesses, workflows and Industry 4.0. I manage the company and supervise the development of the products, making strategic decisions and tracing the growing direction of the company.",
  },
];

export const research = [
  {
    org: "University of Florence",
    role: "Researcher",
    date: "May — Oct 2019",
    body: "I collaborated with Prof. Paolo Frasconi and Dr. Valentijn Borghuis in the design, training, and evaluation of innovative generative models and algorithms to generate music genre interpolations and other forms of autonomous music production. The goal of the project was the application of Wasserstein autoencoders to the generation of MIDI musical patterns, starting from proprietary data made available by Borgflocken B.V.",
  },
  {
    org: "Northeastern University — SPIRAL Lab",
    role: "Researcher",
    date: "Sep 2018 — Jan 2019",
    body: "Machine learning and signal processing on RFMLS, a DARPA project to identify wireless devices from raw RF transmissions alone, at the scale of thousands of devices. I designed the neural network architecture used for the identification task and helped develop the signal processing system needed to extract the right features.",
  },
  {
    org: "University of Florence",
    role: "Researcher (Research Scholarship)",
    date: "Jul 2017 — Mar 2018",
    body: "Worked on the “Development of compression and denoising algorithms for images from AS-OCT” project, financed by C.S.O. S.r.l. Designed a custom and efficient compression and denoising algorithm specifically for AS-OCT images and implemented it in C++ without external libraries.",
  },
];

export const education = [
  {
    year: "From Nov 2019",
    degree: "PhD, Smart Computing",
    school: "University of Florence · AI Lab",
    note: "Advisor: Prof. Paolo Frasconi",
  },
  {
    year: "Apr 2019",
    degree: "MEng, Computer Engineering",
    school: "University of Florence · 110/110 magna cum laude",
    note: "Thesis: “RFMLS: Radio Frequency Machine Learning System”. Supervisors: Stratis Ioannidis, Paolo Frasconi, Andrew D. Bagdanov.",
  },
  {
    year: "Nov 2016",
    degree: "BS, Computer Engineering",
    school: "University of Florence · 102/110",
    note: "Thesis: “Recognition techniques and their application to the control of moving systems through embedded platforms”. Supervisor: Fabrizio Argenti.",
  },
];

export const publications = [
  {
    href: "https://doi.org/10.1016/j.procs.2026.04.079",
    title:
      "Bridging AI and Traffic Simulation: A Robust and Comprehensive Framework for LLM-Based AI Replanning Agents in MATSim",
    meta: "Ashraf Uz Zaman Patwary, Francesco Ciari, Luca Angioloni, Hamed Naseri, Lorenzo Brusci, Giulio Iannelli · Procedia Computer Science 280, 622–629",
    year: "2026",
  },
  {
    href: "https://program.ismir2020.net/poster_6-14.html",
    title:
      "Conlon: a Pseudo-song Generator Based on a New Pianoroll, Wasserstein Autoencoders, and Optimal Interpolations",
    meta: "Luca Angioloni, Valentijn Borghuis, Lorenzo Brusci, Paolo Frasconi · ISMIR 2020",
    year: "2020",
  },
  {
    href: "https://www.ijcai.org/Proceedings/2020/0751.pdf",
    title:
      "Pattern-Based Music Generation with Wasserstein Autoencoders and PRC Descriptions",
    meta: "Valentijn Borghuis, Luca Angioloni, Lorenzo Brusci, Paolo Frasconi · IJCAI 2020",
    year: "2020",
  },
  {
    href: "https://arxiv.org/abs/1904.07623",
    title:
      "DeepRadioID: Real-Time Channel-Resilient Optimization of Deep Learning-based Radio Fingerprinting Algorithms",
    meta: "Restuccia, D'Oro, Al-Shawabka, Belgiovine, Angioloni, Ioannidis, Chowdhury, Melodia · ACM MobiHoc 2019",
    year: "2019",
  },
  {
    href: "https://doi.org/10.1109/TCCN.2019.2949308",
    title:
      "No Radio Left Behind: Radio Fingerprinting Through Deep Learning of Physical-Layer Hardware Impairments",
    meta: "Sankhe, Belgiovine, Zhou, Angioloni, Restuccia, D'Oro, Melodia, Ioannidis, Chowdhury · IEEE TCCN 2019",
    year: "2019",
  },
];

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: `${site.url}/`,
  jobTitle: "CTO",
  worksFor: { "@type": "Organization", name: "Aidia", url: companies.aidia },
  founder: [
    { "@type": "Organization", name: "Aidia", url: companies.aidia },
    { "@type": "Organization", name: "Sphera", url: companies.sphera },
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Florence",
  },
  knowsAbout: ["Machine Learning", "Signal Processing", "Big Data", "Software Architecture"],
  sameAs: [socials.github, socials.linkedin, socials.scholar],
};
