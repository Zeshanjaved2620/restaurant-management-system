export const MENU_CATEGORIES = [
  {
    name: "Starters",
    icon: "🥗",
    items: [
      { name: "Seekh Kebab Platter", desc: "Spiced minced meat on skewers, served with mint chutney", price: "Rs 850", badge: "Chef's Pick" },
      { name: "Crispy Samosa Trio", desc: "Golden fried pastry with spiced potato & peas", price: "Rs 450", badge: "" },
      { name: "Dahi Bhalla", desc: "Lentil dumplings in yogurt with tamarind drizzle", price: "Rs 520", badge: "Popular" },
      { name: "Peshwari Chapli Kebab", desc: "Flat beef patties with pomegranate seeds & herbs", price: "Rs 780", badge: "" },
    ],
  },
  {
    name: "Main Course",
    icon: "🍛",
    items: [
      { name: "Zaiqa Special Karahi", desc: "Tender gosht slow-cooked in tomato-ginger masala, clay pot served", price: "Rs 2,200", badge: "Signature" },
      { name: "Dum Biryani", desc: "Fragrant basmati with saffron, whole spices & marinated chicken", price: "Rs 1,800", badge: "Best Seller" },
      { name: "Nihari", desc: "Overnight slow-cooked beef shank, bone marrow, crispy onions", price: "Rs 1,600", badge: "" },
      { name: "Paya Curry", desc: "Traditional trotters in rich spiced broth, served with naan", price: "Rs 1,400", badge: "" },
      { name: "Butter Chicken", desc: "Creamy tomato-based chicken curry, tandoor-kissed", price: "Rs 1,650", badge: "Popular" },
      { name: "Saag Paneer", desc: "Spiced spinach with fresh cottage cheese, makhan topped", price: "Rs 1,100", badge: "Vegetarian" },
    ],
  },
  {
    name: "BBQ & Grill",
    icon: "🔥",
    items: [
      { name: "Whole Roasted Lamb", desc: "Slow-cooked 4-hour lamb, smoked with apple wood", price: "Rs 12,000", badge: "Pre-order" },
      { name: "Mixed Grill Platter", desc: "Tikka, seekh, boti & malai boti for 2 persons", price: "Rs 3,200", badge: "For 2" },
      { name: "Tandoori Pomfret", desc: "Whole fish marinated in saffron yogurt, clay oven", price: "Rs 2,800", badge: "Seafood" },
      { name: "Achari Chicken Wings", desc: "12 wings in pickle-spiced marinade, grilled crisp", price: "Rs 1,200", badge: "" },
    ],
  },
  {
    name: "Breads",
    icon: "🫓",
    items: [
      { name: "Peshwari Naan", desc: "Sweet naan stuffed with coconut, almonds & raisins", price: "Rs 320", badge: "" },
      { name: "Tandoori Paratha", desc: "Whole wheat layered bread from clay oven", price: "Rs 180", badge: "" },
      { name: "Roghni Naan", desc: "Sesame-topped buttery naan, baked in tandoor", price: "Rs 200", badge: "Popular" },
    ],
  },
  {
    name: "Desserts",
    icon: "🍮",
    items: [
      { name: "Zaiqa Gulab Jamun", desc: "Rose-water soaked milk dumplings, pistachio topped", price: "Rs 480", badge: "" },
      { name: "Phirni", desc: "Chilled ground rice pudding in clay bowls with saffron", price: "Rs 420", badge: "Traditional" },
      { name: "Shahi Tukray", desc: "Bread pudding soaked in condensed milk, cardamom", price: "Rs 520", badge: "Chef's Pick" },
    ],
  },
  {
    name: "Beverages",
    icon: "🧃",
    items: [
      { name: "Kashmiri Chai", desc: "Pink tea with cardamom, pistachios & cream", price: "Rs 350", badge: "" },
      { name: "Mango Lassi", desc: "Thick yogurt blended with Chaunsa mangoes", price: "Rs 380", badge: "Seasonal" },
      { name: "Rooh Afza Sharbat", desc: "Classic rose syrup drink with basil seeds", price: "Rs 280", badge: "" },
    ],
  },
];

