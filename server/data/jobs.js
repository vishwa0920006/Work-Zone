const roles = [
  { id: "cafe-crew", category: "hospitality", title: "Cafe crew member", company: "Sunday Market", initial: "S", mark: "mark-terracotta", pay: 900, unit: "/ shift" },
  { id: "barista-helper", category: "hospitality", title: "Barista assistant", company: "Daily Crumb", initial: "D", mark: "mark-yellow", pay: 180, unit: "/ hour" },
  { id: "kitchen-prep", category: "hospitality", title: "Kitchen prep assistant", company: "Salt & Sesame", initial: "S", mark: "mark-terracotta", pay: 750, unit: "/ shift" },
  { id: "bakery-packing", category: "hospitality", title: "Bakery packing helper", company: "The Morning Loaf", initial: "M", mark: "mark-yellow", pay: 700, unit: "/ shift" },
  { id: "catering-crew", category: "hospitality", title: "Catering service crew", company: "Good Gather Events", initial: "G", mark: "mark-rose", pay: 1100, unit: "/ event" },
  { id: "shop-floor", category: "retail", title: "Shop floor assistant", company: "Paper & Pine", initial: "P", mark: "mark-blue", pay: 750, unit: "/ shift" },
  { id: "stockroom", category: "retail", title: "Stockroom helper", company: "Sunday Market", initial: "S", mark: "mark-blue", pay: 800, unit: "/ shift" },
  { id: "bookshop", category: "retail", title: "Bookshop weekend helper", company: "Margin Books", initial: "M", mark: "mark-lilac", pay: 700, unit: "/ shift" },
  { id: "market-delivery", category: "delivery", title: "Market delivery partner", company: "Green Basket Co.", initial: "G", mark: "mark-leaf", pay: 180, unit: "/ hour" },
  { id: "cycle-courier", category: "delivery", title: "Cycle courier", company: "Roundabout Local", initial: "R", mark: "mark-terracotta", pay: 160, unit: "/ hour" },
  { id: "grocery-packing", category: "delivery", title: "Grocery packing helper", company: "Green Basket Co.", initial: "G", mark: "mark-leaf", pay: 650, unit: "/ shift" },
  { id: "parcel-sorting", category: "delivery", title: "Parcel sorting assistant", company: "Parcel House", initial: "P", mark: "mark-blue", pay: 190, unit: "/ hour" },
  { id: "dog-walker", category: "care", title: "Neighbourhood dog walker", company: "Good Paws Club", initial: "G", mark: "mark-leaf", pay: 350, unit: "/ walk" },
  { id: "pet-visitor", category: "care", title: "Pet visit companion", company: "Good Paws Club", initial: "G", mark: "mark-leaf", pay: 450, unit: "/ visit" },
  { id: "activity-helper", category: "care", title: "After-school activity helper", company: "Little Steps Learning", initial: "L", mark: "mark-yellow", pay: 600, unit: "/ day" },
  { id: "study-buddy", category: "care", title: "Study club helper", company: "Little Steps Learning", initial: "L", mark: "mark-lilac", pay: 500, unit: "/ day" },
  { id: "elder-companion", category: "care", title: "Elder companion visitor", company: "Kindred Home", initial: "K", mark: "mark-rose", pay: 800, unit: "/ visit" },
  { id: "product-photo", category: "creative", title: "Product photo assistant", company: "Little Window Studio", initial: "L", mark: "mark-lilac", pay: 1800, unit: "/ day" },
  { id: "social-media", category: "creative", title: "Social media assistant", company: "Mango House Studio", initial: "M", mark: "mark-lilac", pay: 2500, unit: "/ project" },
  { id: "proofreader", category: "creative", title: "Short-form proofreader", company: "Mango House Studio", initial: "M", mark: "mark-blue", pay: 1000, unit: "/ project" },
  { id: "event-setup", category: "hospitality", title: "Event setup assistant", company: "Good Gather Events", initial: "G", mark: "mark-rose", pay: 950, unit: "/ shift" },
  { id: "event-host", category: "hospitality", title: "Event check-in host", company: "Table for Two", initial: "T", mark: "mark-terracotta", pay: 850, unit: "/ event" },
  { id: "juice-bar", category: "hospitality", title: "Juice bar prep helper", company: "Sun Press", initial: "S", mark: "mark-yellow", pay: 700, unit: "/ shift" },
  { id: "boutique", category: "retail", title: "Boutique floor assistant", company: "Indigo Lane", initial: "I", mark: "mark-lilac", pay: 850, unit: "/ shift" },
  { id: "pop-up-sales", category: "retail", title: "Pop-up sales assistant", company: "Neighbourhood Collective", initial: "N", mark: "mark-rose", pay: 1000, unit: "/ day" },
];

