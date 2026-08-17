import type { FoodItem } from '../types';

/**
 * Hand-curated, verified foods. Surfaced above regular search results and
 * tagged "Recommended" so they're picked over less accurate online matches.
 */
export const CURATED_FOODS: FoodItem[] = [
  {
    id: 'curated-boiled-egg',
    name: 'Boiled egg',
    kcalPer100g: 156,   // 78 kcal per 50 g egg
    proteinPer100g: 12.6, // 6.3 g protein per 50 g egg
    servingGrams: 50,
    recommended: true,
  },
  {
    id: 'curated-chicken-breast',
    name: 'Chicken breast',
    kcalPer100g: 165,
    proteinPer100g: 31,
    servingGrams: 100,
    recommended: true,
  },

  // --- non-veg mains (per 100 g unless noted) ---
  { id: 'curated-chicken-curry', name: 'Chicken curry', kcalPer100g: 180, proteinPer100g: 20, servingGrams: 100, recommended: true },
  { id: 'curated-tandoori-chicken', name: 'Tandoori chicken', kcalPer100g: 190, proteinPer100g: 27, servingGrams: 100, recommended: true },
  { id: 'curated-grilled-chicken', name: 'Grilled chicken', kcalPer100g: 170, proteinPer100g: 30, servingGrams: 100, recommended: true },
  { id: 'curated-chicken-tikka', name: 'Chicken tikka', kcalPer100g: 180, proteinPer100g: 27, servingGrams: 100, recommended: true },
  { id: 'curated-chicken-kebab', name: 'Chicken kebab', kcalPer100g: 220, proteinPer100g: 24, servingGrams: 100, recommended: true },
  // "2 eggs" — logs by count (egg unit = 50 g), count 2 reproduces 180 kcal / 13 g
  { id: 'curated-egg-bhurji', name: 'Egg bhurji', kcalPer100g: 180, proteinPer100g: 13, servingGrams: 100, recommended: true },
  {
    // 2 eggs (78 kcal/6.3g each) + oil 5g + onion 20g + tomato 20g
    id: 'curated-omelette', name: 'Omelette', kcalPer100g: 211, proteinPer100g: 13, servingGrams: 100, recommended: true,
    ingredient: { label: 'egg', defaultCount: 2, kcalPerUnit: 78, proteinPerUnit: 6.3, baseKcal: 55, baseProtein: 0.4 },
  },
  { id: 'curated-fish', name: 'Fish', kcalPer100g: 150, proteinPer100g: 22, servingGrams: 100, recommended: true },
  { id: 'curated-surmai', name: 'Surmai', kcalPer100g: 170, proteinPer100g: 24, servingGrams: 100, recommended: true },
  { id: 'curated-rohu', name: 'Rohu', kcalPer100g: 140, proteinPer100g: 20, servingGrams: 100, recommended: true },
  { id: 'curated-pomfret', name: 'Pomfret', kcalPer100g: 120, proteinPer100g: 20, servingGrams: 100, recommended: true },
  { id: 'curated-prawns', name: 'Prawns', kcalPer100g: 100, proteinPer100g: 24, servingGrams: 100, recommended: true },
  { id: 'curated-mutton', name: 'Mutton', kcalPer100g: 250, proteinPer100g: 25, servingGrams: 100, recommended: true },
  { id: 'curated-chicken-biryani', name: 'Chicken biryani', kcalPer100g: 166.7, proteinPer100g: 8.3, servingGrams: 300, recommended: true },

  // --- vegetarian / dairy ---
  { id: 'curated-paneer', name: 'Paneer', kcalPer100g: 265, proteinPer100g: 18, servingGrams: 100, recommended: true },
  { id: 'curated-tofu', name: 'Tofu', kcalPer100g: 145, proteinPer100g: 15, servingGrams: 100, recommended: true },
  { id: 'curated-greek-yogurt', name: 'Greek yogurt', kcalPer100g: 60, proteinPer100g: 10, servingGrams: 100, recommended: true },
  { id: 'curated-curd', name: 'Curd / Dahi', kcalPer100g: 60, proteinPer100g: 3.5, servingGrams: 100, recommended: true },
  { id: 'curated-milk', name: 'Milk', kcalPer100g: 60, proteinPer100g: 3.2, servingGrams: 250, recommended: true },
  { id: 'curated-buttermilk', name: 'Buttermilk / Chaas', kcalPer100g: 24, proteinPer100g: 1.2, servingGrams: 250, recommended: true },
  { id: 'curated-whey', name: 'Whey protein', kcalPer100g: 400, proteinPer100g: 80, servingGrams: 30, recommended: true },
  { id: 'curated-soy-chunks', name: 'Soy chunks, cooked', kcalPer100g: 120, proteinPer100g: 16, servingGrams: 100, recommended: true },
  { id: 'curated-soybeans', name: 'Soybeans, cooked', kcalPer100g: 170, proteinPer100g: 17, servingGrams: 100, recommended: true },
  { id: 'curated-dal', name: 'Dal, cooked', kcalPer100g: 115, proteinPer100g: 7, servingGrams: 100, recommended: true },
  { id: 'curated-rajma', name: 'Rajma, cooked', kcalPer100g: 125, proteinPer100g: 9, servingGrams: 100, recommended: true },
  { id: 'curated-chole', name: 'Chole, cooked', kcalPer100g: 165, proteinPer100g: 9, servingGrams: 100, recommended: true },
  { id: 'curated-moong-dal', name: 'Moong dal, cooked', kcalPer100g: 105, proteinPer100g: 7, servingGrams: 100, recommended: true },
  { id: 'curated-sprouts', name: 'Sprouts', kcalPer100g: 50, proteinPer100g: 4, servingGrams: 100, recommended: true },
  { id: 'curated-chana', name: 'Chana, cooked', kcalPer100g: 165, proteinPer100g: 9, servingGrams: 100, recommended: true },

  // --- carbs / main meals ---
  { id: 'curated-white-rice', name: 'White rice, cooked', kcalPer100g: 130, proteinPer100g: 2.7, servingGrams: 100, recommended: true },
  { id: 'curated-brown-rice', name: 'Brown rice, cooked', kcalPer100g: 123, proteinPer100g: 2.7, servingGrams: 100, recommended: true },
  // "Chapati" / "roti" — logs by count (roti unit = 35 g)
  { id: 'curated-chapati', name: 'Chapati', kcalPer100g: 285.7, proteinPer100g: 8.6, servingGrams: 35, recommended: true },
  { id: 'curated-multigrain-roti', name: 'Multigrain roti', kcalPer100g: 314.3, proteinPer100g: 11.4, servingGrams: 35, recommended: true },
  { id: 'curated-paratha', name: 'Paratha', kcalPer100g: 200, proteinPer100g: 4, servingGrams: 100, recommended: true },
  { id: 'curated-oats', name: 'Oats', kcalPer100g: 380, proteinPer100g: 13, servingGrams: 50, recommended: true },
  { id: 'curated-poha', name: 'Poha', kcalPer100g: 125, proteinPer100g: 2.5, servingGrams: 200, recommended: true },
  { id: 'curated-upma', name: 'Upma', kcalPer100g: 125, proteinPer100g: 3, servingGrams: 200, recommended: true },
  { id: 'curated-dalia', name: 'Dalia, cooked', kcalPer100g: 90, proteinPer100g: 3, servingGrams: 200, recommended: true },
  // "Idli" / "Dosa" — log by count (idli unit = 35 g, dosa unit = 80 g)
  { id: 'curated-idli', name: 'Idli', kcalPer100g: 171.4, proteinPer100g: 5.7, servingGrams: 35, recommended: true },
  { id: 'curated-dosa', name: 'Dosa', kcalPer100g: 212.5, proteinPer100g: 5, servingGrams: 80, recommended: true },
  { id: 'curated-khichdi', name: 'Khichdi', kcalPer100g: 100, proteinPer100g: 3.2, servingGrams: 250, recommended: true },
  { id: 'curated-sabudana-khichdi', name: 'Sabudana khichdi', kcalPer100g: 120, proteinPer100g: 1.6, servingGrams: 250, recommended: true },

  // --- nuts / fats ---
  { id: 'curated-peanut-butter', name: 'Peanut butter', kcalPer100g: 593.8, proteinPer100g: 25, servingGrams: 16, recommended: true },
  { id: 'curated-peanuts', name: 'Peanuts', kcalPer100g: 566.7, proteinPer100g: 23.3, servingGrams: 30, recommended: true },
  { id: 'curated-almonds', name: 'Almonds', kcalPer100g: 583.3, proteinPer100g: 20, servingGrams: 30, recommended: true },
  { id: 'curated-cashews', name: 'Cashews', kcalPer100g: 550, proteinPer100g: 16.7, servingGrams: 30, recommended: true },
  { id: 'curated-walnuts', name: 'Walnuts', kcalPer100g: 666.7, proteinPer100g: 16.7, servingGrams: 30, recommended: true },
  { id: 'curated-mixed-nuts', name: 'Mixed nuts', kcalPer100g: 583.3, proteinPer100g: 16.7, servingGrams: 30, recommended: true },
  { id: 'curated-chia-seeds', name: 'Chia seeds', kcalPer100g: 500, proteinPer100g: 17.5, servingGrams: 20, recommended: true },
  { id: 'curated-flax-seeds', name: 'Flax seeds', kcalPer100g: 525, proteinPer100g: 17.5, servingGrams: 20, recommended: true },
  { id: 'curated-ghee', name: 'Ghee', kcalPer100g: 857.1, proteinPer100g: 0, servingGrams: 14, recommended: true },
  { id: 'curated-olive-oil', name: 'Olive oil', kcalPer100g: 857.1, proteinPer100g: 0, servingGrams: 14, recommended: true },

  // --- fruits / pre-workout ---
  // "Banana" / "Apple" / "Dates" / "Orange" — log by count (per-fruit unit weight)
  { id: 'curated-banana', name: 'Banana', kcalPer100g: 89, proteinPer100g: 1.1, servingGrams: 118, recommended: true },
  { id: 'curated-apple', name: 'Apple', kcalPer100g: 52.2, proteinPer100g: 0.3, servingGrams: 182, recommended: true },
  { id: 'curated-dates', name: 'Dates', kcalPer100g: 250, proteinPer100g: 2.1, servingGrams: 8, recommended: true },
  { id: 'curated-orange', name: 'Orange', kcalPer100g: 45.8, proteinPer100g: 0.8, servingGrams: 131, recommended: true },
  { id: 'curated-mango', name: 'Mango', kcalPer100g: 67.5, proteinPer100g: 0.5, servingGrams: 200, recommended: true },
  { id: 'curated-watermelon', name: 'Watermelon', kcalPer100g: 30, proteinPer100g: 0.6, servingGrams: 200, recommended: true },

  // --- popular Indian gym meals (combo plates — weight-based, "+" keeps them out of count mode) ---
  { id: 'curated-meal-chicken-rice', name: 'Chicken + rice', kcalPer100g: 145.7, proteinPer100g: 14.9, servingGrams: 350, recommended: true },
  { id: 'curated-meal-chicken-roti', name: 'Chicken + 2 roti', kcalPer100g: 204.5, proteinPer100g: 23.6, servingGrams: 220, recommended: true },
  { id: 'curated-meal-paneer-roti', name: 'Paneer + 2 roti', kcalPer100g: 272.7, proteinPer100g: 15, servingGrams: 220, recommended: true },
  {
    // 3 eggs (78 kcal/6.3g each) + onion&tomato 50g + oil 5g + 2 roti (100 kcal/3g each)
    id: 'curated-meal-egg-bhurji-roti', name: 'Egg bhurji + 2 roti', kcalPer100g: 491, proteinPer100g: 25.4, servingGrams: 100, recommended: true,
    ingredient: { label: 'egg', defaultCount: 3, kcalPerUnit: 78, proteinPerUnit: 6.3, baseKcal: 257, baseProtein: 6.5 },
  },
  { id: 'curated-meal-dal-rice', name: 'Dal + rice', kcalPer100g: 122.5, proteinPer100g: 5, servingGrams: 400, recommended: true },
  { id: 'curated-meal-rajma-rice', name: 'Rajma + rice', kcalPer100g: 127.5, proteinPer100g: 5.8, servingGrams: 400, recommended: true },
  { id: 'curated-meal-chole-rice', name: 'Chole + rice', kcalPer100g: 147.5, proteinPer100g: 5.8, servingGrams: 400, recommended: true },
  {
    // 3 eggs (78 kcal/6.3g each) + curry/gravy 150g + cooked rice 200g
    id: 'curated-meal-egg-curry-rice', name: 'Egg curry + rice', kcalPer100g: 629, proteinPer100g: 27.3, servingGrams: 100, recommended: true,
    ingredient: { label: 'egg', defaultCount: 3, kcalPerUnit: 78, proteinPerUnit: 6.3, baseKcal: 395, baseProtein: 8.4 },
  },
  { id: 'curated-meal-fish-rice', name: 'Fish + rice', kcalPer100g: 138.6, proteinPer100g: 11.1, servingGrams: 350, recommended: true },
  { id: 'curated-meal-mutton-roti', name: 'Mutton + 2 roti', kcalPer100g: 261.4, proteinPer100g: 19.1, servingGrams: 220, recommended: true },

  // --- junk / outside foods ---
  { id: 'curated-vada-pav', name: 'Vada pav', kcalPer100g: 241.7, proteinPer100g: 5.8, servingGrams: 120, recommended: true },
  { id: 'curated-pav-bhaji', name: 'Pav bhaji', kcalPer100g: 114.3, proteinPer100g: 2.9, servingGrams: 350, recommended: true },
  { id: 'curated-misal-pav', name: 'Misal pav', kcalPer100g: 128.6, proteinPer100g: 4.3, servingGrams: 350, recommended: true },
  { id: 'curated-samosa', name: 'Samosa', kcalPer100g: 500, proteinPer100g: 10, servingGrams: 50, recommended: true },
  { id: 'curated-momos', name: 'Momos', kcalPer100g: 166.7, proteinPer100g: 6.7, servingGrams: 180, recommended: true },
  { id: 'curated-pizza', name: 'Pizza', kcalPer100g: 250, proteinPer100g: 10, servingGrams: 200, recommended: true },
  { id: 'curated-burger', name: 'Burger', kcalPer100g: 225, proteinPer100g: 10, servingGrams: 200, recommended: true },
  { id: 'curated-sandwich', name: 'Sandwich', kcalPer100g: 233.3, proteinPer100g: 10, servingGrams: 150, recommended: true },
  { id: 'curated-maggi', name: 'Maggi', kcalPer100g: 542.9, proteinPer100g: 12.9, servingGrams: 70, recommended: true },
  { id: 'curated-frankie', name: 'Frankie / roll', kcalPer100g: 222.2, proteinPer100g: 8.3, servingGrams: 180, recommended: true },
  { id: 'curated-chicken-roll', name: 'Chicken roll', kcalPer100g: 225, proteinPer100g: 12.5, servingGrams: 200, recommended: true },
  { id: 'curated-fried-chicken', name: 'Fried chicken', kcalPer100g: 225, proteinPer100g: 15, servingGrams: 200, recommended: true },
  { id: 'curated-chaat', name: 'Chaat', kcalPer100g: 150, proteinPer100g: 4, servingGrams: 200, recommended: true },

  // --- more non-veg / seafood ---
  { id: 'curated-chicken-thigh', name: 'Chicken thigh, cooked', kcalPer100g: 209, proteinPer100g: 26, servingGrams: 100, recommended: true },
  { id: 'curated-chicken-leg', name: 'Chicken leg, cooked', kcalPer100g: 215, proteinPer100g: 27, servingGrams: 100, recommended: true },
  { id: 'curated-chicken-liver', name: 'Chicken liver', kcalPer100g: 167, proteinPer100g: 24, servingGrams: 100, recommended: true },
  // "Egg white" — logs by count (egg unit = 50 g)
  { id: 'curated-egg-white', name: 'Egg white', kcalPer100g: 34, proteinPer100g: 7.2, servingGrams: 50, recommended: true },
  { id: 'curated-tuna', name: 'Tuna, canned', kcalPer100g: 116, proteinPer100g: 26, servingGrams: 100, recommended: true },
  { id: 'curated-salmon', name: 'Salmon', kcalPer100g: 208, proteinPer100g: 20, servingGrams: 100, recommended: true },
  { id: 'curated-basa', name: 'Basa', kcalPer100g: 120, proteinPer100g: 18, servingGrams: 100, recommended: true },
  { id: 'curated-catla', name: 'Catla', kcalPer100g: 150, proteinPer100g: 20, servingGrams: 100, recommended: true },
  { id: 'curated-mackerel', name: 'Bangda / Mackerel', kcalPer100g: 205, proteinPer100g: 19, servingGrams: 100, recommended: true },
  { id: 'curated-hilsa', name: 'Hilsa', kcalPer100g: 310, proteinPer100g: 25, servingGrams: 100, recommended: true },
  { id: 'curated-sardines', name: 'Sardines', kcalPer100g: 208, proteinPer100g: 25, servingGrams: 100, recommended: true },
  { id: 'curated-crab', name: 'Crab', kcalPer100g: 97, proteinPer100g: 19, servingGrams: 100, recommended: true },
  { id: 'curated-chicken-keema', name: 'Chicken keema', kcalPer100g: 200, proteinPer100g: 25, servingGrams: 100, recommended: true },
  { id: 'curated-mutton-keema', name: 'Mutton keema', kcalPer100g: 280, proteinPer100g: 25, servingGrams: 100, recommended: true },
  { id: 'curated-chicken-sausage', name: 'Chicken sausage', kcalPer100g: 220, proteinPer100g: 14, servingGrams: 100, recommended: true },

  // --- vegetarian protein ---
  { id: 'curated-black-chana', name: 'Black chana, cooked', kcalPer100g: 164, proteinPer100g: 9, servingGrams: 100, recommended: true },
  { id: 'curated-kala-chana', name: 'Kala chana, cooked', kcalPer100g: 164, proteinPer100g: 9, servingGrams: 100, recommended: true },
  { id: 'curated-masoor-dal', name: 'Masoor dal, cooked', kcalPer100g: 116, proteinPer100g: 9, servingGrams: 100, recommended: true },
  { id: 'curated-toor-dal', name: 'Toor dal, cooked', kcalPer100g: 120, proteinPer100g: 7, servingGrams: 100, recommended: true },
  { id: 'curated-urad-dal', name: 'Urad dal, cooked', kcalPer100g: 116, proteinPer100g: 8, servingGrams: 100, recommended: true },
  { id: 'curated-lobia', name: 'Lobia, cooked', kcalPer100g: 116, proteinPer100g: 8, servingGrams: 100, recommended: true },
  { id: 'curated-green-peas', name: 'Green peas, cooked', kcalPer100g: 84, proteinPer100g: 5, servingGrams: 100, recommended: true },
  { id: 'curated-edamame', name: 'Edamame', kcalPer100g: 121, proteinPer100g: 12, servingGrams: 100, recommended: true },
  { id: 'curated-besan', name: 'Besan', kcalPer100g: 387, proteinPer100g: 22, servingGrams: 100, recommended: true },
  { id: 'curated-sattu', name: 'Sattu', kcalPer100g: 400, proteinPer100g: 20, servingGrams: 100, recommended: true },
  { id: 'curated-seitan', name: 'Seitan', kcalPer100g: 141, proteinPer100g: 25, servingGrams: 100, recommended: true },
  { id: 'curated-tempeh', name: 'Tempeh', kcalPer100g: 195, proteinPer100g: 20, servingGrams: 100, recommended: true },
  { id: 'curated-low-fat-paneer', name: 'Low-fat paneer', kcalPer100g: 180, proteinPer100g: 25, servingGrams: 100, recommended: true },
  { id: 'curated-cottage-cheese', name: 'Cottage cheese', kcalPer100g: 98, proteinPer100g: 11, servingGrams: 100, recommended: true },

  // --- Indian staples ---
  { id: 'curated-brown-bread', name: 'Brown bread', kcalPer100g: 250, proteinPer100g: 10.7, servingGrams: 56, recommended: true },
  { id: 'curated-white-bread', name: 'White bread', kcalPer100g: 241.1, proteinPer100g: 8.9, servingGrams: 56, recommended: true },
  { id: 'curated-whole-wheat-bread', name: 'Whole wheat bread', kcalPer100g: 250, proteinPer100g: 12.5, servingGrams: 56, recommended: true },
  { id: 'curated-pav', name: 'Pav', kcalPer100g: 130, proteinPer100g: 4, servingGrams: 100, recommended: true },
  { id: 'curated-basmati-rice', name: 'Basmati rice, cooked', kcalPer100g: 130, proteinPer100g: 2.7, servingGrams: 100, recommended: true },
  { id: 'curated-jeera-rice', name: 'Jeera rice', kcalPer100g: 160, proteinPer100g: 3, servingGrams: 100, recommended: true },
  { id: 'curated-pulao', name: 'Pulao', kcalPer100g: 100, proteinPer100g: 2, servingGrams: 250, recommended: true },
  { id: 'curated-curd-rice', name: 'Curd rice', kcalPer100g: 112, proteinPer100g: 2.8, servingGrams: 250, recommended: true },
  { id: 'curated-lemon-rice', name: 'Lemon rice', kcalPer100g: 112, proteinPer100g: 2, servingGrams: 250, recommended: true },
  // "Ragi roti" / "Makki roti" / "Tandoori roti" — log by count (roti unit = 35 g)
  { id: 'curated-ragi-roti', name: 'Ragi roti', kcalPer100g: 342.9, proteinPer100g: 8.6, servingGrams: 35, recommended: true },
  { id: 'curated-jowar-bhakri', name: 'Jowar bhakri', kcalPer100g: 120, proteinPer100g: 4, servingGrams: 100, recommended: true },
  { id: 'curated-bajra-bhakri', name: 'Bajra bhakri', kcalPer100g: 150, proteinPer100g: 4, servingGrams: 100, recommended: true },
  { id: 'curated-makki-roti', name: 'Makki roti', kcalPer100g: 428.6, proteinPer100g: 8.6, servingGrams: 35, recommended: true },
  { id: 'curated-thepla', name: 'Thepla', kcalPer100g: 120, proteinPer100g: 3, servingGrams: 100, recommended: true },
  { id: 'curated-uttapam', name: 'Uttapam', kcalPer100g: 180, proteinPer100g: 5, servingGrams: 100, recommended: true },

  // --- breakfast ---
  { id: 'curated-besan-chilla', name: 'Besan chilla', kcalPer100g: 280, proteinPer100g: 14, servingGrams: 100, recommended: true },
  { id: 'curated-moong-dal-chilla', name: 'Moong dal chilla', kcalPer100g: 240, proteinPer100g: 14, servingGrams: 100, recommended: true },
  {
    // 2 slices bread (135 kcal/5g) + 2 eggs (78 kcal/6.3g each) + oil/butter 5g
    id: 'curated-egg-sandwich', name: 'Egg sandwich', kcalPer100g: 327, proteinPer100g: 17.6, servingGrams: 100, recommended: true,
    ingredient: { label: 'egg', defaultCount: 2, kcalPerUnit: 78, proteinPerUnit: 6.3, baseKcal: 171, baseProtein: 5 },
  },
  { id: 'curated-paneer-sandwich', name: 'Paneer sandwich', kcalPer100g: 400, proteinPer100g: 20, servingGrams: 100, recommended: true },
  {
    // 2 slices bread (135 kcal/5g) + 2 tbsp peanut butter (~32g, 95 kcal/4g each)
    id: 'curated-peanut-butter-toast', name: 'Peanut butter toast', kcalPer100g: 325, proteinPer100g: 13, servingGrams: 100, recommended: true,
    ingredient: { label: 'tbsp peanut butter', defaultCount: 2, kcalPerUnit: 95, proteinPerUnit: 4, baseKcal: 135, baseProtein: 5 },
  },
  { id: 'curated-masala-oats', name: 'Masala oats', kcalPer100g: 125, proteinPer100g: 4, servingGrams: 200, recommended: true },
  { id: 'curated-overnight-oats', name: 'Overnight oats', kcalPer100g: 175, proteinPer100g: 7.5, servingGrams: 200, recommended: true },
  { id: 'curated-protein-oats', name: 'Protein oats', kcalPer100g: 200, proteinPer100g: 15, servingGrams: 200, recommended: true },
  {
    // 3 idlis (60 kcal/2g each) + sambar 150g
    id: 'curated-idli-sambar', name: 'Idli + sambar', kcalPer100g: 270, proteinPer100g: 10.5, servingGrams: 100, recommended: true,
    ingredient: { label: 'idli', defaultCount: 3, kcalPerUnit: 60, proteinPerUnit: 2, baseKcal: 90, baseProtein: 4.5 },
  },
  {
    // 1 dosa (170 kcal/4g) + sambar 150g
    id: 'curated-dosa-sambar', name: 'Dosa + sambar', kcalPer100g: 260, proteinPer100g: 8.5, servingGrams: 100, recommended: true,
    ingredient: { label: 'dosa', defaultCount: 1, kcalPerUnit: 170, proteinPerUnit: 4, baseKcal: 90, baseProtein: 4.5 },
  },
  {
    // poha 200g + 2 eggs (78 kcal/6.3g each) + oil 5g
    id: 'curated-poha-eggs', name: 'Poha + eggs', kcalPer100g: 449, proteinPer100g: 17.6, servingGrams: 100, recommended: true,
    ingredient: { label: 'egg', defaultCount: 2, kcalPerUnit: 78, proteinPerUnit: 6.3, baseKcal: 293, baseProtein: 5 },
  },

  // --- fruits ---
  { id: 'curated-guava', name: 'Guava', kcalPer100g: 68, proteinPer100g: 2.6, servingGrams: 100, recommended: true },
  { id: 'curated-papaya', name: 'Papaya', kcalPer100g: 43, proteinPer100g: 0.5, servingGrams: 100, recommended: true },
  { id: 'curated-pineapple', name: 'Pineapple', kcalPer100g: 50, proteinPer100g: 0.5, servingGrams: 100, recommended: true },
  { id: 'curated-grapes', name: 'Grapes', kcalPer100g: 69, proteinPer100g: 0.7, servingGrams: 100, recommended: true },
  { id: 'curated-pomegranate', name: 'Pomegranate', kcalPer100g: 83, proteinPer100g: 1.7, servingGrams: 100, recommended: true },
  { id: 'curated-kiwi', name: 'Kiwi', kcalPer100g: 61, proteinPer100g: 1.1, servingGrams: 100, recommended: true },
  { id: 'curated-strawberry', name: 'Strawberry', kcalPer100g: 32, proteinPer100g: 0.7, servingGrams: 100, recommended: true },
  { id: 'curated-pear', name: 'Pear', kcalPer100g: 57, proteinPer100g: 0.4, servingGrams: 100, recommended: true },
  { id: 'curated-chikoo', name: 'Chikoo', kcalPer100g: 83, proteinPer100g: 0.4, servingGrams: 100, recommended: true },
  { id: 'curated-coconut-water', name: 'Coconut water', kcalPer100g: 18, proteinPer100g: 0.8, servingGrams: 250, recommended: true },
  { id: 'curated-chikoo-medium', name: 'Chikoo (1 medium)', kcalPer100g: 140, proteinPer100g: 0.7, servingGrams: 100, recommended: true },

  // --- gym-specific ---
  { id: 'curated-whey-concentrate', name: 'Whey concentrate', kcalPer100g: 400, proteinPer100g: 80, servingGrams: 30, recommended: true },
  { id: 'curated-whey-isolate', name: 'Whey isolate', kcalPer100g: 366.7, proteinPer100g: 83.3, servingGrams: 30, recommended: true },
  { id: 'curated-casein', name: 'Casein protein', kcalPer100g: 400, proteinPer100g: 80, servingGrams: 30, recommended: true },
  { id: 'curated-mass-gainer', name: 'Mass gainer', kcalPer100g: 333.3, proteinPer100g: 16.7, servingGrams: 150, recommended: true },
  { id: 'curated-protein-bar', name: 'Protein bar', kcalPer100g: 333.3, proteinPer100g: 33.3, servingGrams: 60, recommended: true },
  { id: 'curated-protein-yogurt', name: 'Protein yogurt', kcalPer100g: 75, proteinPer100g: 7.5, servingGrams: 200, recommended: true },
  { id: 'curated-makhana', name: 'Makhana', kcalPer100g: 350, proteinPer100g: 10, servingGrams: 30, recommended: true },
  { id: 'curated-roasted-chana', name: 'Roasted chana', kcalPer100g: 400, proteinPer100g: 20, servingGrams: 30, recommended: true },
  { id: 'curated-granola', name: 'Granola', kcalPer100g: 450, proteinPer100g: 10, servingGrams: 50, recommended: true },
  { id: 'curated-muesli', name: 'Muesli', kcalPer100g: 380, proteinPer100g: 10, servingGrams: 50, recommended: true },
  { id: 'curated-creatine', name: 'Creatine', kcalPer100g: 0, proteinPer100g: 0, servingGrams: 5, recommended: true },
  { id: 'curated-electrolyte-drink', name: 'Electrolyte drink', kcalPer100g: 10, proteinPer100g: 0, servingGrams: 500, recommended: true },

  // --- Indian fast food / cheat foods ---
  { id: 'curated-dabeli', name: 'Dabeli', kcalPer100g: 250, proteinPer100g: 6, servingGrams: 100, recommended: true },
  { id: 'curated-sev-puri', name: 'Sev puri', kcalPer100g: 300, proteinPer100g: 7, servingGrams: 100, recommended: true },
  { id: 'curated-bhel-puri', name: 'Bhel puri', kcalPer100g: 250, proteinPer100g: 6, servingGrams: 100, recommended: true },
  { id: 'curated-pani-puri', name: 'Pani puri', kcalPer100g: 250, proteinPer100g: 5, servingGrams: 100, recommended: true },
  { id: 'curated-kachori', name: 'Kachori', kcalPer100g: 250, proteinPer100g: 5, servingGrams: 100, recommended: true },
  { id: 'curated-pakora', name: 'Pakora / Bhajiya', kcalPer100g: 280, proteinPer100g: 6, servingGrams: 100, recommended: true },
  { id: 'curated-aloo-tikki', name: 'Aloo tikki', kcalPer100g: 300, proteinPer100g: 6, servingGrams: 100, recommended: true },
  { id: 'curated-chole-bhature', name: 'Chole bhature', kcalPer100g: 700, proteinPer100g: 18, servingGrams: 100, recommended: true },
  { id: 'curated-puri-bhaji', name: 'Puri bhaji', kcalPer100g: 500, proteinPer100g: 10, servingGrams: 100, recommended: true },
  { id: 'curated-butter-chicken', name: 'Butter chicken', kcalPer100g: 180, proteinPer100g: 12, servingGrams: 250, recommended: true },
  { id: 'curated-chicken-65', name: 'Chicken 65', kcalPer100g: 250, proteinPer100g: 20, servingGrams: 100, recommended: true },
  { id: 'curated-chicken-lollipop', name: 'Chicken lollipop', kcalPer100g: 350, proteinPer100g: 25, servingGrams: 100, recommended: true },
  { id: 'curated-chicken-manchurian', name: 'Chicken Manchurian', kcalPer100g: 175, proteinPer100g: 12.5, servingGrams: 200, recommended: true },
  { id: 'curated-chicken-chilli', name: 'Chicken chilli', kcalPer100g: 200, proteinPer100g: 15, servingGrams: 200, recommended: true },
  { id: 'curated-mutton-biryani', name: 'Mutton biryani', kcalPer100g: 650, proteinPer100g: 30, servingGrams: 100, recommended: true },
  {
    // per 100g base serving: rice mixture ~67.5g + 1 egg (78 kcal/6.3g) + oil 5g
    id: 'curated-egg-biryani', name: 'Egg biryani', kcalPer100g: 222, proteinPer100g: 8.3, servingGrams: 100, recommended: true,
    ingredient: { label: 'egg', defaultCount: 1, kcalPerUnit: 78, proteinPerUnit: 6.3, baseKcal: 144, baseProtein: 2 },
  },
  { id: 'curated-paneer-biryani', name: 'Paneer biryani', kcalPer100g: 550, proteinPer100g: 18, servingGrams: 100, recommended: true },
  { id: 'curated-butter-naan', name: 'Butter naan', kcalPer100g: 300, proteinPer100g: 8, servingGrams: 100, recommended: true },
  { id: 'curated-garlic-naan', name: 'Garlic naan', kcalPer100g: 280, proteinPer100g: 8, servingGrams: 100, recommended: true },
  { id: 'curated-tandoori-roti', name: 'Tandoori roti', kcalPer100g: 285.7, proteinPer100g: 8.6, servingGrams: 35, recommended: true },

  // --- snacks ---
  { id: 'curated-dark-chocolate', name: 'Dark chocolate', kcalPer100g: 566.7, proteinPer100g: 6.7, servingGrams: 30, recommended: true },
  { id: 'curated-milk-chocolate', name: 'Milk chocolate', kcalPer100g: 533.3, proteinPer100g: 6.7, servingGrams: 30, recommended: true },
  { id: 'curated-popcorn', name: 'Popcorn', kcalPer100g: 383.3, proteinPer100g: 10, servingGrams: 30, recommended: true },
  { id: 'curated-peanut-chikki', name: 'Peanut chikki', kcalPer100g: 500, proteinPer100g: 16.7, servingGrams: 30, recommended: true },
  { id: 'curated-khakhra', name: 'Khakhra', kcalPer100g: 100, proteinPer100g: 3, servingGrams: 100, recommended: true },
  { id: 'curated-biscuits', name: 'Biscuits', kcalPer100g: 200, proteinPer100g: 3, servingGrams: 100, recommended: true },
];

export function matchCuratedFoods(query: string): FoodItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return CURATED_FOODS.filter((f) => f.name.toLowerCase().includes(q));
}
