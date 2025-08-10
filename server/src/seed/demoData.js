// Demo categories and products
const categories = [
  { id: 'bedding', slug: 'bedding', title: 'Bedding', subtitle: 'Cozy nights, restful sleep', image: '/images/cat-bedding.svg' },
  { id: 'bath', slug: 'bath-hygiene', title: 'Bath & Hygiene', subtitle: 'Fresh and organized', image: '/images/cat-bath.svg' },
  { id: 'daily', slug: 'personal-daily', title: 'Personal & Daily Use', subtitle: 'Everyday helpers', image: '/images/cat-daily.svg' },
  { id: 'religious', slug: 'religious-shabbat', title: 'Religious & Shabbat', subtitle: 'Essentials for kedusha', image: '/images/cat-religious.svg' },
  { id: 'study', slug: 'school-study', title: 'School & Study Supplies', subtitle: 'Ready to learn', image: '/images/cat-study.svg' },
  { id: 'storage', slug: 'storage-organization', title: 'Storage & Organization', subtitle: 'Neat and tidy', image: '/images/cat-storage.svg' },
  { id: 'clothing', slug: 'clothing-basics', title: 'Clothing Basics', subtitle: 'Comfort for every day', image: '/images/cat-clothing.svg' },
];

const price = (usd, ils) => ({ priceUSD: usd, priceILS: ils });

const products = [
  { id: 'light-blanket', category: 'bedding', name: 'Light Blanket', benefit: 'Perfect for Israeli climate', image: '/images/prod-blanket-light.svg', badge: true, color: 'white', model: 'standard', ...price(29, 110) },
  { id: 'heavy-blanket', category: 'bedding', name: 'Heavy Winter Blanket', benefit: 'Warmth for colder nights', image: '/images/prod-blanket-heavy.svg', ...price(45, 169) },
  { id: 'pillow', category: 'bedding', name: 'Pillow', benefit: 'Soft comfort for better sleep', image: '/images/prod-pillow.svg', color: 'white', model: 'soft', ...price(18, 69) },
  { id: 'protector', category: 'bedding', name: 'Mattress Protector', benefit: 'Keeps the mattress fresh', image: '/images/prod-protector.svg', ...price(22, 85) },
  { id: 'sheets-2', category: 'bedding', name: 'Sheet Set (2x)', benefit: 'Easy laundry rotation', image: '/images/prod-sheets.svg', ...price(35, 135) },
  { id: 'bed-cover', category: 'bedding', name: 'Bed Cover', benefit: 'Tidy look for the room', image: '/images/prod-bedcover.svg', ...price(25, 95) },

  { id: 'towels', category: 'bath', name: 'Body + Face Towel', benefit: 'Soft and absorbent', image: '/images/prod-towels.svg', badge: true, ...price(16, 59) },
  { id: 'sandals', category: 'bath', name: 'Shower Sandals', benefit: 'Clean and safe showers', image: '/images/prod-sandals.svg', ...price(12, 45) },
  { id: 'toiletry-bag', category: 'bath', name: 'Toiletry Bag', benefit: 'Keeps items organized', image: '/images/prod-toiletry.svg', ...price(14, 55) },
  { id: 'laundry', category: 'bath', name: 'Laundry Basket', benefit: 'Room stays neat', image: '/images/prod-laundry.svg', ...price(20, 75) },
  { id: 'hygiene-kit', category: 'bath', name: 'Hygiene Kit', benefit: 'Soap, shampoo, toothpaste, toothbrush, deodorant', image: '/images/prod-hygiene.svg', ...price(28, 105) },
  { id: 'detergent', category: 'bath', name: 'Small Detergent', benefit: 'Enough for first weeks', image: '/images/prod-detergent.svg', ...price(8, 29) },

  { id: 'bottle', category: 'daily', name: 'Thermal Water Bottle', benefit: 'Hydration on the go', image: '/images/prod-bottle.svg', color: 'blue', model: '500ml', ...price(15, 55) },
  { id: 'containers', category: 'daily', name: 'Food Containers', benefit: 'Meal prep friendly', image: '/images/prod-containers.svg', ...price(14, 49) },
  { id: 'utensils', category: 'daily', name: 'Reusable Utensils', benefit: 'Eco and useful', image: '/images/prod-utensils.svg', ...price(9, 35) },
  { id: 'shabbat-bag', category: 'daily', name: 'Shabbat Food Bag', benefit: 'Carry safely on Erev Shabbat', image: '/images/prod-bag.svg', ...price(11, 39) },
  { id: 'kettle', category: 'daily', name: 'Small Kettle', benefit: 'Warm drinks anytime', image: '/images/prod-kettle.svg', ...price(22, 85) },

  { id: 'siddur', category: 'religious', name: 'Siddur', benefit: 'Daily tefillah companion', image: '/images/prod-siddur.svg', ...price(18, 69) },
  { id: 'chumash', category: 'religious', name: 'Chumash', benefit: 'Weekly parsha study', image: '/images/prod-chumash.svg', ...price(24, 92) },
  { id: 'gemara', category: 'religious', name: 'Small Gemara', benefit: 'Compact learning', image: '/images/prod-gemara.svg', ...price(26, 99) },
  { id: 'tallit-katan', category: 'religious', name: 'Tallit Katan', benefit: 'Comfortable and durable', image: '/images/prod-tallitkatan.svg', ...price(20, 79) },
  { id: 'tefillin-bag', category: 'religious', name: 'Tefillin Bag', benefit: 'Protects and carries', image: '/images/prod-tefillin.svg', ...price(19, 72) },
  { id: 'candles', category: 'religious', name: 'Shabbat Candles + Matches', benefit: 'Light at home', image: '/images/prod-candles.svg', ...price(7, 26) },
  { id: 'challah-cover', category: 'religious', name: 'Challah Cover', benefit: 'Adds warmth to Shabbat', image: '/images/prod-challah.svg', ...price(14, 55) },
  { id: 'kippah', category: 'religious', name: 'Dress Kippah', benefit: 'For Shabbat and events', image: '/images/prod-kippah.svg', ...price(9, 34) },

  { id: 'notebooks', category: 'study', name: 'Notebooks', benefit: 'Stay organized in class', image: '/images/prod-notebooks.svg', ...price(10, 38) },
  { id: 'binders', category: 'study', name: 'Binders', benefit: 'Keep papers in order', image: '/images/prod-binders.svg', ...price(12, 45) },
  { id: 'pens', category: 'study', name: 'Pens', benefit: 'Smooth writing', image: '/images/prod-pens.svg', ...price(6, 22) },
  { id: 'highlighters', category: 'study', name: 'Highlighters', benefit: 'Easy review', image: '/images/prod-highlighters.svg', ...price(6, 22) },
  { id: 'ruler', category: 'study', name: 'Ruler', benefit: 'Straight facts', image: '/images/prod-ruler.svg', ...price(3, 12) },
  { id: 'markers', category: 'study', name: 'Markers', benefit: 'Bold notes', image: '/images/prod-markers.svg', ...price(7, 26) },
  { id: 'glue', category: 'study', name: 'Glue', benefit: 'Quick fixes', image: '/images/prod-glue.svg', ...price(3, 12) },
  { id: 'scissors', category: 'study', name: 'Scissors', benefit: 'Handy tool', image: '/images/prod-scissors.svg', ...price(5, 19) },
  { id: 'backpack', category: 'study', name: 'Backpack', benefit: 'Lightweight and sturdy', image: '/images/prod-backpack.svg', ...price(32, 122) },
  { id: 'lamp', category: 'study', name: 'Desk Lamp', benefit: 'Late-night study friend', image: '/images/prod-lamp.svg', ...price(18, 69) },

  { id: 'boxes', category: 'storage', name: 'Plastic Storage Boxes', benefit: 'Keep items sorted', image: '/images/prod-boxes.svg', ...price(15, 58) },
  { id: 'fabric', category: 'storage', name: 'Foldable Fabric Storage', benefit: 'Space-saving', image: '/images/prod-fabric.svg', ...price(12, 45) },
  { id: 'garment', category: 'storage', name: 'Garment Protectors', benefit: 'Protects clothing', image: '/images/prod-garment.svg', ...price(10, 38) },
  { id: 'suitcase', category: 'storage', name: 'Suitcase / Travel Bag', benefit: 'For trips home and back', image: '/images/prod-suitcase.svg', ...price(49, 185) },

  { id: 'undershirts', category: 'clothing', name: 'Undershirts (3)', benefit: 'Comfort daily', image: '/images/prod-undershirt.svg', ...price(18, 69) },
  { id: 'socks', category: 'clothing', name: 'Socks (6)', benefit: 'Everyday basics', image: '/images/prod-socks.svg', ...price(12, 45) },
  { id: 'slippers', category: 'clothing', name: 'Slippers', benefit: 'Warm feet at night', image: '/images/prod-slippers.svg', ...price(14, 54) },
  { id: 'warm-clothes', category: 'clothing', name: 'Warm Clothes', benefit: 'Sweatshirt + pants', image: '/images/prod-warm.svg', ...price(35, 135) },
  { id: 'shabbat-clothes', category: 'clothing', name: 'Shabbat Clothes', benefit: 'Dress to feel special', image: '/images/prod-shabbatwear.svg', ...price(60, 230) },
  { id: 'umbrella', category: 'clothing', name: 'Umbrella', benefit: 'Winter-ready', image: '/images/prod-umbrella.svg', ...price(10, 38) },
];

