export const PORTFOLIO_CATEGORIES = [
  "Fiction",
  "Biography",
  "Non-Fiction",
  "Informative",
  "Memoir",
  "Children's Books"
];

const DEFAULT_SERVICES = ["Cover Design", "Interior Layout", "Editing", "Publishing"];
const DEFAULT_AWARDS = ["Bestseller 2024", "Reader's Choice Award"];

export const PORTFOLIO_DATA = [
  // Fiction (6 items)
  { 
    id: 1, 
    title: "The Silent Forest", 
    author: "Elena Vance", 
    category: "Fiction", 
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop",
    year: "2023",
    pages: "312",
    isbn: "978-1-23456-789-0",
    description: "A hauntingly beautiful tale of nature, secrets, and a young woman's journey to find her lost heritage in the depths of an ancient woodland.",
    services: DEFAULT_SERVICES,
    testimonial: "EpicStory Publishing transformed my rough manuscript into a visual and literary masterpiece. Their attention to detail in the forest descriptions was unparalleled.",
    awards: ["Nature Writers Award 2023", "Bestseller"]
  },
  { 
    id: 2, 
    title: "Midnight in Paris", 
    author: "Julian Barnes", 
    category: "Fiction", 
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=800&auto=format&fit=crop",
    year: "2024",
    pages: "285",
    isbn: "978-2-23456-789-1",
    description: "An evocative romance that captures the magic of the rainy streets of Paris and the unexpected encounters that change lives forever.",
    services: ["Cover Design", "Formatting", "Marketing"],
    testimonial: "The cover design alone captures the soul of Paris. I've received so many compliments from my readers!",
    awards: ["Romance Novel of the Year", "Editor's Choice"]
  },
  { 
    id: 3, 
    title: "Shadows of Truth", 
    author: "Sarah Mitchell", 
    category: "Fiction", 
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=800&auto=format&fit=crop",
    year: "2023",
    pages: "410",
    isbn: "978-3-23456-789-2",
    description: "A fast-paced legal thriller where shadows of the past threaten to destroy the truth in a high-stakes courtroom battle.",
    services: DEFAULT_SERVICES,
    testimonial: "The publishing process was incredibly professional. They handled the complex legal terminology with ease.",
    awards: ["Thriller Writers Gold Medal"]
  },
  { 
    id: 4, 
    title: "Eternal Echoes", 
    author: "Marcus Thorne", 
    category: "Fiction", 
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800&auto=format&fit=crop",
    year: "2024",
    pages: "350",
    isbn: "978-4-23456-789-3",
    description: "A science fiction epic exploring the boundaries of time and the echoes of a civilization lost in the stars.",
    services: ["Cover Design", "Interior Layout", "Ghostwriting"],
    testimonial: "I had a vision for a space opera, and their ghostwriting team helped me bring it to life with incredible depth.",
    awards: ["Sci-Fi Visionary Award"]
  },
  { 
    id: 5, 
    title: "Winds of Change", 
    author: "Isabella Rossi", 
    category: "Fiction", 
    image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=800&auto=format&fit=crop",
    year: "2023",
    pages: "275",
    isbn: "978-5-23456-789-4",
    description: "A historical drama set in post-war Italy, following a family's struggle to rebuild their lives and their vineyard.",
    services: DEFAULT_SERVICES,
    testimonial: "The interior layout felt like a classic Italian novel. Truly a premium experience.",
    awards: ["Historical Fiction Society Choice"]
  },
  { 
    id: 6, 
    title: "The Last Horizon", 
    author: "David Brooks", 
    category: "Fiction", 
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop",
    year: "2024",
    pages: "390",
    isbn: "978-6-23456-789-5",
    description: "An adventurous journey across the high seas in search of a legendary island that holds the key to the future.",
    services: ["Cover Design", "Editing", "Distribution"],
    testimonial: "From the first draft to the final copy, EpicStory was there to guide my adventure.",
    awards: ["Adventure Book of the Month"]
  },

  // Biography (6 items)
  { 
    id: 7, 
    title: "Undaunted Spirit", 
    author: "Dr. Aris Thorne", 
    category: "Biography", 
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
    year: "2023",
    pages: "450",
    isbn: "978-7-23456-789-6",
    description: "The inspiring life story of a pioneer in medical research who overcame incredible odds to change the face of modern medicine.",
    services: ["Ghostwriting", "Editing", "Publishing"],
    testimonial: "My life story was in good hands. They captured my voice perfectly.",
    awards: ["Lifetime Achievement in Biography"]
  },
  { 
    id: 8, 
    title: "Legacy of Grace", 
    author: "Maya Angelou", 
    category: "Biography", 
    image: "https://images.unsplash.com/photo-1491843351663-7c135da74e1e?q=80&w=800&auto=format&fit=crop",
    year: "2024",
    pages: "320",
    isbn: "978-8-23456-789-7",
    description: "A deep dive into the lives of extraordinary women who left a legacy of grace and strength in their communities.",
    services: DEFAULT_SERVICES,
    testimonial: "A beautifully crafted book that honors the spirits of the women it describes.",
    awards: ["Women's History Month Selection"]
  },
  { 
    id: 9, 
    title: "The Quiet Force", 
    author: "Rosa Sparks", 
    category: "Biography", 
    image: "https://images.unsplash.com/photo-1518370275496-c940673d69cd?q=80&w=800&auto=format&fit=crop",
    year: "2023",
    pages: "290",
    isbn: "978-9-23456-789-8",
    description: "The biography of an unsung hero of the civil rights movement whose quiet persistence changed the course of history.",
    services: ["Cover Design", "Interior Layout"],
    testimonial: "The minimalist design perfectly reflects the 'quiet force' of the subject.",
    awards: ["Modern History Award"]
  },
  { id: 10, title: "Beyond the Peak", author: "Erik Jensen", category: "Biography", image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "380", isbn: "978-10-23456-789-9", description: "The autobiography of a world-renowned mountaineer exploring the mental peaks he had to climb.", services: DEFAULT_SERVICES, testimonial: "They made my mountain journey feel as epic on paper as it was in person.", awards: ["Sports Biography of the Year"] },
  { id: 11, title: "A Life Uncovered", author: "Sofia Martinez", category: "Biography", image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "310", isbn: "978-11-23456-790-0", description: "A touching memoir of discovery and the unveiling of a long-lost family history.", services: DEFAULT_SERVICES, testimonial: "Professional and empathetic throughout the entire writing process.", awards: ["Family Heritage Award"] },
  { id: 12, title: "The Visionary", author: "Steve Jobs", category: "Biography", image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "520", isbn: "978-12-23456-790-1", description: "An analytical biography of a tech titan whose vision redefined the way we interact with the world.", services: ["Editing", "Publishing", "Distribution"], testimonial: "A sharp, insightful look at a complex figure. Perfectly presented.", awards: ["Business Book Award Gold"] },

  // Non-Fiction (6 items)
  { id: 13, title: "Global Shifts", author: "Yusuf Al-Fayed", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "400", isbn: "978-13-23456-790-2", description: "An expert analysis of the geopolitical shifts that are defining the 21st century.", services: DEFAULT_SERVICES, testimonial: "They handled the complex data and charts with exceptional precision.", awards: ["Geopolitical Analysis Award"] },
  { id: 14, title: "The AI Era", author: "Kai-Fu Lee", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "360", isbn: "978-14-23456-790-3", description: "A comprehensive guide to understanding artificial intelligence and its impact on our future careers.", services: DEFAULT_SERVICES, testimonial: "Future-proof publishing. They really understood the tech landscape.", awards: ["Technology Book of the Year"] },
  { id: 15, title: "Future Markets", author: "Ray Dalio", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1611974717411-ae93c4ba7fd2?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "430", isbn: "978-15-23456-790-4", description: "Principles for navigating the complexities of global economic cycles and investments.", services: DEFAULT_SERVICES, testimonial: "Clear, concise, and beautifully formatted for a business audience.", awards: ["Financial Literature Prize"] },
  { id: 16, title: "Power of Habits", author: "James Clear", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "280", isbn: "978-16-23456-790-5", description: "A scientific look at how small changes in routine can lead to massive life transformations.", services: ["Formatting", "Publishing"], testimonial: "The structure of the book is as efficient as the habits it teaches.", awards: ["Self-Improvement Best of 2024"] },
  { id: 17, title: "Mindset Matters", author: "Carol Dweck", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "310", isbn: "978-17-23456-790-6", description: "Exploring the psychological power of the growth mindset in education and management.", services: DEFAULT_SERVICES, testimonial: "Exceptional editing that made complex psychological concepts accessible.", awards: ["Psychology Today Choice"] },
  { id: 18, title: "Deep Work", author: "Cal Newport", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "305", isbn: "978-18-23456-790-7", description: "Rules for focused success in a distracted world. A manual for peak productivity.", services: DEFAULT_SERVICES, testimonial: "The minimalist design of the book helps you focus on the deep content.", awards: ["Productivity Specialist Award"] },

  // Informative (6 items)
  { id: 19, title: "Gardening 101", author: "Lily Green", category: "Informative", image: "https://images.unsplash.com/photo-1416870213417-0ad401c61da4?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "220", isbn: "978-19-23456-790-8", description: "A beginner's guide to creating a sustainable and thriving home garden.", services: ["Photography", "Interior Layout"], testimonial: "The diagrams and photos are crystal clear. My readers love it!", awards: ["Home & Garden Best Guide"] },
  { id: 20, title: "Tech Trends", author: "Sam Altman", category: "Informative", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "250", isbn: "978-20-23456-790-9", description: "Understanding the emerging technologies that will dominate the next decade.", services: DEFAULT_SERVICES, testimonial: "They stayed on top of rapid tech changes throughout the production phase.", awards: ["Future Tech Insights Award"] },
  { id: 21, title: "Healthy Eating", author: "Jamie Oliver", category: "Informative", image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "190", isbn: "978-21-23456-791-0", description: "Quick, healthy, and delicious meals that anyone can cook in under 30 minutes.", services: ["Photography", "Publishing"], testimonial: "A visual feast! The layout makes cooking feel easy and fun.", awards: ["Culinary Design Excellence"] },
  { id: 22, title: "Smart Investing", author: "Warren Buffett", category: "Informative", image: "https://images.unsplash.com/photo-1535320903710-d993d3d77d29?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "280", isbn: "978-22-23456-791-1", description: "Timeless advice on how to grow wealth through disciplined and intelligent investing.", services: DEFAULT_SERVICES, testimonial: "Dignified and solid presentation for serious investment advice.", awards: ["Investor's Education Choice"] },
  { id: 23, title: "Travel Guide", author: "Rick Steves", category: "Informative", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "340", isbn: "978-23-23456-791-2", description: "The ultimate guide to exploring Europe like a local, with hidden gems and practical tips.", services: ["Layout", "Marketing"], testimonial: "Portable, durable, and packed with clear maps. The perfect travel companion.", awards: ["Travel Book of the Year"] },
  { id: 24, title: "Code Master", author: "Linus Torvalds", category: "Informative", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "480", isbn: "978-24-23456-791-3", description: "A deep dive into system architecture and the philosophy of open-source development.", services: DEFAULT_SERVICES, testimonial: "They handled the complex code blocks with perfect syntax highlighting in print.", awards: ["Open Source Literary Award"] },

  // Memoir (6 items)
  { id: 25, title: "Wild Spirit", author: "Cheryl Strayed", category: "Memoir", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "330", isbn: "978-25-23456-791-4", description: "A powerful account of solo hiking the Pacific Crest Trail and finding one's self in the wilderness.", services: DEFAULT_SERVICES, testimonial: "Raw, honest, and beautifully packaged.", awards: ["Memoir of the Year"] },
  { id: 26, title: "The Glass Castle", author: "Jeannette Walls", category: "Memoir", image: "https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "295", isbn: "978-26-23456-791-5", description: "A remarkable memoir of resilience and redemption in the face of a chaotic and eccentric childhood.", services: ["Editing", "Publishing"], testimonial: "They respected my story's vulnerability while making it a professional product.", awards: ["Readers' Choice Memoir Award"] },
  { id: 27, title: "Educated", author: "Tara Westover", category: "Memoir", image: "https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "352", isbn: "978-27-23456-791-6", description: "A young woman leaves her survivalist family and goes on to graduate from Cambridge University.", services: DEFAULT_SERVICES, testimonial: "Incredible attention to the pacing of my personal narrative.", awards: ["Literary Excellence in Memoir"] },
  { id: 28, title: "Becoming Me", author: "Michelle Obama", category: "Memoir", image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "440", isbn: "978-28-23456-791-7", description: "An intimate, powerful, and inspiring memoir by the former First Lady of the United States.", services: DEFAULT_SERVICES, testimonial: "Dignity and grace in every page. A truly premium publishing experience.", awards: ["International Bestseller"] },
  { id: 29, title: "The Last Lecture", author: "Randy Pausch", category: "Memoir", image: "https://images.unsplash.com/photo-1473172738948-5782ee49864e?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "210", isbn: "978-29-23456-791-8", description: "What wisdom would we impart to the world if we knew it was our last chance?", services: ["Ghostwriting", "Formatting"], testimonial: "They helped consolidate a lifetime of wisdom into a concise, beautiful book.", awards: ["Inspirational Book of the Year"] },
  { id: 30, title: "Open", author: "Andre Agassi", category: "Memoir", image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "480", isbn: "978-30-23456-791-9", description: "A surprisingly candid and compelling autobiography of one of the most talented tennis players in history.", services: DEFAULT_SERVICES, testimonial: "Honest and hard-hitting design for an honest and hard-hitting story.", awards: ["Sports Book Prize"] },

  // Children's Books (6 items)
  { id: 31, title: "Little Fox", author: "Amy Wu", category: "Children's Books", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "32", isbn: "978-31-23456-792-0", description: "A delightful tale of a small fox finding its way through the big, wide world.", services: ["Illustration", "Publishing"], testimonial: "The colors are so vibrant! It's every child's dream book.", awards: ["Best Illustrated Children's Book"] },
  { id: 32, title: "Moon Explorer", author: "Buzz Aldrin", category: "Children's Books", image: "https://images.unsplash.com/photo-1454789548928-154df6613322?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "40", isbn: "978-32-23456-792-1", description: "An educational adventure taking young readers on a journey through our solar system.", services: ["Formatting", "Publishing"], testimonial: "Accurate and fun. The perfect mix for young explorers.", awards: ["STEM Science Award for Kids"] },
  { id: 33, title: "The Magic Hat", author: "Paul Daniels", category: "Children's Books", image: "https://images.unsplash.com/photo-1533158307587-828f0a76ef46?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "36", isbn: "978-33-23456-792-2", description: "A whimsical story about a hat that can grant wishes, but with a magical twist.", services: ["Illustration", "Ghostwriting"], testimonial: "The storytelling is enchanting and the drawings are magical.", awards: ["Imagination Library Selection"] },
  { id: 34, title: "Brave Bunny", author: "Sarah Jane", category: "Children's Books", image: "https://images.unsplash.com/photo-1535241749838-299277b6305f?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "28", isbn: "978-34-23456-792-3", description: "Brave Bunny discovers that courage is being scared but still doing what's right.", services: DEFAULT_SERVICES, testimonial: "A sweet lesson taught through beautiful art and simple words.", awards: ["Early Childhood Literacy Award"] },
  { id: 35, title: "Stellar Quest", author: "Chris Hadfield", category: "Children's Books", image: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=800&auto=format&fit=crop", year: "2023", pages: "44", isbn: "978-35-23456-792-4", description: "Join the space crew on a quest to save a star in this intergalactic adventure.", services: ["Illustration", "Layout"], testimonial: "Out of this world! The design is truly stellar.", awards: ["Future Astronauts' Choice"] },
  { id: 36, title: "Ocean Friends", author: "Sylvia Earle", category: "Children's Books", image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?q=80&w=800&auto=format&fit=crop", year: "2024", pages: "38", isbn: "978-36-23456-792-5", description: "Dive deep and discover the wonderful creatures that live in our oceans.", services: DEFAULT_SERVICES, testimonial: "Educational, beautiful, and important. Every kid should have this.", awards: ["Ocean Conservation Awareness Award"] },
];
