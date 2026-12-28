export const company = {
  name: "Info Security Solutions",
  url: "https://www.infosecsolutions.in",
  office: "+91 483 278 2342",
  phone: "tel:+914832782342",
  whatsapp: "+91 99472 91342",
  chat: "https://wa.me/919947291342",
  sales: "+91 99462 91342",
  support: "+91 99472 91342",
  email: "sales@infosecsolutions.in",
  address:
    "First Floor, PK Building, Ooty Road, Marattapadi, Pandikkad, Kerala – 676521",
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
    "CCTV Installation",
    "Plan camera positions around your entrances, boundaries and shared spaces with clear HD & IP coverage.",
    "Monitor your home or business from anywhere.",
    "architecture",
    "infosec-cctv",
  ],
  [
    "Security Alarm Systems",
    "Install reliable motion sensors, door contacts and siren alerts tailored to your property layout.",
    "Receive instant alerts on unexpected entry.",
    "day",
    "night",
  ],
  [
    "Video Door Phones",
    "Connect your main entrance to an indoor HD screen and mobile app for two-way audio and video.",
    "Verify visitors before opening the door.",
    "entry",
    "bell",
  ],
  [
    "Access Control Systems",
    "Set up biometric, RFID card and PIN entry permissions with attendance tracking for your team.",
    "Keep restricted areas secure and shift records organized.",
    "office",
    "bio",
  ],
  [
    "Automatic Gate Openers",
    "Motorize sliding or swing gates with remote, keypad and smartphone control plus safety sensors.",
    "Enjoy convenient, secure vehicle and compound entry.",
    "house",
    "install",
  ],
  [
    "Complete Home Automation",
    "Integrate lighting, climate, curtains, gates and security cameras into one unified smart interface.",
    "Control your entire home effortlessly from your phone.",
    "interior",
    "sunset",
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
  "15 Years of Industry Experience",
  "Highly Skilled Technicians",
  "Branded Products Only",
  "Professional Installation",
  "Excellent Customisation",
  "Over 2,500 Satisfied Customers",
  "Fast and Reliable Service",
];
export const timing = { reveal: 1.85, accordion: 0.3, blend: 0.8 };
export const wa = (text: string) =>
  company.chat + "?text=" + encodeURIComponent(text);
export const photo = (key: string) => "/" + key + ".webp";
