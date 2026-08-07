// Verified facts only — sourced from the restaurant's Google Maps listing
// and ttatl.com/lawrenceville + ttatl.com/menu. No prices, no invented history.

export const restaurant = {
  name: "Tacos & Tequilas Mexican Grill",
  location: "Lawrenceville",
  address: {
    street: "1180 Scenic Hwy N",
    city: "Lawrenceville",
    state: "GA",
    zip: "30045",
    full: "1180 Scenic Hwy N, Lawrenceville, GA 30045",
  },
  phone: "(404) 400-3659",
  phoneHref: "tel:+14044003659",
  email: "lawrenceville@ttatl.com",
  emailHref: "mailto:lawrenceville@ttatl.com",
  lat: 33.9029446,
  lng: -84.0039762,
  rating: 4.8,
  reviewCount: 9010,
  priceRange: "$10–30 per person",
  cuisine: "Mexican Restaurant",
  attributes: ["Latino-owned", "LGBTQ+ friendly", "Dine-in", "Takeaway", "No-contact delivery"],
  googleMapsUrl:
    "https://www.google.com/maps/place/Tacos+%26+Tequilas+Mexican+Grill/@33.9029446,-84.0039762,17z",
  mapEmbedUrl: "https://www.google.com/maps?q=33.9029446,-84.0039762&output=embed",
  officialSite: "https://ttatl.com/lawrenceville",
  hours: [
    { days: "Monday – Wednesday", time: "11:00 am – 10:00 pm" },
    { days: "Thursday", time: "11:00 am – 10:30 pm" },
    { days: "Friday – Saturday", time: "11:00 am – 12:00 am" },
    { days: "Sunday", time: "11:00 am – 10:00 pm" },
  ],
};

export const reviews = {
  named: [
    {
      name: "Jeff Allen",
      badge: "Local Guide",
      quote:
        "First time visitor and the food was fantastic... The lunch crowd was very small so the service was quick and professional. My wife had the chicken bowl...",
    },
    {
      name: "MaryAnne Hinkle",
      badge: "Local Guide",
      quote:
        "Ron was absolutely, beyond a shadow of a doubt, one of the very best attentive servers my husband and I have had in such a long time. He was consistent, kind, and most of all incredibly professional.",
    },
    {
      name: "Jennifer Stewart",
      badge: "Local Guide",
      quote:
        "We are frequent flyers at this restaurant. Great menu with plenty of variety; nice portions sizes. Servers are responsive and will give honest opinions/suggestions on menu items.",
    },
  ],
  excerpts: [
    "Service was a bit slow but we enjoyed the atmosphere and the food.",
    "We ordered queso, fajitas, quesadillas, kids taco, and a special.",
    "We had calamari, chicken tacos, and fish tacos with beans and rice.",
  ],
};

export const popularDishes = ["Tampiqueña Steak", "Mimosa Special Brunch"];

