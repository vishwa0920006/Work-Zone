(function () {
  const roles = [
    ["delivery-boy", "delivery", "Delivery executive", "Swiggy Local", "S", "mark-orange", 700, "/ shift"],
    ["e-rickshaw-driver", "driving", "E-rickshaw driver", "City Move", "C", "mark-yellow", 900, "/ shift"],
    ["private-driver", "driving", "Part-time private driver", "QuickDrive", "Q", "mark-blue", 1200, "/ day"],
    ["cab-driver", "driving", "Weekend cab driver", "Metro Cabs", "M", "mark-leaf", 1100, "/ shift"],
    ["watchman", "security", "Night watchman", "Aaradhya Security", "A", "mark-lilac", 1000, "/ night"],
    ["society-security", "security", "Society security guard", "Raksha Services", "R", "mark-blue", 950, "/ shift"],
    ["parking-attendant", "security", "Parking attendant", "SafePark India", "S", "mark-rose", 650, "/ shift"],
    ["housekeeping", "hospitality", "Housekeeping assistant", "UrbanStay", "U", "mark-terracotta", 800, "/ shift"],
    ["catering-helper", "hospitality", "Catering helper", "Shaadi Rasoi", "S", "mark-yellow", 900, "/ event"],
    ["store-helper", "retail", "Retail store helper", "Apna Kirana", "A", "mark-leaf", 750, "/ shift"],
    ["billing-counter", "retail", "Billing counter assistant", "Bazaar Plus", "B", "mark-blue", 850, "/ shift"],
    ["grocery-packer", "delivery", "Grocery packing assistant", "BigBasket Zone", "B", "mark-leaf", 650, "/ shift"],
    ["event-setup", "hospitality", "Event setup crew", "Shubh Events", "S", "mark-rose", 950, "/ event"],
    ["elder-care", "care", "Elder care assistant", "Saathi Home Care", "S", "mark-lilac", 900, "/ visit"],
    ["child-care", "care", "After-school child helper", "Little India Learning", "L", "mark-yellow", 700, "/ day"],
    ["office-boy", "care", "Office assistant", "Namma Services", "N", "mark-blue", 700, "/ day"],
    ["data-entry", "creative", "Home-based data entry", "Digital Desk", "D", "mark-lilac", 800, "/ project"],
    ["digital-support", "creative", "Freelance digital support", "Tech Sahay", "T", "mark-blue", 1200, "/ project"],
  ];

  const shifts = [
    ["weekday", "Weekday", "Mon-Fri, 9 am-1 pm", 1],
    ["evening", "Evening", "Tue-Sat, 4-9 pm", 1.08],
    ["weekend", "Weekend", "Sat & Sun, flexible hours", 1.12],
    ["one-day", "One day", "Choose a date with the employer", 1.2],
  ];

  const cities = [
    ["bengaluru", "Bengaluru", 1.05, 51, ["Indiranagar", "Jayanagar", "Koramangala", "Whitefield", "Malleshwaram"]],
    ["chennai", "Chennai", 1, 72, ["Adyar", "T Nagar", "Velachery", "Anna Nagar", "Nungambakkam"]],
    ["delhi", "Delhi", 1.08, 68, ["Hauz Khas", "Saket", "Connaught Place", "Lajpat Nagar", "Dwarka"]],
    ["hyderabad", "Hyderabad", 1.03, 55, ["Jubilee Hills", "Gachibowli", "HITEC City", "Secunderabad", "Banjara Hills"]],
    ["mumbai", "Mumbai", 1.12, 56, ["Bandra", "Andheri", "Powai", "Dadar", "Colaba"]],
    ["pune", "Pune", 1, 61, ["Kothrud", "Baner", "Koregaon Park", "Viman Nagar", "Hinjawadi"]],
    ["remote", "Remote", 1, 70, ["Work from anywhere"]],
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
