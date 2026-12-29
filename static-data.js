(function () {
  const roles = [
    ["cafe-crew", "hospitality", "Cafe crew member", "Sunday Market", "S", "mark-terracotta", 900, "/ shift"],
    ["barista-helper", "hospitality", "Barista assistant", "Daily Crumb", "D", "mark-yellow", 180, "/ hour"],
    ["kitchen-prep", "hospitality", "Kitchen prep assistant", "Salt & Sesame", "S", "mark-terracotta", 750, "/ shift"],
    ["bakery-packing", "hospitality", "Bakery packing helper", "The Morning Loaf", "M", "mark-yellow", 700, "/ shift"],
    ["catering-crew", "hospitality", "Catering service crew", "Good Gather Events", "G", "mark-rose", 1100, "/ event"],
    ["shop-floor", "retail", "Shop floor assistant", "Paper & Pine", "P", "mark-blue", 750, "/ shift"],
    ["stockroom", "retail", "Stockroom helper", "Sunday Market", "S", "mark-blue", 800, "/ shift"],
    ["bookshop", "retail", "Bookshop weekend helper", "Margin Books", "M", "mark-lilac", 700, "/ shift"],
    ["market-delivery", "delivery", "Market delivery partner", "Green Basket Co.", "G", "mark-leaf", 180, "/ hour"],
    ["cycle-courier", "delivery", "Cycle courier", "Roundabout Local", "R", "mark-terracotta", 160, "/ hour"],
    ["grocery-packing", "delivery", "Grocery packing helper", "Green Basket Co.", "G", "mark-leaf", 650, "/ shift"],
    ["parcel-sorting", "delivery", "Parcel sorting assistant", "Parcel House", "P", "mark-blue", 190, "/ hour"],
    ["dog-walker", "care", "Neighbourhood dog walker", "Good Paws Club", "G", "mark-leaf", 350, "/ walk"],
    ["pet-visitor", "care", "Pet visit companion", "Good Paws Club", "G", "mark-leaf", 450, "/ visit"],
    ["activity-helper", "care", "After-school activity helper", "Little Steps Learning", "L", "mark-yellow", 600, "/ day"],
    ["study-buddy", "care", "Study club helper", "Little Steps Learning", "L", "mark-lilac", 500, "/ day"],
    ["elder-companion", "care", "Elder companion visitor", "Kindred Home", "K", "mark-rose", 800, "/ visit"],
    ["product-photo", "creative", "Product photo assistant", "Little Window Studio", "L", "mark-lilac", 1800, "/ day"],
    ["social-media", "creative", "Social media assistant", "Mango House Studio", "M", "mark-lilac", 2500, "/ project"],
    ["proofreader", "creative", "Short-form proofreader", "Mango House Studio", "M", "mark-blue", 1000, "/ project"],
  ];

  const shifts = [
    ["weekday", "Weekday", "Mon-Fri, 9 am-1 pm", 1],
    ["evening", "Evening", "Tue-Sat, 4-9 pm", 1.08],
    ["weekend", "Weekend", "Sat & Sun, flexible hours", 1.12],
    ["one-day", "One day", "Choose a date with the employer", 1.2],
  ];

  const cities = [
    ["bengaluru", "Bengaluru", 1.05, 51, ["Indiranagar", "Jayanagar", "Koramangala", "Whitefield", "Malleshwaram"]],
    ["chennai", "Chennai", 1, 73, ["Adyar", "T Nagar", "Velachery", "Anna Nagar", "Nungambakkam"]],
    ["delhi", "Delhi", 1.08, 86, ["Hauz Khas", "Saket", "Connaught Place", "Lajpat Nagar", "Dwarka"]],
    ["hyderabad", "Hyderabad", 1.03, 55, ["Jubilee Hills", "Gachibowli", "HITEC City", "Secunderabad", "Banjara Hills"]],
    ["mumbai", "Mumbai", 1.12, 56, ["Bandra", "Andheri", "Powai", "Dadar", "Colaba"]],
    ["pune", "Pune", 1, 61, ["Kothrud", "Baner", "Koregaon Park", "Viman Nagar", "Hinjawadi"]],
    ["remote", "Remote", 1, 80, ["Work from anywhere"]],
  ];

  function roleData(role) {
    return { id: role[0], category: role[1], title: role[2], company: role[3], initial: role[4], mark: role[5], pay: role[6], unit: role[7] };
  }

  const jobs = [];
  for (const city of cities) {
    const [location, name, cityFactor, count, areas] = city;
    const cityRoles = location === "remote"
      ? roles.filter((role) => role[1] === "creative")
      : roles;

    let index = 0;
    while (index < count) {
      for (let roleIndex = 0; roleIndex < cityRoles.length && index < count; roleIndex += 1) {
        for (let shiftIndex = 0; shiftIndex < shifts.length && index < count; shiftIndex += 1) {
          const role = roleData(cityRoles[roleIndex]);
          const shift = shifts[shiftIndex];
          jobs.push({
            id: `${location}-${role.id}-${shift[0]}-${index}`,
            category: role.category,
            location,
            company: role.company,
            initial: role.initial,
            mark: role.mark,
            title: role.title,
            type: shift[1],
            area: `${name}, ${areas[(roleIndex * shifts.length + shiftIndex) % areas.length]}`,
            schedule: shift[2],
            pay: `₹${Math.round(role.pay * cityFactor * shift[3]).toLocaleString("en-IN")}`,
            unit: role.unit,
          });
          index += 1;
        }
      }
    }
  }

  const locationCounts = Object.fromEntries([
    ["all", jobs.length],
    ...cities.map((city) => [city[0], city[3]]),
  ]);

  window.WorkZoneStaticData = { jobs, locationCounts };
})();
