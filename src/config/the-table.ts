export const RESTAURANT_CATEGORIES = [
  "All",
  "Starters",
  "Burgers",
  "Pizza",
  "Salads",
  "Desserts",
  "Drinks",
] as const;

export type RestaurantCategory = (typeof RESTAURANT_CATEGORIES)[number];
export type DishCategory = Exclude<RestaurantCategory, "All">;
export type OrderMethod = "Dine-in" | "Pickup" | "Delivery";

export type DishOption = {
  id: string;
  label: string;
  priceCents: number;
};

export type Dish = {
  id: string;
  name: string;
  category: DishCategory;
  description: string;
  priceCents: number;
  image: string;
  alt: string;
  ingredients: string;
  allergens: string;
  options: DishOption[];
  drinkChoices?: readonly string[];
};

const image = (filename: string) => `/images/the-table/${filename}`;

export const DISHES: Dish[] = [
  {
    id: "french-fries",
    name: "French Fries",
    category: "Starters",
    description: "Crispy, lightly salted fries.",
    priceCents: 400,
    image: image("french-fries.jpg"),
    alt: "Crispy golden French fries",
    ingredients: "Potatoes, vegetable oil and salt.",
    allergens: "Prepared in a kitchen that handles wheat, milk and other allergens.",
    options: [
      { id: "cheese-sauce", label: "Cheese sauce", priceCents: 150 },
      { id: "extra-ketchup", label: "Extra ketchup", priceCents: 0 },
    ],
  },
  {
    id: "mozzarella-sticks",
    name: "Mozzarella Sticks",
    category: "Starters",
    description: "Golden mozzarella sticks with tomato dip.",
    priceCents: 600,
    image: image("mozzarella-sticks.jpg"),
    alt: "Golden mozzarella sticks with tomato dip",
    ingredients: "Mozzarella, seasoned breadcrumbs and tomato dip.",
    allergens: "Contains milk, wheat and egg.",
    options: [{ id: "extra-tomato-dip", label: "Extra tomato dip", priceCents: 50 }],
  },
  {
    id: "crispy-chicken-bites",
    name: "Crispy Chicken Bites",
    category: "Starters",
    description: "Breaded chicken with house dipping sauce.",
    priceCents: 700,
    image: image("crispy-chicken-bites.jpg"),
    alt: "Crispy breaded chicken bites",
    ingredients: "Chicken, seasoned breading and house dipping sauce.",
    allergens: "Contains wheat and egg. Sauce may contain milk.",
    options: [{ id: "extra-sauce", label: "Extra sauce", priceCents: 50 }],
  },
  {
    id: "classic-burger",
    name: "Classic Burger",
    category: "Burgers",
    description: "Grilled beef, cheddar, lettuce and house sauce.",
    priceCents: 1200,
    image: image("classic-burger.jpg"),
    alt: "Classic beef burger with cheddar and lettuce",
    ingredients: "Beef patty, brioche bun, cheddar, lettuce, onion and house sauce.",
    allergens: "Contains wheat, milk, egg and sesame.",
    options: [
      { id: "extra-cheese", label: "Extra cheese", priceCents: 150 },
      { id: "add-fries", label: "Add fries", priceCents: 300 },
      { id: "no-onions", label: "No onions", priceCents: 0 },
    ],
  },
  {
    id: "grilled-chicken-burger",
    name: "Grilled Chicken Burger",
    category: "Burgers",
    description: "Grilled chicken, lettuce and garlic mayo.",
    priceCents: 1100,
    image: image("grilled-chicken-burger.jpg"),
    alt: "Grilled chicken burger with lettuce",
    ingredients: "Grilled chicken, brioche bun, lettuce and garlic mayo.",
    allergens: "Contains wheat, egg and sesame. May contain milk.",
    options: [
      { id: "extra-cheese", label: "Extra cheese", priceCents: 150 },
      { id: "add-fries", label: "Add fries", priceCents: 300 },
      { id: "no-mayo", label: "No mayo", priceCents: 0 },
    ],
  },
  {
    id: "mushroom-swiss-burger",
    name: "Mushroom Swiss Burger",
    category: "Burgers",
    description: "Grilled beef, mushrooms and Swiss cheese.",
    priceCents: 1400,
    image: image("mushroom-swiss-burger.jpg"),
    alt: "Beef burger with mushrooms and Swiss cheese",
    ingredients: "Beef patty, brioche bun, mushrooms, Swiss cheese and house sauce.",
    allergens: "Contains wheat, milk, egg and sesame.",
    options: [
      { id: "extra-mushrooms", label: "Extra mushrooms", priceCents: 100 },
      { id: "add-fries", label: "Add fries", priceCents: 300 },
    ],
  },
  {
    id: "margherita",
    name: "Margherita",
    category: "Pizza",
    description: "Tomato, mozzarella and fresh basil.",
    priceCents: 1000,
    image: image("margherita.jpg"),
    alt: "Margherita pizza with tomato, mozzarella and basil",
    ingredients: "Pizza dough, tomato sauce, mozzarella, basil and olive oil.",
    allergens: "Contains wheat and milk.",
    options: [
      { id: "extra-mozzarella", label: "Extra mozzarella", priceCents: 200 },
      { id: "add-olives", label: "Add olives", priceCents: 100 },
    ],
  },
  {
    id: "pepperoni",
    name: "Pepperoni",
    category: "Pizza",
    description: "Tomato sauce, mozzarella and pepperoni.",
    priceCents: 1300,
    image: image("pepperoni.jpg"),
    alt: "Pepperoni pizza with mozzarella",
    ingredients: "Pizza dough, tomato sauce, mozzarella and pepperoni.",
    allergens: "Contains wheat and milk.",
    options: [
      { id: "extra-mozzarella", label: "Extra mozzarella", priceCents: 200 },
      { id: "extra-pepperoni", label: "Extra pepperoni", priceCents: 200 },
    ],
  },
  {
    id: "four-cheese",
    name: "Four Cheese",
    category: "Pizza",
    description: "Mozzarella, parmesan, cheddar and blue cheese.",
    priceCents: 1400,
    image: image("four-cheese.jpg"),
    alt: "Four cheese pizza",
    ingredients: "Pizza dough, mozzarella, parmesan, cheddar and blue cheese.",
    allergens: "Contains wheat and milk.",
    options: [
      { id: "extra-cheese", label: "Extra cheese", priceCents: 200 },
      { id: "add-mushrooms", label: "Add mushrooms", priceCents: 150 },
    ],
  },
  {
    id: "caesar-salad",
    name: "Caesar Salad",
    category: "Salads",
    description: "Romaine, croutons, parmesan and Caesar dressing.",
    priceCents: 800,
    image: image("caesar-salad.jpg"),
    alt: "Caesar salad with croutons and parmesan",
    ingredients: "Romaine lettuce, croutons, parmesan and Caesar dressing.",
    allergens: "Contains wheat, milk, egg and fish.",
    options: [
      { id: "add-chicken", label: "Add chicken", priceCents: 300 },
      { id: "dressing-side", label: "Dressing on the side", priceCents: 0 },
    ],
  },
  {
    id: "greek-salad",
    name: "Greek Salad",
    category: "Salads",
    description: "Cucumber, tomato, olives and feta.",
    priceCents: 800,
    image: image("greek-salad.jpg"),
    alt: "Greek salad with cucumber, tomato, olives and feta",
    ingredients: "Cucumber, tomato, olives, feta, herbs and olive oil.",
    allergens: "Contains milk.",
    options: [
      { id: "extra-feta", label: "Extra feta", priceCents: 150 },
      { id: "no-olives", label: "No olives", priceCents: 0 },
    ],
  },
  {
    id: "grilled-chicken-salad",
    name: "Grilled Chicken Salad",
    category: "Salads",
    description: "Grilled chicken, mixed greens and lemon dressing.",
    priceCents: 1100,
    image: image("grilled-chicken-salad.jpg"),
    alt: "Grilled chicken salad with mixed greens",
    ingredients: "Grilled chicken, mixed greens, vegetables and lemon dressing.",
    allergens: "Prepared in a kitchen that handles milk, wheat and other allergens.",
    options: [
      { id: "extra-chicken", label: "Extra chicken", priceCents: 300 },
      { id: "dressing-side", label: "Dressing on the side", priceCents: 0 },
    ],
  },
  {
    id: "chocolate-brownie",
    name: "Chocolate Brownie",
    category: "Desserts",
    description: "Rich chocolate brownie served warm.",
    priceCents: 600,
    image: image("chocolate-brownie.jpg"),
    alt: "Warm chocolate brownie",
    ingredients: "Chocolate, flour, butter, sugar and eggs.",
    allergens: "Contains wheat, milk and egg.",
    options: [{ id: "vanilla-ice-cream", label: "Vanilla ice cream", priceCents: 200 }],
  },
  {
    id: "cheesecake",
    name: "Cheesecake",
    category: "Desserts",
    description: "Creamy cheesecake with berry sauce.",
    priceCents: 700,
    image: image("cheesecake.jpg"),
    alt: "Cheesecake with berry sauce",
    ingredients: "Cream cheese, biscuit base, sugar, eggs and berry sauce.",
    allergens: "Contains wheat, milk and egg.",
    options: [{ id: "extra-berry-sauce", label: "Extra berry sauce", priceCents: 100 }],
  },
  {
    id: "tiramisu",
    name: "Tiramisu",
    category: "Desserts",
    description: "Coffee-soaked biscuits and mascarpone cream.",
    priceCents: 700,
    image: image("tiramisu.jpg"),
    alt: "Tiramisu with cocoa and mascarpone cream",
    ingredients: "Coffee-soaked biscuits, mascarpone, cocoa, sugar and eggs.",
    allergens: "Contains wheat, milk and egg.",
    options: [{ id: "extra-cocoa", label: "Extra cocoa", priceCents: 0 }],
  },
  {
    id: "fresh-lemonade",
    name: "Fresh Lemonade",
    category: "Drinks",
    description: "Fresh lemon juice, mint and ice.",
    priceCents: 400,
    image: image("fresh-lemonade.jpg"),
    alt: "Fresh lemonade with mint and ice",
    ingredients: "Lemon juice, water, mint, sugar and ice.",
    allergens: "No major allergens are included in the illustrative recipe.",
    options: [
      { id: "no-sugar", label: "No sugar", priceCents: 0 },
      { id: "no-ice", label: "No ice", priceCents: 0 },
    ],
  },
  {
    id: "iced-tea",
    name: "Iced Tea",
    category: "Drinks",
    description: "Refreshing chilled lemon tea.",
    priceCents: 400,
    image: image("iced-tea.jpg"),
    alt: "Chilled lemon iced tea",
    ingredients: "Black tea, lemon, water, sugar and ice.",
    allergens: "No major allergens are included in the illustrative recipe.",
    options: [{ id: "no-ice", label: "No ice", priceCents: 0 }],
  },
  {
    id: "soft-drink",
    name: "Soft Drink",
    category: "Drinks",
    description: "Your choice of a chilled soft drink.",
    priceCents: 300,
    image: image("soft-drink.jpg"),
    alt: "Chilled soft drink with ice",
    ingredients: "Carbonated soft drink and ice.",
    allergens: "Ingredients vary by drink selection; review the product label when applicable.",
    drinkChoices: ["Cola", "Diet Cola", "Lemon-lime"],
    options: [{ id: "no-ice", label: "No ice", priceCents: 0 }],
  },
];

export const dishById = (id: string) => DISHES.find((dish) => dish.id === id);

export const formatRestaurantMoney = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
