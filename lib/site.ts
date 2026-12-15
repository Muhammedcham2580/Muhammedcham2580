/* =========================================================
   FaBu Memorial Daycare & ELC — SITE SETTINGS & CONTENT
   ✏️  Edit this file to update the details shown across the site.
   ========================================================= */

export const SITE = {
  name: "FaBu Memorial Daycare & ELC",
  shortName: "FaBu",
  location: "Bakoteh",
  address: ["FaBu Memorial Daycare & ELC", "Bakoteh, Kanifing Municipality", "The Gambia"],

  founder: "Mrs. Sanneh",

  // Phone numbers: `display` is how people read it, `dial` is for tapping to call (no spaces)
  phones: [
    { display: "+220 833 997 212", dial: "+220833997212" },
    { display: "+220 877 997 212", dial: "+220877997212" },
  ],
  // WhatsApp: digits only, country code first, NO "+" or spaces
  whatsapp: "220833997212",
  email: "info@fabudaycare.com",

  hoursShort: "Mon – Fri: 7:30 AM – 6:00 PM",
  hours: [
    { days: "Monday – Friday", time: "7:30 AM – 6:00 PM" },
    { days: "Saturday & Sunday", time: "Closed" },
  ],

  mapQuery: "Bakoteh, The Gambia",
};