const shifts = [
  { id: "weekday", type: "Weekday", schedule: "Mon–Fri, 9 am–1 pm", payFactor: 1 },
  { id: "evening", type: "Evening", schedule: "Tue–Sat, 4–9 pm", payFactor: 1.08 },
  { id: "weekend", type: "Weekend", schedule: "Sat & Sun, flexible hours", payFactor: 1.12 },
  { id: "one-day", type: "One day", schedule: "Choose a date with the employer", payFactor: 1.2 },
];

const remoteRoles = [
  ...roles.filter((role) => role.category === "creative"),
  { id: "blog-proofreader", category: "creative", title: "Blog proofreader", company: "Margin Studio", initial: "M", mark: "mark-lilac", pay: 900, unit: "/ project" },
  { id: "video-captions", category: "creative", title: "Video captions editor", company: "Little Window Studio", initial: "L", mark: "mark-blue", pay: 1200, unit: "/ project" },
  { id: "catalog-writer", category: "creative", title: "Product catalog writer", company: "Mango House Studio", initial: "M", mark: "mark-lilac", pay: 1500, unit: "/ project" },
  { id: "newsletter-layout", category: "creative", title: "Newsletter layout helper", company: "Margin Studio", initial: "M", mark: "mark-yellow", pay: 1400, unit: "/ project" },
  { id: "podcast-transcript", category: "creative", title: "Podcast transcript reviewer", company: "Open Ear Media", initial: "O", mark: "mark-rose", pay: 1000, unit: "/ project" },
  { id: "social-post-designer", category: "creative", title: "Social post designer", company: "Mango House Studio", initial: "M", mark: "mark-lilac", pay: 1600, unit: "/ project" },
  { id: "email-campaign", category: "creative", title: "Email campaign assistant", company: "Sunday Studio", initial: "S", mark: "mark-terracotta", pay: 1300, unit: "/ project" },
  { id: "image-retoucher", category: "creative", title: "Product image retoucher", company: "Little Window Studio", initial: "L", mark: "mark-blue", pay: 1700, unit: "/ project" },
  { id: "slide-designer", category: "creative", title: "Presentation slide designer", company: "Margin Studio", initial: "M", mark: "mark-yellow", pay: 1800, unit: "/ project" },
  { id: "digital-tagger", category: "creative", title: "Digital catalog reviewer", company: "Mango House Studio", initial: "M", mark: "mark-lilac", pay: 850, unit: "/ task" },
  { id: "remote-research", category: "creative", title: "Online research assistant", company: "Sunday Studio", initial: "S", mark: "mark-terracotta", pay: 700, unit: "/ hour" },
  { id: "website-content", category: "creative", title: "Website content helper", company: "Open Ear Media", initial: "O", mark: "mark-rose", pay: 1100, unit: "/ project" },
  { id: "thumbnail-designer", category: "creative", title: "Video thumbnail designer", company: "Little Window Studio", initial: "L", mark: "mark-blue", pay: 1200, unit: "/ project" },
  { id: "illustration-cleanup", category: "creative", title: "Illustration cleanup assistant", company: "Sunday Studio", initial: "S", mark: "mark-terracotta", pay: 1450, unit: "/ project" },
  { id: "short-video-editor", category: "creative", title: "Short video editor", company: "Open Ear Media", initial: "O", mark: "mark-rose", pay: 2200, unit: "/ project" },
  { id: "community-content", category: "creative", title: "Community content helper", company: "Mango House Studio", initial: "M", mark: "mark-lilac", pay: 900, unit: "/ shift" },
  { id: "search-reviewer", category: "creative", title: "Search result reviewer", company: "Margin Studio", initial: "M", mark: "mark-yellow", pay: 600, unit: "/ hour" },
  { id: "ecommerce-listing", category: "creative", title: "Online shop listing assistant", company: "Sunday Studio", initial: "S", mark: "mark-terracotta", pay: 950, unit: "/ project" },
  { id: "infographic-layout", category: "creative", title: "Infographic layout helper", company: "Little Window Studio", initial: "L", mark: "mark-blue", pay: 1600, unit: "/ project" },
  { id: "caption-reviewer", category: "creative", title: "Accessibility caption reviewer", company: "Open Ear Media", initial: "O", mark: "mark-rose", pay: 800, unit: "/ project" },
  { id: "brand-assets", category: "creative", title: "Brand asset organizer", company: "Margin Studio", initial: "M", mark: "mark-yellow", pay: 750, unit: "/ project" },
  { id: "description-editor", category: "creative", title: "Product description editor", company: "Mango House Studio", initial: "M", mark: "mark-lilac", pay: 1100, unit: "/ project" },
];

