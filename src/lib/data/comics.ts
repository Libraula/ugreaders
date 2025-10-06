export type Comic = {
  id: string;
  slug: string;
  title: string;
  price: number; // in UGX (Ugandan Shillings)
  genre: "superhero" | "manga" | "adventure" | "horror" | "romance" | "fantasy" | "sci-fi";
  coverImages: string[];
  shortDescription: string;
  description: string;
  author: string;
  artist: string;
  publisher: string;
  issueNumber?: number;
  volumeNumber?: number;
  publicationDate: string;
  pageCount: number;
  rating: number; // 1-5 stars
  specs: { label: string; value: string }[];
};

export const comics: Comic[] = [
  {
    id: "c-superhero-001",
    slug: "amazing-spider-man-spectacular-web-slinger",
    title: "The Amazing Spider-Man: Spectacular Web-Slinger",
    price: 15000,
    genre: "superhero",
    coverImages: [
      "/images/comics/amazing-spider-man-cover-1.svg",
      "/images/comics/amazing-spider-man-cover-2.svg"
    ],
    shortDescription: "Spider-Man swings into action in this thrilling adventure through New York City.",
    description: "When a new villain threatens the safety of New York City, Spider-Man must use all his powers to protect the innocent. Join Peter Parker as he navigates the challenges of being both a superhero and a regular teenager in this action-packed comic book adventure.",
    author: "Stan Lee",
    artist: "Steve Ditko",
    publisher: "Marvel Comics",
    issueNumber: 1,
    volumeNumber: 1,
    publicationDate: "2024-01-15",
    pageCount: 32,
    rating: 4.8,
    specs: [
      { label: "Genre", value: "Superhero" },
      { label: "Age Rating", value: "Teen+" },
      { label: "Format", value: "Single Issue" }
    ]
  },
  {
    id: "c-manga-001",
    slug: "dragon-ball-super-ultimate-power",
    title: "Dragon Ball Super: Ultimate Power",
    price: 12000,
    genre: "manga",
    coverImages: [
      "/images/comics/dragon-ball-super-cover-1.svg",
      "/images/comics/dragon-ball-super-cover-2.svg"
    ],
    shortDescription: "Goku reaches new levels of power in this epic Dragon Ball adventure.",
    description: "The universe is in danger and only Goku and his friends can save it. Watch as our heroes push beyond their limits to achieve ultimate power and protect everything they hold dear. Action-packed battles and stunning artwork await!",
    author: "Akira Toriyama",
    artist: "Toyotarou",
    publisher: "Shueisha",
    issueNumber: 85,
    volumeNumber: 15,
    publicationDate: "2024-02-01",
    pageCount: 45,
    rating: 4.9,
    specs: [
      { label: "Genre", value: "Manga" },
      { label: "Age Rating", value: "Teen" },
      { label: "Format", value: "Monthly" }
    ]
  },
  {
    id: "c-fantasy-001",
    slug: "mystic-realm-guardians-awakening",
    title: "Mystic Realm: Guardians Awakening",
    price: 18000,
    genre: "fantasy",
    coverImages: [
      "/images/comics/mystic-realm-cover-1.svg"
    ],
    shortDescription: "Enter a magical world where ancient guardians awaken to protect their realm.",
    description: "In a world where magic and technology collide, ancient guardians must awaken to face a new threat. Follow the journey of young heroes as they discover their powers and learn to protect the mystical realm from dark forces that seek to destroy it.",
    author: "Sarah Chen",
    artist: "Marcus Thompson",
    publisher: "Fantasy Comics Inc",
    issueNumber: 1,
    volumeNumber: 1,
    publicationDate: "2024-01-20",
    pageCount: 38,
    rating: 4.6,
    specs: [
      { label: "Genre", value: "Fantasy" },
      { label: "Age Rating", value: "Teen+" },
      { label: "Format", value: "Limited Series" }
    ]
  },
  {
    id: "c-horror-001",
    slug: "midnight-shadows-haunted-tales",
    title: "Midnight Shadows: Haunted Tales",
    price: 16000,
    genre: "horror",
    coverImages: [
      "/images/comics/midnight-shadows-cover-1.svg"
    ],
    shortDescription: "Spine-chilling horror stories that will keep you up at night.",
    description: "Enter the world of supernatural terror where shadows come alive and nightmares become reality. This collection of haunting tales will test your courage and challenge your perception of what's real and what's just a trick of the mind.",
    author: "Edgar Blackwood",
    artist: "Luna Darkmore",
    publisher: "Horror House Comics",
    issueNumber: 13,
    volumeNumber: 2,
    publicationDate: "2024-02-15",
    pageCount: 28,
    rating: 4.3,
    specs: [
      { label: "Genre", value: "Horror" },
      { label: "Age Rating", value: "Mature" },
      { label: "Format", value: "Anthology" }
    ]
  },
  {
    id: "c-sci-fi-001",
    slug: "cosmic-voyager-space-odyssey",
    title: "Cosmic Voyager: Space Odyssey",
    price: 17000,
    genre: "sci-fi",
    coverImages: [
      "/images/comics/cosmic-voyager-cover-1.svg"
    ],
    shortDescription: "Journey through the stars in this epic space adventure.",
    description: "Captain Nova and her crew embark on a dangerous mission to explore uncharted regions of space. Encounter alien civilizations, discover ancient technologies, and face the unknown in this thrilling science fiction epic that spans across galaxies.",
    author: "Isaac Newton",
    artist: "Galaxy Studios",
    publisher: "Sci-Fi Comics Ltd",
    issueNumber: 7,
    volumeNumber: 1,
    publicationDate: "2024-01-10",
    pageCount: 42,
    rating: 4.7,
    specs: [
      { label: "Genre", value: "Science Fiction" },
      { label: "Age Rating", value: "Teen+" },
      { label: "Format", value: "Ongoing Series" }
    ]
  },
  {
    id: "c-adventure-001",
    slug: "treasure-hunters-lost-kingdom",
    title: "Treasure Hunters: The Lost Kingdom",
    price: 14000,
    genre: "adventure",
    coverImages: [
      "/images/comics/treasure-hunters-cover-1.svg"
    ],
    shortDescription: "Follow brave adventurers as they search for ancient treasures.",
    description: "Join archaeologist Dr. Maya Stevens and her team as they venture into unexplored territories to uncover the secrets of a lost civilization. Danger lurks around every corner in this thrilling adventure filled with ancient puzzles, deadly traps, and priceless treasures.",
    author: "Adventure Comics Team",
    artist: "Expedition Art Studio",
    publisher: "Quest Publications",
    issueNumber: 3,
    volumeNumber: 1,
    publicationDate: "2024-02-05",
    pageCount: 35,
    rating: 4.4,
    specs: [
      { label: "Genre", value: "Adventure" },
      { label: "Age Rating", value: "All Ages" },
      { label: "Format", value: "Mini-Series" }
    ]
  },
  {
    id: "c-romance-001",
    slug: "romance-hearts-midnight-promise",
    title: "Romance Hearts: Midnight Promise",
    price: 9500,
    genre: "romance",
    coverImages: [
      "/images/comics/romance-hearts-cover-1.svg"
    ],
    shortDescription: "A heartwarming tale of love under the starlit sky.",
    description: "When Emma meets Daniel on a moonlit evening in the city, neither expected to find their soulmate. Follow their romantic journey as they navigate the challenges of modern love, family expectations, and personal dreams in this touching story that will warm your heart.",
    author: "Isabella Rose",
    artist: "Romantic Art Studio",
    publisher: "Love Comics Publishing",
    issueNumber: 7,
    volumeNumber: 2,
    publicationDate: "2024-02-14",
    pageCount: 24,
    rating: 4.5,
    specs: [
      { label: "Genre", value: "Romance" },
      { label: "Age Rating", value: "Teen+" },
      { label: "Format", value: "Monthly Series" }
    ]
  }
];

export function formatPrice(amountUGX: number) {
  return new Intl.NumberFormat("en-UG", { style: "currency", currency: "UGX", maximumFractionDigits: 0 }).format(amountUGX);
}

export function getComicsByGenre(genre: Comic["genre"]) {
  return comics.filter(comic => comic.genre === genre);
}

export function getFeaturedComics(count: number = 3) {
  return comics.slice(0, count);
}

export function getTopRatedComics(count: number = 5) {
  return comics.sort((a, b) => b.rating - a.rating).slice(0, count);
}