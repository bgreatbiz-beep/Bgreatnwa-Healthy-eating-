export type Post = {
  slug: string;
  title: string;
  category:
    | "Weight Loss"
    | "Healthy Eating"
    | "Fitness"
    | "Nutrition"
    | "Wellness"
    | "Mental Health"
    | "Healthy Recipes"
    | "Lifestyle Tips";
  readTime: string;
  image: string;
  externalUrl: string;
};

export const posts: Post[] = [
  {
    slug: "nigerian-dish-swaps",
    title: "5 Swaps That Make Nigerian Dishes Lighter — Without Losing the Flavor",
    category: "Healthy Eating",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=700&auto=format&fit=crop",
    externalUrl: "https://bgreatnwa.blogspot.com",
  },
  {
    slug: "20-minute-walk",
    title: "Why a 20-Minute Walk Beats a Skipped Workout Every Time",
    category: "Fitness",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?q=80&w=700&auto=format&fit=crop",
    externalUrl: "https://bgreatnwa.blogspot.com",
  },
  {
    slug: "moringa-research",
    title: "What Science Is Actually Finding About Moringa",
    category: "Wellness",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=700&auto=format&fit=crop",
    externalUrl: "https://bgreatnwa.blogspot.com",
  },
  {
    slug: "belly-fat-myths",
    title: "The Belly Fat Myths That Are Slowing You Down",
    category: "Weight Loss",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=700&auto=format&fit=crop",
    externalUrl: "https://bgreatnwa.blogspot.com",
  },
  {
    slug: "bitter-leaf-soup",
    title: "A Lighter One-Pot Bitter Leaf Soup, Step by Step",
    category: "Healthy Recipes",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=700&auto=format&fit=crop",
    externalUrl: "https://bgreatnwa.blogspot.com",
  },
  {
    slug: "stress-habit",
    title: "The Habit That Lowered My Stress More Than Anything Else",
    category: "Mental Health",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=700&auto=format&fit=crop",
    externalUrl: "https://bgreatnwa.blogspot.com",
  },
];

export const postCategories = [
  "All",
  "Weight Loss",
  "Healthy Eating",
  "Fitness",
  "Nutrition",
  "Wellness",
  "Mental Health",
  "Healthy Recipes",
  "Lifestyle Tips",
] as const;
