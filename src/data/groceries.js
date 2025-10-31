import basmati from "../assets/BasmatiRice.png";
import brown from "../assets/BrownRice.png";
import bru from "../assets/Bru.png";
import sunflower from "../assets/Sunfloweroil.png";
import mustardoil from "../assets/dharamustardoil.webp";
import tata from "../assets/Tata.jpeg"; // or .jpg/.png based on actual file
import nescafe from "../assets/Nescafe.jpeg";
import pilsbury from "../assets/pilsbury.jpeg";
import red from "../assets/redlabel.jpg";
import safola from "../assets/saffola.jpeg"; // or .jpg/.png based on actual file
import ashirvad from "../assets/Aashirvad.jpeg";
import fort from "../assets/Fortune.jpeg";
import ban from "../assets/bananas.jpeg";
import apple from "../assets/apple.jpeg";
import tom from "../assets/tomato.jpeg";
import onion from "../assets/onions.jpeg";

export const groceries = [
  // ------------------ 1. Edible Oils ------------------
  {
    id: 1,
    title: "Fortune Sunflower Oil - 1L",
    category: "Edible Oils",
    description: "Refined sunflower oil, rich in vitamins and ideal for everyday cooking.",
    price: 185,
    quantity: 20,
    image: fort,
    rating: { rate: 4.5, count: 100 }
  },
  {
    id: 2,
    title: "Saffola Gold Cooking Oil - 1L",
    category: "Edible Oils",
    description: "Blended oil for a healthy heart, suitable for all Indian dishes.",
    price: 210,
    quantity: 18,
    image: safola,
    rating: { rate: 4.6, count: 120 }
  },
  {
    id: 3,
    title: "Dhara Mustard Oil - 1L",
    category: "Edible Oils",
    description: "Kachi ghani mustard oil for rich aroma and authentic taste.",
    price: 190,
    quantity: 25,
    image: mustardoil,
    rating: { rate: 4.3, count: 90 }
  },
  {
    id: 4,
    title: "Goldwinner Healthy & Tasty Rice Bran Oil - 1L",
    category: "Edible Oils",
    description: "High in oryzanol and antioxidants, ideal for deep frying.",
    price: 175,
    quantity: 22,
    image: sunflower,
    rating: { rate: 4.4, count: 85 }
  },

  // ------------------ 2. Flour & Grains ------------------
  {
    id: 5,
    title: "Aashirvaad Atta - 5kg",
    category: "Flour & Grains",
    description: "Whole wheat flour made from premium grains for soft and fluffy rotis.",
    price: 299,
    quantity: 15,
    image: ashirvad,
    rating: { rate: 4.7, count: 120 }
  },
  {
    id: 6,
    title: "Pillsbury Chakki Fresh Atta - 5kg",
    category: "Flour & Grains",
    description: "Stone-ground whole wheat flour for soft and fresh chapatis.",
    price: 310,
    quantity: 18,
    image: pilsbury,
    rating: { rate: 4.6, count: 95 }
  },
  {
    id: 7,
    title: "India Gate Basmati Rice - 1kg",
    category: "Flour & Grains",
    description: "Long-grain aromatic rice ideal for biryanis and pulao.",
    price: 160,
    quantity: 20,
    image: basmati,
    rating: { rate: 4.8, count: 200 }
  },
  {
    id: 8,
    title: "Daawat Brown Rice - 1kg",
    category: "Flour & Grains",
    description: "Healthy and fiber-rich rice, perfect for balanced diets.",
    price: 150,
    quantity: 25,
    image: brown,
    rating: { rate: 4.4, count: 80 }
  },

  // ------------------ 3. Beverages ------------------
  {
    id: 9,
    title: "Red Label Tea - 500g",
    category: "Beverages",
    description: "Strong and flavorful tea blend to energize your mornings.",
    price: 260,
    quantity: 30,
    image: red,
    rating: { rate: 4.6, count: 95 }
  },
  {
    id: 10,
    title: "Bru Instant Coffee - 200g",
    category: "Beverages",
    description: "Rich aroma and taste, made from the finest coffee beans.",
    price: 280,
    quantity: 25,
    image: bru,
    rating: { rate: 4.5, count: 85 }
  },
  {
    id: 11,
    title: "Tata Tea Premium - 500g",
    category: "Beverages",
    description: "Special blend that brings the taste of India in every cup.",
    price: 255,
    quantity: 20,
    image: tata,
    rating: { rate: 4.7, count: 100 }
  },
  {
    id: 12,
    title: "Nescafe Classic Coffee - 100g",
    category: "Beverages",
    description: "Pure coffee for a rich flavor and aromatic experience.",
    price: 275,
    quantity: 18,
    image: nescafe,
    rating: { rate: 4.8, count: 130 }
  },

  // ------------------ 4. Fruits & Vegetables ------------------
  {
    id: 13,
    title: "Fresh Bananas - 1kg",
    category: "Fruits & Vegetables",
    description: "Ripe, naturally sweet bananas packed with potassium and energy.",
    price: 60,
    quantity: 50,
    image: ban,
    rating: { rate: 4.9, count: 200 }
  },
  {
    id: 14,
    title: "Fresh Tomatoes - 1kg",
    category: "Fruits & Vegetables",
    description: "Juicy and red tomatoes ideal for curries and salads.",
    price: 45,
    quantity: 60,
    image: tom,
    rating: { rate: 4.7, count: 150 }
  },
  {
    id: 15,
    title: "Fresh Onions - 1kg",
    category: "Fruits & Vegetables",
    description: "Fresh and firm onions for everyday cooking.",
    price: 40,
    quantity: 55,
    image: onion,
    rating: { rate: 4.6, count: 160 }
  },
  {
    id: 16,
    title: "Fresh Apples - 1kg",
    category: "Fruits & Vegetables",
    description: "Crisp and sweet apples rich in fiber and antioxidants.",
    price: 180,
    quantity: 40,
    image: apple,
    rating: { rate: 4.8, count: 220 }
  }
];