const bundles = [
  {
    id: 'yeshiva-boy',
    name: 'Yeshiva Boy',
    description: 'Hand-picked basics for a smooth start',
    items: [
      { productId: 'light-blanket', quantity: 1 },
      { productId: 'pillow', quantity: 1 },
      { productId: 'sheets-2', quantity: 1 },
      { productId: 'towels', quantity: 1 },
      { productId: 'sandals', quantity: 1 },
      { productId: 'notebooks', quantity: 3 },
      { productId: 'pens', quantity: 1 },
    ],
  },
  {
    id: 'midrasha-girl',
    name: 'Midrasha Girl',
    description: 'A cozy and organized start',
    items: [
      { productId: 'heavy-blanket', quantity: 1 },
      { productId: 'pillow', quantity: 1 },
      { productId: 'towels', quantity: 1 },
      { productId: 'toiletry-bag', quantity: 1 },
      { productId: 'containers', quantity: 1 },
      { productId: 'backpack', quantity: 1 },
    ],
  },
  {
    id: 'shabbat-only',
    name: 'Shabbat Only Kit',
    description: 'For meaningful Shabbatot away from home',
    items: [
      { productId: 'candles', quantity: 1 },
      { productId: 'challah-cover', quantity: 1 },
      { productId: 'kippah', quantity: 1 },
    ],
  },
  {
    id: 'emergency',
    name: 'Emergency Kit',
    description: 'Essentials for just in case',
    items: [
      { productId: 'detergent', quantity: 1 },
      { productId: 'lamp', quantity: 1 },
      { productId: 'umbrella', quantity: 1 },
    ],
  },
];

export default { categories, products, bundles };


