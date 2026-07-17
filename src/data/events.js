// Seed events for the Puppy Playdate Meetup app.
// In a production app these would come from a backend API; here we mock the
// backend with localStorage (see useLocalStorage), seeding it on first load.

export const SEED_EVENTS = [
  {
    id: "ev1",
    title: "Sunset Park Small Dog Splash",
    date: "2026-07-18",
    time: "5:00 PM",
    park: "Warner Park Dog Beach",
    size: "small",
    sizeLabel: "Small dogs",
    maxDogs: 15,
    spotsLeft: 2,
    description:
      "An easy-going evening swim session for small breeds. Shallow water access, shade tents, and plenty of tennis balls. Great for first-timers who are a little nervous around bigger dogs.",
    activities: ["Beach swimming", "Fetch games", "Treat bar for pups"],
    comments: [
      {
        id: "c1",
        name: "Marisol P.",
        text: "Is the water shallow enough for a nervous 8lb chihuahua?",
        replies: [{ id: "c1r1", name: "Organizer", text: "Yes! There's a roped-off shallow area just for small breeds." }],
      },
      { id: "c2", name: "Dan K.", text: "Bringing my corgi Biscuit, can't wait!", replies: [] },
    ],
  },
  {
    id: "ev2",
    title: "Saturday Morning Big Dog Romp",
    date: "2026-07-19",
    time: "9:00 AM",
    park: "Elver Park Off-Leash Area",
    size: "large",
    sizeLabel: "Large dogs",
    maxDogs: 20,
    spotsLeft: 8,
    description:
      "A high-energy morning romp for big dogs who need to burn some zoomies. Wide open field, agility tunnels set up, and a water station for hot pups.",
    activities: ["Open-field zoomies", "Agility tunnels", "Group fetch"],
    comments: [
      {
        id: "c3",
        name: "Theo R.",
        text: "Any breed restrictions or is it just a size thing?",
        replies: [{ id: "c3r1", name: "Organizer", text: "Just size — roughly 50lb and up. All breeds welcome!" }],
      },
    ],
  },
  {
    id: "ev3",
    title: "Midweek Medium Mingle",
    date: "2026-07-22",
    time: "6:00 PM",
    park: "Token Creek Dog Park",
    size: "medium",
    sizeLabel: "Medium dogs",
    maxDogs: 12,
    spotsLeft: 5,
    description:
      "A relaxed weeknight meetup for medium-sized pups to socialize after work. Shaded picnic tables for owners to chat while the dogs play.",
    activities: ["Off-leash socializing", "Obstacle course", "Owner meet & greet"],
    comments: [{ id: "c4", name: "Alicia W.", text: "Is there parking close to the entrance?", replies: [] }],
  },
  {
    id: "ev4",
    title: "Puppy Social Hour (All Sizes)",
    date: "2026-07-25",
    time: "4:00 PM",
    park: "Quann Park",
    size: "all",
    sizeLabel: "All sizes welcome",
    maxDogs: 25,
    spotsLeft: 12,
    description:
      "A gentle, supervised social hour split into size-based play groups so every dog — tiny to giant — gets a comfortable match. Perfect for puppies still learning their manners.",
    activities: ["Size-grouped play pens", "Puppy manners tips", "Photo booth"],
    comments: [
      {
        id: "c5",
        name: "Grace L.",
        text: "My puppy is only 4 months, is that okay?",
        replies: [{ id: "c5r1", name: "Organizer", text: "Absolutely, just make sure vaccinations are up to date!" }],
      },
      { id: "c6", name: "Omar S.", text: "Loved this last month, see you all there!", replies: [] },
    ],
  },
  {
    id: "ev5",
    title: "Small Paws Picnic",
    date: "2026-08-01",
    time: "11:00 AM",
    park: "Hilldale Green Space",
    size: "small",
    sizeLabel: "Small dogs",
    maxDogs: 10,
    spotsLeft: 1,
    description:
      "A cozy picnic-style playdate for small breeds. Bring a blanket, meet other small-dog owners, and let the pups mingle in a calm, enclosed grassy pen.",
    activities: ["Enclosed play pen", "Owner picnic", "Small-breed trivia"],
    comments: [],
  },
  {
    id: "ev6",
    title: "Big Dog Beach Day",
    date: "2026-08-05",
    time: "3:00 PM",
    park: "Governor Nelson State Park Beach",
    size: "large",
    sizeLabel: "Large dogs",
    maxDogs: 18,
    spotsLeft: 9,
    description:
      "A full beach day for big water-loving dogs. Deep-water access for strong swimmers, fetch-the-stick contests, and towels provided at the exit.",
    activities: ["Deep-water swimming", "Fetch contest", "Sandy zoomies"],
    comments: [{ id: "c7", name: "Priya N.", text: "Is there a fee for state park entry?", replies: [] }],
  },
];

export const SIZE_FILTERS = [
  { key: "all", label: "All sizes" },
  { key: "small", label: "Small" },
  { key: "medium", label: "Medium" },
  { key: "large", label: "Large" },
];
