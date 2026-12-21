// Titles, accessible descriptions, framing and links can be changed independently of the 3D geometry.
// Each point gives its horizontal and vertical position (%) on the uncropped image, followed by its destination.
export const scenes = {
  lake: {
    title: "Lake view",
    alt: "Golden light on a timber cabin and jetty overlooking the lake",
    focus: [0.775, 0.56],
    points: [
      [71.7, 53.8, "porch"],
      [32, 54, "pond"],
    ],
  },
  path: {
    title: "Path view",
    alt: "The gravel path between the gabled cabins and the five cars at the entrance",
    focus: [0.16, 0.5],
    points: [
      [21.1, 50, "living"],
      [76, 51, "cars"],
      [51, 50, "pond"],
    ],
  },
  aerial: {
    title: "Aerial view",
    alt: "All six timber cabins, the entrance car park, swings and the pond with four timber decks",
    focus: [0.4, 0.53],
    points: [
      [20, 32, "cars"],
      [30.8, 35, 3],
      [37, 52, 4],
      [42, 34, 5],
      [51, 51, 6],
      [57.5, 35, 7],
      [63, 54, 8],
      [71, 40, 9],
      [85, 47, "pond"],
    ],
  },
  pond: {
    title: "Pond",
    alt: "Light on the pond seen from the waterside deck, with three smaller wooden piers on the far bank",
    focus: [0.54, 0.48],
    points: [
      [35, 45, "lake"],
      [55, 48, 10],
    ],
  },
  porch: {
    title: "Porch",
    alt: "Birches and the jetty seen from two wicker chairs on the timber porch",
    focus: [0.79, 0.57],
    points: [
      [82, 47, "living"],
      [32, 52, "pond"],
    ],
  },
  living: {
    title: "Living area",
    alt: "A timber staircase, blue rug and a breakfast bar with teal shelving",
    focus: [0.32, 0.51],
    points: [
      [33, 54, "bed"],
      [14, 51, "bath"],
      [5, 72, "kitchen"],
      [47, 23, "loft"],
    ],
  },
  kitchen: {
    title: "Kitchen",
    alt: "Sage cabinets, brass handles, black tap and a white stone worktop in the kitchenette",
    focus: [0.46, 0.5],
    points: [
      [72, 39, "bath"],
      [94, 42, "bed"],
    ],
  },
  bed: {
    title: "Bedroom",
    alt: "Upholstered bed, layered linen, bedside lamps and a window overlooking the meadow",
    focus: [0.56, 0.54],
    points: [[68, 32, "lake"]],
  },
  bath: {
    title: "Bathroom",
    alt: "Speckled terrazzo walls, cobalt floor tiles and a black basin above a blue vanity",
    focus: [0.58, 0.51],
    points: [],
  },
  loft: {
    title: "Loft",
    alt: "Desk under the small triangular window and a single bed with a rust-coloured throw",
    focus: [0.62, 0.45],
    points: [[32, 54, "living"]],
  },
  arrive: {
    title: "Arrival",
    alt: "The first gabled cabin from the approach through the trees",
    focus: [0.34, 0.5],
    points: [
      [38, 48, "living"],
      [73, 58, "trail"],
    ],
  },
  trail: {
    title: "Meadow path",
    alt: "Gravel path between the cabins at the edge of the play area",
    focus: [0.4, 0.53],
    points: [
      [37, 51, "porch"],
      [78, 46, "playground"],
    ],
  },
  playground: {
    title: "Play area",
    alt: "A pair of timber swings in late sunlight",
    focus: [0.58, 0.44],
    points: [[19, 50, "trail"]],
  },
  cars: {
    title: "Parking",
    alt: "VW T-Roc, Mercedes GLC, Audi Q8, Mercedes G-Class and AMG C63 S at the meadow parking area",
    focus: [0.5, 0.5],
    points: [
      [12, 38, 13],
      [30, 38, 14],
      [50, 38, 15],
      [70, 32, 16],
      [89, 38, 17],
    ],
  },
};
export const grounds = ["arrive", "trail", "playground", "cars"];
export const outside = ["lake", "path", "aerial", "pond"];
export const inside = ["porch", "living", "kitchen", "bed", "bath", "loft"];
export const cabinViews = [3, 4, 5, 7, 8, 9];
