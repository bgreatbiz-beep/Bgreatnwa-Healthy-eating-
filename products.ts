export type Product = {
  id: string;
  title: string;
  category: "Ebooks" | "Meal Plans" | "Workout Guides" | "Health Checklists" | "Printable Planners";
  description: string;
  price: string;
  image: string;
  buyUrl: string;
};

export const products: Product[] = [
  {
    id: "belly-fat-reset",
    title: "7-Day Belly Fat Reset Meal Plan",
    category: "Meal Plans",
    description:
      "A full week of meals, recipes, and habits for a healthier waistline — no spot-reduction promises, just what works.",
    price: "$9.99",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=700&auto=format&fit=crop",
    buyUrl: "https://payhip.com/Bgreat",
  },
  {
    id: "nigerian-herbs-magazine",
    title: "3 Nigerian Herbs Your Grandparents Used",
    category: "Ebooks",
    description:
      "Bitter leaf, scent leaf, and moringa — traditional wisdom next to the modern research studying it.",
    price: "$12.99",
    image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=700&auto=format&fit=crop",
    buyUrl: "https://selar.com/m/borngreatdgmje2jf",
  },
  {
    id: "habit-water-tracker",
    title: "Habit & Water Tracker Bundle",
    category: "Printable Planners",
    description: "Simple daily trackers to build habits that actually stick, printable at home.",
    price: "$4.99",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=700&auto=format&fit=crop",
    buyUrl: "https://payhip.com/Bgreat",
  },
  {
    id: "home-workout-guide",
    title: "No-Equipment Home Workout Guide",
    category: "Workout Guides",
    description: "20-minute routines you can do in a living room, built around a busy weekly schedule.",
    price: "$7.99",
    image: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?q=80&w=700&auto=format&fit=crop",
    buyUrl: "https://payhip.com/Bgreat",
  },
  {
    id: "kitchen-checklist",
    title: "Beginner's Healthy Kitchen Checklist",
    category: "Health Checklists",
    description: "Everything to stock, swap, and toss to make your kitchen work for your goals.",
    price: "$3.99",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=700&auto=format&fit=crop",
    buyUrl: "https://payhip.com/Bgreat",
  },
  {
    id: "womens-health",
    title: "Understanding Women's Health",
    category: "Ebooks",
    description: "A clear, practical guide to hormones, nutrition, and wellness at every stage of life.",
    price: "$14.99",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=700&auto=format&fit=crop",
    buyUrl: "https://payhip.com/Bgreat",
  },
];

export const productCategories = [
  "All",
  "Ebooks",
  "Meal Plans",
  "Workout Guides",
  "Health Checklists",
  "Printable Planners",
] as const;
