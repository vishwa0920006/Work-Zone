const roles = [
  { id: "delivery-boy", category: "delivery", title: "Delivery executive", company: "Swiggy Local", initial: "S", mark: "mark-terracotta", pay: 700, unit: "/ shift" },
  { id: "e-rickshaw-driver", category: "driving", title: "E-rickshaw driver", company: "City Move", initial: "C", mark: "mark-yellow", pay: 900, unit: "/ shift" },
  { id: "private-driver", category: "driving", title: "Part-time private driver", company: "QuickDrive", initial: "Q", mark: "mark-blue", pay: 1200, unit: "/ day" },
  { id: "cab-driver", category: "driving", title: "Weekend cab driver", company: "Metro Cabs", initial: "M", mark: "mark-leaf", pay: 1100, unit: "/ shift" },
  { id: "watchman", category: "security", title: "Night watchman", company: "Aaradhya Security", initial: "A", mark: "mark-lilac", pay: 1000, unit: "/ night" },
  { id: "society-security", category: "security", title: "Society security guard", company: "Raksha Services", initial: "R", mark: "mark-blue", pay: 950, unit: "/ shift" },
  { id: "parking-attendant", category: "security", title: "Parking attendant", company: "SafePark India", initial: "S", mark: "mark-rose", pay: 650, unit: "/ shift" },
  { id: "housekeeping", category: "hospitality", title: "Housekeeping assistant", company: "UrbanStay", initial: "U", mark: "mark-terracotta", pay: 800, unit: "/ shift" },
  { id: "catering-helper", category: "hospitality", title: "Catering helper", company: "Shaadi Rasoi", initial: "S", mark: "mark-yellow", pay: 900, unit: "/ event" },
  { id: "store-helper", category: "retail", title: "Retail store helper", company: "Apna Kirana", initial: "A", mark: "mark-leaf", pay: 750, unit: "/ shift" },
  { id: "billing-counter", category: "retail", title: "Billing counter assistant", company: "Bazaar Plus", initial: "B", mark: "mark-blue", pay: 850, unit: "/ shift" },
  { id: "grocery-packer", category: "delivery", title: "Grocery packing assistant", company: "BigBasket Zone", initial: "B", mark: "mark-leaf", pay: 650, unit: "/ shift" },
  { id: "event-setup", category: "hospitality", title: "Event setup crew", company: "Shubh Events", initial: "S", mark: "mark-rose", pay: 950, unit: "/ event" },
  { id: "elder-care", category: "care", title: "Elder care assistant", company: "Saathi Home Care", initial: "S", mark: "mark-lilac", pay: 900, unit: "/ visit" },
  { id: "child-care", category: "care", title: "After-school child helper", company: "Little India Learning", initial: "L", mark: "mark-yellow", pay: 700, unit: "/ day" },
  { id: "office-boy", category: "care", title: "Office assistant", company: "Namma Services", initial: "N", mark: "mark-blue", pay: 700, unit: "/ day" },
  { id: "data-entry", category: "creative", title: "Home-based data entry", company: "Digital Desk", initial: "D", mark: "mark-lilac", pay: 800, unit: "/ project" },
  { id: "digital-support", category: "creative", title: "Freelance digital support", company: "Tech Sahay", initial: "T", mark: "mark-blue", pay: 1200, unit: "/ project" },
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

const cityJobCounts = [51, 72, 68, 55, 56, 61, 70];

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