const cityJobCounts = [];
while (cityJobCounts.length < 7) {
  const count = Math.floor(Math.random() * 41) + 50;
  if (!cityJobCounts.includes(count)) cityJobCounts.push(count);
}

const cities = [
  {
    id: "bengaluru",
    name: "Bengaluru",
    payFactor: 1.05,
    areas: ["Indiranagar", "Jayanagar", "Koramangala", "Whitefield", "Malleshwaram", "HSR Layout", "Yelahanka", "Banashankari", "Hebbal", "Rajajinagar"],
  },
  {
    id: "chennai",
    name: "Chennai",
    payFactor: 1,
    areas: ["Adyar", "T Nagar", "Velachery", "Anna Nagar", "Nungambakkam", "Mylapore", "OMR", "Guindy", "Egmore", "Besant Nagar"],
  },
  {
    id: "delhi",
    name: "Delhi",
    payFactor: 1.08,
    areas: ["Hauz Khas", "Saket", "Connaught Place", "Lajpat Nagar", "Dwarka", "Rohini", "Karol Bagh", "Vasant Kunj", "Greater Kailash", "Shahdara"],
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    payFactor: 1.03,
    areas: ["Jubilee Hills", "Gachibowli", "HITEC City", "Secunderabad", "Banjara Hills", "Madhapur", "Kondapur", "Kukatpally", "Begumpet", "Ameerpet"],
  },
  {
    id: "mumbai",
    name: "Mumbai",
    payFactor: 1.12,
    areas: ["Bandra", "Andheri", "Powai", "Dadar", "Colaba", "Lower Parel", "Juhu", "Santacruz", "Chembur", "Fort"],
  },
  {
    id: "pune",
    name: "Pune",
    payFactor: 1,
    areas: ["Kothrud", "Baner", "Koregaon Park", "Viman Nagar", "Hinjawadi", "Aundh", "Wakad", "Shivajinagar", "Hadapsar", "Kalyani Nagar"],
  },
  {
    id: "remote",
    name: "Remote",
    payFactor: 1,
    areas: ["Work from anywhere"],
  },
].map((city, index) => ({ ...city, jobCount: cityJobCounts[index] }));

const jobsByCity = cities.map((city) =>
  (city.id === "remote" ? remoteRoles : roles)
    .flatMap((role, roleIndex) =>
      shifts.map((shift, shiftIndex) => ({
        id: `${city.id}-${role.id}-${shift.id}`,
        category: role.category,
        location: city.id,
        company: role.company,
        initial: role.initial,
        mark: role.mark,
        title: role.title,
        type: shift.type,
        area: `${city.name}, ${city.areas[(roleIndex * shifts.length + shiftIndex) % city.areas.length]}`,
        schedule: shift.schedule,
        pay: `₹${Math.round(role.pay * city.payFactor * shift.payFactor).toLocaleString("en-IN")}`,
        unit: role.unit,
      })),
    )
    .slice(0, city.jobCount),
);

const jobs = [];
for (let index = 0; index < Math.max(...cityJobCounts); index += 1) {
  for (const cityJobs of jobsByCity) {
    if (cityJobs[index]) jobs.push(cityJobs[index]);
  }
}

const locationCounts = Object.fromEntries([
  ["all", jobs.length],
  ...cities.map((city) => [city.id, city.jobCount]),
]);

module.exports = { jobs, locationCounts };