export const whatsappLink = (message?: string) =>
  `https://wa.me/${SITE.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const DEFAULT_WA_MESSAGE =
  "Hello FaBu Memorial Daycare & ELC! I would like to know more about enrolling my child.";

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#programs", label: "Programs" },
  { href: "#routine", label: "Daily Routine" },
  { href: "#gallery", label: "Gallery" },
  { href: "#admissions", label: "Admissions" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export const PROGRAMS = [
  {
    icon: "🍼",
    title: "Infant Care",
    age: "6 months – 18 months",
    accent: "#ff6b5b",
    text: "Gentle, one-on-one attention for our littlest ones — feeding, nap routines, tummy time and lots of cuddles.",
    points: ["Personal feeding & sleep schedules", "Sensory play & music", "Daily updates for parents"],
  },
  {
    icon: "🧸",
    title: "Toddler Program",
    age: "18 months – 3 years",
    accent: "#5b8def",
    text: "Busy little explorers learn to talk, share, move and discover the world around them through guided play.",
    points: ["Language & social skills", "Potty training support", "Arts, crafts & outdoor play"],
  },
  {
    icon: "🎒",
    title: "Preschool",
    age: "3 – 5 years",
    accent: "#3fb68b",
    text: "Getting ready for nursery and primary school with early reading, numbers, writing, Arabic lessons and good manners.",
    points: ["ABCs, phonics & counting", "Arabic letters, reading & writing", "Stories, rhymes & songs", "School-readiness skills"],
  },
];

export const FEATURES = [
  { icon: "🛡️", bg: "#ffe1dd", title: "Safe & Secure", text: "A secure compound, child-safe rooms and children only released to authorised adults." },
  { icon: "💛", bg: "#dce8ff", title: "Caring Staff", text: "Warm, patient caregivers who treat every child with love, respect and kindness." },
  { icon: "🍲", bg: "#d6f3e7", title: "Healthy Meals", text: "Nutritious meals and snacks prepared fresh and served on time, every day." },
  { icon: "📖", bg: "#fff1c7", title: "English & Arabic", text: "Early reading, writing and numbers in English, plus Arabic lessons — taught through songs, stories and play." },
  { icon: "🧼", bg: "#efe3ff", title: "Clean Environment", text: "Rooms, toys and play areas cleaned daily to keep children healthy." },
  { icon: "📱", bg: "#ffe1dd", title: "Parent Updates", text: "We keep you informed about your child's day, meals, naps and progress." },
];

export const ROUTINE = [
  { time: "7:30 AM", title: "Arrival & Welcome", text: "Warm greetings, health check and free play." },
  { time: "8:30 AM", title: "Breakfast", text: "A healthy start to the day." },
  { time: "9:00 AM", title: "Circle Time & Lessons", text: "Prayers, songs, ABCs, Arabic, numbers and stories." },
  { time: "10:30 AM", title: "Snack & Outdoor Play", text: "Running, games and fresh air." },
  { time: "12:00 PM", title: "Lunch", text: "A nutritious, home-style meal." },
  { time: "1:00 PM", title: "Nap / Quiet Time", text: "Rest and recharge." },
  { time: "3:00 PM", title: "Arts, Crafts & Music", text: "Creative activities and play." },
  { time: "4:00 – 6:00 PM", title: "Snack & Pick-up", text: "Free play until parents arrive." },
];

/* PHOTOS used in the welcome and about sections */
export const HERO_PHOTO = { src: "/images/photo-02.jpg", alt: "Children writing at their tables in a FaBu classroom" };
export const ABOUT_PHOTO = { src: "/images/photo-07.jpg", alt: "A FaBu teacher working with a group of children" };

/* GALLERY: photos live in /public/images.
   size: "big" = 2×2 tile, "tall" = 1×2 tile, "wide" = 2×1 tile, leave out for a normal tile. */
export const GALLERY: { src: string; label: string; size?: "big" | "tall" | "wide" }[] = [
  { src: "/images/photo-03.jpg", label: "Writing practice in class", size: "big" },
  { src: "/images/photo-05.jpg", label: "Small-group reading with our teacher", size: "tall" },
  { src: "/images/photo-04.jpg", label: "Our youngest learners", size: "tall" },
  { src: "/images/photo-08.jpg", label: "Our colourful classroom", size: "tall" },
  { src: "/images/photo-09.jpg", label: "One-on-one support", size: "tall" },
  { src: "/images/photo-10.jpg", label: "Learning letters and numbers" },
  { src: "/images/photo-11.jpg", label: "Lesson time" },
  { src: "/images/photo-01.jpg", label: "Concentrating hard", size: "wide" },
];

/* TESTIMONIALS: ⚠️ replace with REAL quotes from parents (with their permission) before going live. */
export const TESTIMONIALS = [
  { quote: "Add a short quote from a happy parent here — what they love most about FaBu.", name: "Parent Name", role: "Parent of a toddler", color: "#ff6b5b" },
  { quote: "Add a second parent quote here — for example about the staff, meals or safety.", name: "Parent Name", role: "Parent of a preschooler", color: "#5b8def" },
  { quote: "Add a third parent quote here — for example how their child has grown since joining.", name: "Parent Name", role: "Parent of an infant", color: "#3fb68b" },
];

export const STEPS = [
  { title: "Visit Us", text: "Come see our daycare in Bakoteh, meet the team and ask any questions." },
  { title: "Register", text: "Fill in the enrollment form and bring the required documents." },
  { title: "Start the Fun!", text: "Your child begins with a gentle settling-in period." },
];

export const DOCUMENTS = [
  "Child's birth certificate (copy)",
  "Child's immunization / vaccination card",
  "2 passport-size photos of the child",
  "Parent / guardian ID card (copy)",
  "Emergency contact details",
  "Any medical or allergy information",
];

export const DAILY_ITEMS = [
  "A change of clothes",
  "Diapers & wipes (for babies and toddlers)",
  "Water bottle labelled with name",
  "Baby formula / milk if needed",
  "A small blanket for nap time",
];

export const FAQS = [
  { q: "What ages do you accept?", a: "We care for children from about 6 months up to 5 years old, in groups suited to their age." },
  { q: "What are your opening hours?", a: "We are open Monday to Friday, from 7:30 AM to 6:00 PM. We are closed on weekends and public holidays." },
  { q: "Do you teach Arabic?", a: "Yes. Alongside English, reading and numbers, our children learn Arabic — letters, reading and writing — in a fun, age-appropriate way." },
  { q: "Do you provide food?", a: "Yes. Children receive healthy meals and snacks during the day. Please tell us about any allergies or special diets." },
  { q: "How much are the fees?", a: "Fees depend on your child's age and program. Please call or WhatsApp us, or visit the daycare, and we will gladly explain our fees and payment options." },
  { q: "Can I visit before enrolling?", a: "Of course! We welcome parents to visit, see our rooms and meet our team. Just contact us to arrange a time." },
  { q: "What happens if my child gets sick?", a: "For the safety of all children, sick children should stay at home. If your child becomes unwell at the daycare, we will call you immediately." },
  { q: "Who can pick up my child?", a: "Only parents and adults you have authorised in writing. We will never release a child to someone not on the list." },
];