export const SPECIALS = [
  { name: "Monday Karahi Night", desc: "Buy one Karahi get 50% off second", icon: "🍲", tag: "MON", color: "#C9A84C" },
  { name: "Family Biryani Deal", desc: "Full deg biryani + 6 drinks + 2 desserts", icon: "👨‍👩‍👧‍👦", tag: "TUE–THU", color: "#6B1A2B" },
  { name: "Weekend BBQ Feast", desc: "Unlimited BBQ buffet every Fri–Sat night", icon: "🔥", tag: "FRI–SAT", color: "#2C5F2E" },
  { name: "Sunday Brunch Special", desc: "Full breakfast spread + Nihari + Halwa Puri", icon: "🌅", tag: "SUN", color: "#7B5EA7" },
];

export const EVENTS = [
  { title: "Eid-ul-Adha Special Dinner", date: "July 8, 2025", desc: "A royal feast celebrating Eid with whole roasted lamb, traditional sweets & live qawwali.", seats: "Limited – 60 seats", img: "🎉" },
  { title: "Chef's Table Night", date: "Every Last Friday", desc: "Exclusive 8-course tasting menu by Head Chef Tariq Mahmood. Wine & chai pairing included.", seats: "Only 12 seats", img: "👨‍🍳" },
  { title: "Cooking Masterclass", date: "July 20, 2025", desc: "Learn to cook authentic Biryani & Karahi from our chefs. Ingredients included.", seats: "20 spots left", img: "📚" },
  { title: "Sufi Music Evening", date: "August 3, 2025", desc: "Live Qawwali & classical Sufi music with a 3-course dinner. An evening to remember.", seats: "40 seats", img: "🎵" },
];

export const TESTIMONIALS = [
  { name: "Ayesha Malik", role: "Food Blogger", text: "The Zaiqa Special Karahi is the best I've had in the city. The clay pot presentation, the aroma—absolute perfection. I bring every guest here.", rating: 5, avatar: "A" },
  { name: "Bilal Ahmed", role: "Regular Customer", text: "Been coming here for 3 years. The consistency is incredible. The staff remembers your name and your order. This is what hospitality looks like.", rating: 5, avatar: "B" },
  { name: "Sana Raza", role: "Food Critic – Dawn", text: "Zaiqa has redefined Pakistani fine dining. The Dum Biryani deserves a national award. Interiors are stunning, service impeccable.", rating: 5, avatar: "S" },
  { name: "Usman Khan", role: "Corporate Client", text: "Hosted our company dinner here—150 guests. The catering team handled everything flawlessly. Zero complaints, maximum praise. Thank you Zaiqa!", rating: 5, avatar: "U" },
  { name: "Fatima Qureshi", role: "Verified Reviewer", text: "Visited for my anniversary. The staff had set up flower petals and a complimentary dessert. The surprise and thoughtfulness made our night magical.", rating: 5, avatar: "F" },
];

export const PHOTOS = [
  { emoji: "🍛", label: "Dum Biryani", color: "#8B4513" },
  { emoji: "🔥", label: "Tandoor BBQ", color: "#B22222" },
  { emoji: "🍢", label: "Seekh Kebab", color: "#6B1A2B" },
  { emoji: "🫕", label: "Zaiqa Karahi", color: "#C9A84C" },
  { emoji: "🫓", label: "Fresh Naan", color: "#D2691E" },
  { emoji: "🍮", label: "Shahi Tukray", color: "#4A235A" },
  { emoji: "🧆", label: "Crispy Samosa", color: "#2E8B57" },
  { emoji: "☕", label: "Kashmiri Chai", color: "#A0522D" },
];