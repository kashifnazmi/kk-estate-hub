const cities = [
  "Lucknow", "Noida", "Delhi", "Gurugram", "Kanpur",
  "Mumbai", "Pune", "Bengaluru", "Hyderabad", "Jaipur",
];

const areas = [
  "Gomti Nagar", "Sector 62", "Dwarka", "Sohna Road", "Civil Lines",
  "Andheri", "Hinjewadi", "Whitefield", "Gachibowli", "Vaishali Nagar",
];

const types = ["Villa", "Apartment", "Commercial"];

const statusList = ["FEATURED", "NEW", "HOT DEAL", "SOLD"];

const images = [
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
];

const properties = Array.from({ length: 100 }, (_, index) => {
  const id = index + 1;
  const type = types[index % types.length];
  const city = cities[index % cities.length];
  const area = areas[index % areas.length];
  const status = statusList[index % statusList.length];

  const priceValue =
    type === "Villa"
      ? 90 + index * 2
      : type === "Apartment"
      ? 35 + index
      : 50 + index;

  return {
    id,
    title: `${type} Property ${id}`,
    location: `${area}, ${city}`,
    price:
      priceValue >= 100
        ? `₹${(priceValue / 100).toFixed(2)} Cr`
        : `₹${priceValue} Lakh`,
    priceValue,
    type,
    status,
    beds: type === "Commercial" ? 0 : (index % 4) + 2,
    baths: (index % 3) + 1,
    area: `${900 + index * 35} sq.ft`,
    image: images[index % images.length],
  };
});

export default properties;