export const menu = [
  {
    category: "Chips + Dips",
    items: [
      { name: "Classic Cheese Dip", desc: "With or without jalapeños." },
      {
        name: "T&T Cheese Dip",
        desc: "Topped with grilled steak, shrimp & chicken, served with warm tortillas.",
      },
      {
        name: "Guacamole",
        desc: "Smashed avocado, onions, tomatoes, sea salt, jalapeño & lime — add crispy pork belly and cotija cheese.",
      },
      {
        name: "Sweet Plantain Delight",
        desc: "Plantains & grilled cheese with agave nectar.",
      },
    ],
  },
  {
    category: "Tacos",
    note: "3 per order, served with rice and beans",
    items: [
      {
        name: "Southern Tacos",
        desc: "Fried chicken, chipotle mayo, sliced avocado, pico de gallo.",
      },
      {
        name: "Tacos al Pastor",
        desc: "Grilled pork adobada, pineapple, cilantro, pickled red onions, salsa verde.",
      },
      {
        name: "Tacos de Carnitas",
        desc: "Shredded pork, cilantro, onions, salsa verde.",
      },
      {
        name: "Fried Avocado Tacos",
        desc: "Breaded avocado, grilled cheese, chipotle salsa.",
      },
      {
        name: "Grilled Fish Tacos",
        desc: "Grilled tilapia, avocado, chipotle mayo, pico de gallo.",
      },
      {
        name: "Baja Style Crispy Fish Tacos",
        desc: "Crispy fried tilapia, shaved cabbage, jalapeño crema, cilantro.",
      },
      {
        name: "Crispy Shrimp Tacos",
        desc: "Breaded shrimp, chipotle mayo, pickled red onions & jalapeños.",
      },
      {
        name: "Tacos de Birria",
        desc: "Slow cooked prime chuck beef, Monterey jack cheese, red onions, consommé.",
      },
      {
        name: "Tacos de Pork Belly",
        desc: "Pork belly, red cabbage, radish, pickled red onions, sweet chili sauce & morita mayo.",
      },
      {
        name: "Grilled Steak Tacos al Carbon",
        desc: "Grilled steak, salsa verde, onions, cilantro.",
      },
      {
        name: "Campechana Tacos",
        desc: "Chorizo & grilled steak, shredded cheese, cilantro, jalapeño crema.",
      },
      {
        name: "Street Tacos",
        desc: "Ground beef sautéed with salsa verde, fresh onions and cilantro.",
      },
      {
        name: "Veggie Tacos",
        desc: "Sweet potatoes, cauliflower, pumpkin seeds, radish & lime aioli.",
      },
    ],
  },
  {
    category: "Botanas / Appetizers",
    items: [
      {
        name: "Ahi Tuna Tostada",
        desc: "Sushi grade spicy tuna, avocado, morita aioli.",
      },
      {
        name: "T&T Shrimp Cocktail",
        desc: "Mexican style cocktail sauce, diced avocado & chips.",
      },
      {
        name: "Empanadas",
        desc: "3pc — choice of chicken tinga, mushroom & cheese, or beef, with cilantro & jalapeño sauce.",
      },
      {
        name: "Elotes",
        desc: "Grilled corn on the cob, cilantro lime butter & cotija cheese.",
      },
      {
        name: "Steak Aguachile",
        desc: "Steak, serrano pepper, cilantro, onions, avocado & corn tostadas.",
      },
      {
        name: "Crispy Brussels Sprouts",
        desc: "Chorizo, fried sprouts, sweet and spicy peppers.",
      },
      {
        name: "Lime Fried Calamari",
        desc: "Crispy fried calamari with jalapeño & cilantro cream.",
      },
      {
        name: "Taquitos de Pollo Tradicionales",
        desc: "Rolled fried corn tortilla tacos, cheese dip, pico de gallo, lettuce, sour cream, salsa verde, shredded cheese.",
      },
      {
        name: "Nachos Grandes",
        desc: "Mexi-beans, shredded chicken or ground beef, cheese dip, lettuce, tomato, jalapeños, cilantro, sour cream.",
      },
      {
        name: "T&T Fajita Nachos",
        desc: "Choice of meat, grilled onions and peppers, cheese dip, lettuce, tomato, cilantro, jalapeños, sour cream.",
      },
    ],
  },
  {
    category: "Salads + Soups",
    items: [
      {
        name: "T&T Ensalada Mixta",
        desc: "Mixed greens, cabbage, carrots, tomato, avocado, bacon, cheese, tortilla strips — with grilled chicken or steak.",
      },
      {
        name: "Apple Kale Salad",
        desc: "Kale, Caesar dressing, radish, cranberries, pecans, parmesan, apples.",
      },
      {
        name: "Taco Loco Salad",
        desc: "Giant crispy taco shell, seasoned shredded chicken or beef, cheese dip, lettuce, cilantro, sour cream.",
      },
      {
        name: "Shrimp Chipotle Salad",
        desc: "Chipotle grilled shrimp, mixed greens, avocado, roasted corn, bacon, pickled red onions, carrots.",
      },
      {
        name: "Chicken Tortilla Soup",
        desc: "Chicken broth, pulled chicken, avocado, rice, pico de gallo, tortilla strips.",
      },
      {
        name: "Caldo del Golfo",
        desc: "Seafood soup — shrimp, calamari, fish fillet, crispy tortilla strips, avocado, cilantro.",
      },
    ],
    footnote:
      "House dressings: mango vinaigrette, chipotle vinaigrette, agave lime ranch, Caesar.",
  },
  {
    category: "Grilled Specialties",
    items: [
      {
        name: "Pescado y Camarones",
        desc: "Flash fried tilapia and shrimp diablo with cheese dip, grilled vegetables, Mexi-rice.",
      },
      {
        name: "Mango Salmon",
        desc: "Atlantic salmon with mango-tequila salsa, grilled vegetables, cilantro rice.",
      },
      {
        name: "Chimichurri Chicken",
        desc: "Grilled chicken breast, chimichurri salsa, grilled vegetables, Mexi-rice, black beans, pickled red onions.",
      },
      {
        name: "Pollo Ranchero",
        desc: "Grilled chicken on onions and peppers, melted cheese, ranchero sauce, Mexi-rice & beans.",
      },
      {
        name: "Tampiqueña Steak",
        desc: "Marinated grilled steak, cheese enchilada, Mexi-rice, beans, guacamole, topped with a sunny-side-up egg.",
      },
      {
        name: "Zacatecano Steak",
        desc: "Marinated grilled steak on onions and peppers, grilled shrimp, melted queso, avocado, salsa ranchera, Mexi-rice & beans.",
      },
      {
        name: "Steak or Chicken Poblano Pepper",
        desc: "Cheese-stuffed poblano pepper, roasted corn, salsa ranchera.",
      },
      {
        name: "Parrillada MX",
        desc: "Steak, grilled chicken, chorizo, tostones, grilled cheese, chile toreado, corn, radish, chimichurri, aioli — serves 2.",
      },
    ],
  },
  {
    category: "Fajitas",
    note: "Sizzling, with roasted onions & peppers, warm tortillas, guacamole, pico de gallo, sour cream, rice & beans",
    items: [
      { name: "Steak Fajitas", desc: "" },
      { name: "Shrimp Fajitas", desc: "" },
      { name: "Campechano Fajitas", desc: "Carnitas, chicken, chorizo." },
      { name: "Chicken Fajitas", desc: "" },
      { name: "Carnitas Fajitas", desc: "" },
      { name: "Texas Trio Fajitas", desc: "Steak, chicken, shrimp." },
      {
        name: "Veggie Fajitas",
        desc: "Zucchini, mushroom, cauliflower, tomatoes, peppers, onions.",
      },
    ],
  },
  {
    category: "Bowls",
    items: [
      {
        name: "Avocado Bowl",
        desc: "Cilantro rice, avocado, carrots, green onions, radish, cranberries, serrano peppers, with raw tuna or grilled shrimp.",
      },
      {
        name: "Fajita Rice Bowl",
        desc: "Grilled chicken, Mexi-rice, cheese dip, sour cream, guacamole, pico de gallo, sweet plantains, peppers & onions.",
      },
      {
        name: "Chicken Bowl",
        desc: "Mexican rice, black beans, grilled chicken, red cabbage, carrot, cilantro, pickled radish, pineapple.",
      },
      {
        name: "Veggie Bowl",
        desc: "Cilantro rice, radish, sweet potatoes, watercress, cranberry, pumpkin seeds, cauliflower.",
      },
    ],
  },
  {
    category: "Burritos",
    items: [
      { name: "Burrito Ranchero", desc: "" },
      { name: "Burrito Supreme", desc: "" },
      { name: "T&T Burrito", desc: "" },
      { name: "Skillet Naked Burrito", desc: "" },
      {
        name: "Burrito Marinero",
        desc: "Shrimp, tilapia, pico de gallo, cheese dip, salsa ranchera, rice & beans.",
      },
    ],
  },
  {
    category: "Mexican Specialties",
    items: [
      { name: "Enchiladas Supremas", desc: "" },
      { name: "Enchiladas Verdes", desc: "" },
      { name: "Chimichanga", desc: "" },
      { name: "Quesadilla", desc: "" },
      {
        name: "Mexican Hamburguesa con Queso",
        desc: "8oz Angus beef burger, avocado, jalapeños, bacon, cheddar, lettuce, tomato, served with fries.",
      },
    ],
  },
  {
    category: "Desserts",
    items: [
      {
        name: "Brownie",
        desc: "Vanilla ice cream, chocolate fudge, caramel, whipped cream.",
      },
      {
        name: "Churros",
        desc: "Cinnamon sugar, chocolate & caramel dip, whipped cream.",
      },
      {
        name: "Flan",
        desc: "Mexican custard, caramelized sauce, whipped cream.",
      },
      { name: "Bread Pudding", desc: "Custard, ice cream." },
    ],
  },
  {
    category: "Kids Menu",
    items: [
      { name: "Taco", desc: "" },
      { name: "Burrito", desc: "" },
      { name: "Enchilada", desc: "" },
      { name: "Mexicanito", desc: "Cheeseburger or chicken sandwich with fries." },
      { name: "Grilled Chicken", desc: "With fries." },
      { name: "Junior Cheese Quesadilla", desc: "" },
      { name: "Mini Nachos", desc: "" },
      { name: "Chicken Fingers", desc: "" },
      { name: "T&T Kids Burrito", desc: "" },
    ],
  },
  {
    category: "Weekend Brunch",
    note: "Saturday & Sunday, 11am – 3pm",
    items: [
      { name: "Chorizo Tacos", desc: "" },
      { name: "T&T Breakfast Skillet", desc: "" },
      { name: "Huevos Divorciados Skillet", desc: "" },
      { name: "Sunshine Quesadilla", desc: "" },
      { name: "Mimosas", desc: "Available — ask your server." },
    ],
  },
];

