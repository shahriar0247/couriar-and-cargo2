/** Balaka Express flyers from their Facebook page, newest first. Set `ended` once an offer's date has passed. */
export type Flyer = {
  image: string;
  label: string;
  title: string;
  price?: string;
  points: string[];
  date?: string;
  ended?: boolean;
};

const f = (name: string) => `/images/flyers/${name}.webp`;

export const flyers: Flyer[] = [
  {
    image: f("both-ways"), label: "What we do",
    title: "Canada to Bangladesh. Bangladesh to Canada.",
    points: ["Personal goods, gifts, documents, books and electronics", "Commercial samples and cargo", "Tours and travels, with a free consultation"],
  },
  {
    image: f("destinations"), label: "Destinations",
    title: "We also ship from Toronto to 12 more countries.",
    points: ["Asia: India, Pakistan, Nepal, Sri Lanka, Philippines, Vietnam", "Middle East and Africa: Saudi Arabia, UAE, Qatar, Ethiopia, Eritrea, Uganda", "Airport-to-airport or terminal pickup"],
  },
  {
    image: f("gift-december"), label: "Gifts",
    title: "A gift is not just a product. It is a feeling.",
    price: "$16 per kg", date: "16 December shipment", ended: true,
    points: ["Toronto to Dhaka", "We deliver your gift to your loved ones with care"],
  },
  {
    image: f("victory-day-discount"), label: "Victory Day",
    title: "Victory Day special discount.",
    price: "$16 per kg", date: "16 December", ended: true,
    points: ["Send goods from Toronto to Dhaka", "Limited time offer"],
  },
  {
    image: f("victory-day-english"), label: "Victory Day parcels",
    title: "Parcels for $16 per kg.",
    price: "$16 per kg", date: "16 December shipment", ended: true,
    points: ["Toronto to Dhaka", "Laptops, mobiles, watches, perfume and gifts"],
  },
  {
    image: f("victory-day-bangla"), label: "বিজয় দিবস",
    title: "The Victory Day offer, in Bangla.",
    price: "$16 per kg", date: "16 December shipment", ended: true,
    points: ["Parcels from Toronto to Dhaka", "Balaka Express values your feelings"],
  },
  {
    image: f("november-shipment"), label: "November",
    title: "Send your love from Toronto to Dhaka.",
    price: "$17 per kg", date: "15 November shipment", ended: true,
    points: ["General cargo, also $7.72 per pound", "Wedding and festival gifts, watches, cosmetics, perfume, electronics, mobiles and bags"],
  },
  {
    image: f("october-shipment"), label: "October",
    title: "Send your love from Toronto to Dhaka.",
    price: "$17 per kg", date: "30 October shipment", ended: true,
    points: ["General cargo", "Wedding and festival gifts, watches, cosmetics, perfume and bags"],
  },
  {
    image: f("business-card"), label: "Our card",
    title: "No box is too heavy for love.",
    points: ["Courier, cargo, tours and travels", "60 Danforth Road", "416-474-1613"],
  },
];

/** Offers and rates Balaka posted in writing on Facebook. */
export const offers = [
  { value: "Discount", title: "International students", body: "Show your student ID or enrolment letter when you book. You get a special price and priority." },
  { value: "100 kg+", title: "Heavy and commercial cargo", body: "We give you a special rate for shipments of 100 kg, 500 kg and 1,000 kg or more." },
  { value: "$14 per kg", title: "Clothes, Dhaka to Toronto", body: "For ordinary clothes from January. The December price is $13 per kg." },
  { value: "$22 per kg", title: "Dry food, Dhaka to Toronto", body: "Bring dry food from home to Canada." },
];
