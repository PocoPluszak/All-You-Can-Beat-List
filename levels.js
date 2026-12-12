// ==========================================
// LIST CONFIGURATION
// ==========================================
const CONFIG = {
  listName: "All-You-Can-Beat List",
  maxPoints: 750, // Points for #1
  minPoints: 300,   // Points for the last ranked level
  listSize: 50    // How many levels award points
};

// ==========================================
// LEVELS DATA (Top to Bottom = #1, #2, #3...)
// ==========================================
const LEVELS = [
  {
    id: "level-1", // Unique short URL slug (no spaces)
    name: "Example Level",
    creator: "CreatorOne",
    verifier: "PlayerOne",
    levelId: "12345678", // In-game GD Level ID
    youtubeId: "dQw4w9WgXcQ", // The 11 characters after v= in the URL
    victors: [
      { player: "PlayerOne", video: "https://youtube.com" },
      { player: "PlayerTwo", video: "https://youtube.com" }
    ]
  },
  {
    id: "level-2",
    name: "Example Level Two",
    creator: "CreatorTwo",
    verifier: "PlayerTwo",
    levelId: "87654321",
    youtubeId: "dQw4w9WgXcQ",
    victors: [
      { player: "PlayerTwo", video: "https://youtube.com" }
    ]
  }
];