export const drinks = {
  margaritas: [
    "Texas T&T",
    "House Specialty Flight — Mango, Texas, Strawberry (three 8oz glasses)",
    "Skinny Margarita",
    "Jalapeño Margarita",
    "Coconut Margarita",
    "Watermelon Margarita",
    "Hennessy Margarita",
    "Al Pastor Margarita",
    "Sangririta — sangria topped with T&T Margarita",
    "Beerrita",
    "Blanco Margarita",
  ],
  cocktails: ["Mezcal Old Fashioned", "Tropicana Twist", "Brisa del Mar"],
  tequilas: [
    "Herradura",
    "Lunazul",
    "1800",
    "Patrón",
    "Don Julio",
    "El Jimador",
    "Casamigos",
    "Clase Azul",
    "Don Julio 1942",
    "Gran Patrón",
    "Avión Extra 44 Añejo",
  ],
  beer: {
    draft: [
      "Dos XX Amber",
      "Dos XX Lager",
      "Miller Lite",
      "Blue Moon",
      "Tepache",
      "Tropicalia",
      "Taco Tuesday Mexican Lager",
    ],
    bottled: [
      "Coors Light",
      "Budweiser",
      "Bud Light",
      "Corona",
      "Corona Light",
      "Tecate",
      "Negra Modelo",
      "Modelo",
      "Pacifico",
      "Heineken",
      "Michelob Ultra",
    ],
    craft: ["SweetWater"],
  },
  wine: {
    white: ["Pinot Grigio", "Sauvignon Blanc", "Chardonnay"],
    rose: ["Rosé"],
    red: ["Pinot Noir", "Merlot", "Malbec Reserve", "Cabernet Sauvignon"],
    sparkling: ["Prosecco"],
  },
  aguasFrescas: [
    "Strawberry",
    "Mango",
    "Guava",
    "Peach",
    "Tamarindo",
    "Piña Colada",
    "Jamaica (Hibiscus)",
    "Horchata",
    "Passion Fruit",
  ],
};

