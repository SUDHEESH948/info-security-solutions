export const company = {
  name: "Info Security Solutions",
  url: "https://www.infosecsolutions.in",
  office: "+91 483 278 2342",
  phone: "tel:+914832782342",
  whatsapp: "+91 99472 91342",
  chat: "https://wa.me/919947291342",
  sales: "+91 7025 130 888",
  support: "+91 7025 130 777",
  email: "sales@infosecsolutions.in",
  address: "PRRA-20, Paradise Road, Vyttila, Kochi, Kerala 682019",
  map: "https://maps.app.goo.gl/AfpwNZBKh7Evcf2aA",
  instagram: "https://www.instagram.com/infosecuritysolutions/",
  hours: "Please call to confirm visiting hours.",
};
export const nav = [
  "Home",
  "About",
  "Services",
  "Products",
  "Projects",
  "Contact",
];
export const services = [
  [
    "CCTV Camera Installation",
    "Plan camera positions around your entrances, boundaries and shared spaces.",
    "A clear view of the areas you use every day.",
    "architecture",
    "infosec-cctv",
  ],
  [
    "IP & HD Surveillance",
    "Connect cameras to a recorder and configure viewing on your devices.",
    "Review footage from one place.",
    "infosec-cctv",
    "monitor",
  ],
  [
    "Biometric Access Control",
    "Set up entry permissions and attendance for your team.",
    "Simplify shift records and staff access.",
    "office",
    "bio",
  ],
  [
    "Video Door Phone Systems",
    "Connect your entrance to an indoor display.",
    "Check who is outside before opening the door.",
    "entry",
    "bell",
  ],
  [
    "Smart Home Security",
    "Bring lighting, access and monitoring into your everyday routines.",
    "Manage your home from one interface.",
    "interior",
    "sunset",
  ],
  [
    "Intrusion Alarm Systems",
    "Choose sensors and alerts around the layout of your property.",
    "Receive timely notice of unexpected entry.",
    "day",
    "night",
  ],
  [
    "Networking Solutions",
    "Plan wired connections and Wi-Fi across floors and workspaces.",
    "Keep cameras and workstations connected.",
    "network",
    "office",
  ],
  [
    "Security System Maintenance",
    "Check cameras, recording and connections, then test the repaired system.",
    "Catch recording problems early.",
    "install",
    "monitor",
  ],
];
export const products = [
  [
    "Dome Camera",
    "Cameras",
    "dome",
    "Low-profile housing for indoor ceilings.",
    "shop",
  ],
  [
    "Bullet Camera",
    "Cameras",
    "bullet",
    "Directional housing for perimeter views.",
    "hero",
  ],
  [
    "PTZ Camera",
    "Cameras",
    "ptz",
    "Pan, tilt and zoom for adjustable views.",
    "warehouse",
  ],
  [
    "IP Camera",
    "Cameras",
    "ip",
    "Network video for connected monitoring.",
    "monitor",
  ],
  [
    "Wireless Camera",
    "Cameras",
    "wireless",
    "Wireless connectivity for flexible placement.",
    "interior",
  ],
  [
    "DVR & NVR Systems",
    "Recording",
    "recorder",
    "Recording and playback for compatible cameras.",
    "network",
  ],
  [
    "Biometric Device",
    "Access",
    "bio",
    "Identity checks for entry and attendance.",
    "office",
  ],
  [
    "Video Door Phone",
    "Access",
    "bell",
    "A video connection between visitor and resident.",
    "entry",
  ],
  [
    "Smart Door Lock",
    "Access",
    "lock",
    "Electronic entry for compatible doors.",
    "house",
  ],
];
export const industries = [
  ["Residential Properties", "house"],
  ["Corporate Offices", "office"],
  ["Retail Stores", "shop"],
  ["Shopping Malls", "mall"],
  ["Educational Institutions", "school"],
  ["Hospitals", "hospital"],
  ["Warehouses", "warehouse"],
  ["Industrial Facilities", "factory"],
];
export const steps = [
  [
    "Consultation",
    "Tell us what you want to protect and how you use the space.",
    "consult",
  ],
  [
    "Site Assessment",
    "We inspect the property, check lighting and plan cable routes.",
    "inspect",
  ],
  [
    "Professional Installation",
    "Our technicians mount and connect equipment according to the agreed plan.",
    "install",
  ],
  [
    "Testing & Support",
    "We check recording and playback together and show you how to get support.",
    "monitor",
  ],
];
export const projects = [
  [
    "O2zone Apartments",
    "Residential",
    "infosec-camera",
    "Network video recorder",
  ],
];
export const social = [
  ["infosec-camera", "Recorder at O2zone Apartments"],
  ["infosec-cctv", "Outdoor surveillance camera"],
];
export const faq = [
  [
    "How is CCTV installed?",
    "We review your layout, agree on camera positions, run cables and test live viewing and playback before handover.",
  ],
  [
    "Can I monitor my property remotely?",
    "With compatible equipment and internet access, we can configure remote viewing on your phone.",
  ],
  [
    "Do you maintain existing systems?",
    "Yes. Tell us which equipment you have and what has changed so we can plan a service visit.",
  ],
  [
    "Which security system should I choose?",
    "Start with the areas you need to see, lighting conditions and how long you need recordings. We can compare suitable options during a consultation.",
  ],
];
export const advantages = [
  "Professional installation",
  "Reliable security technology",
  "Plans tailored to your space",
  "Technical expertise",
  "Quality products",
  "Ongoing customer support",
];
export const timing = { reveal: 1.85, accordion: 0.3, blend: 0.8 };
export const wa = (text: string) =>
  company.chat + "?text=" + encodeURIComponent(text);
export const photo = (key: string) => "/" + key + ".webp";