export const signatureDishes = [
  {
    name: "Tampiqueña Steak",
    desc: "Marinated grilled steak, cheese enchilada, Mexi-rice, beans, guacamole, topped with a sunny-side-up egg.",
    tag: "Most Popular",
    image:
      "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Tacos de Birria",
    desc: "Slow cooked prime chuck beef, Monterey jack cheese, red onions, consommé.",
    tag: "Fan Favorite",
    image:
      "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Zacatecano Steak",
    desc: "Marinated grilled steak, grilled shrimp, melted queso, avocado, salsa ranchera, Mexi-rice & beans.",
    tag: "Surf & Turf",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Parrillada MX",
    desc: "Steak, grilled chicken, chorizo, tostones, grilled cheese, chile toreado, corn, radish — serves 2.",
    tag: "Shareable",
    image:
      "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Mimosa Special Brunch",
    desc: "Weekend brunch favorite, Saturday & Sunday 11am – 3pm — ask your server about mimosas.",
    tag: "Weekend Brunch",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80",
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
    alt: "Colorful street tacos served on a plate",
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
    alt: "Fresh margarita with lime and salted rim",
  },
  {
    src: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=900&q=80",
    alt: "Sizzling steak fajitas on a cast iron skillet",
  },
  {
    src: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=900&q=80",
    alt: "Guacamole and chips with fresh lime",
  },
  {
    src: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=700&q=80",
    alt: "Table spread of Mexican appetizers",
  },
  {
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=900&q=80",
    alt: "Warm restaurant dining room interior with string lights",
  },
  {
    src: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=80",
    alt: "Fresh salsa and pico de gallo in bowls",
  },
  {
    src: "https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&w=900&q=80",
    alt: "Colorful bar with rows of tequila bottles",
  },
];
