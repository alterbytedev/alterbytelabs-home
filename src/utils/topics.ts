// The colour and line drawing of the covers, per category. A post may use any
// category: one that is not listed here gets a colour and drawing made from its
// name. Add an entry to give it its own. AGENTS.md describes the style to keep.

type Point = { x: number; y: number };

type Area = {
  width: number;
  height: number;
  /** Centre of the cover. */
  cx: number;
  cy: number;
  /** How far a drawing may go from the centre, up and down. */
  reach: number;
};

type Topic = {
  background: string;
  /** Colour of the lines, dots and letters: #fff or #000. */
  ink: string;
  /** Thin lines as SVG path data, and the points that get a dot. */
  draw: (area: Area) => { lines: string; nodes: Point[] };
};

const line = (points: Point[]) =>
  `M${points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;

const circle = ({ x, y }: Point, r: number) =>
  `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

/** `count` points on a circle, starting at the top. `turn` is in steps. */
const ring = ({ cx, cy }: Area, count: number, radius: number, turn = 0) =>
  Array.from({ length: count }, (_, i) => {
    const angle = ((i + turn) / count) * Math.PI * 2 - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  });

const topics: Record<string, Topic> = {
  // A mesh: every node on the ring links to two distant ones.
  networking: {
    background: "#2478e0",
    ink: "#fff",
    draw: area => {
      const nodes = ring(area, 18, area.reach);
      const lines = nodes.flatMap((from, i) =>
        [5, 7].map(hop => line([from, nodes[(i + hop) % nodes.length]]))
      );
      return { lines: lines.join(""), nodes };
    },
  },
  // Layers of defence: nested hexagons, each turned a little further.
  security: {
    background: "#000",
    ink: "#fff",
    draw: area => {
      const layers = Array.from({ length: 9 }, (_, i) =>
        ring(area, 6, (area.reach * 1.1 * (i + 1)) / 9, (i + 1) * 0.09)
      );
      return {
        lines: layers.map(corners => `${line(corners)}Z`).join(""),
        nodes: layers[8],
      };
    },
  },
  // Repeating runs: the same wave, shifted a step each time.
  automation: {
    background: "#ffc53d",
    ink: "#000",
    draw: ({ width, cy, reach }) => {
      const waves = Array.from({ length: 7 }, (_, run) =>
        Array.from({ length: 49 }, (_, i) => ({
          x: (width * i) / 48,
          y: cy + Math.sin(i / 3.8 + run * 0.35) * reach * (1 - run * 0.12),
        }))
      );
      return {
        lines: waves.map(line).join(""),
        nodes: waves[0].filter((_, i) => i % 4 === 2),
      };
    },
  },
  // Page frames: the same layout at every screen width.
  "web development": {
    background: "#c2255c",
    ink: "#fff",
    draw: ({ cx, cy, reach }) => {
      const frames = Array.from({ length: 6 }, (_, i) => {
        const x = reach * (2.1 - i * 0.34);
        const y = reach * (1 - i * 0.09);
        const bar = cy - y + reach * 0.16;
        return {
          corners: [
            { x: cx - x, y: cy - y },
            { x: cx + x, y: cy - y },
            { x: cx + x, y: cy + y },
            { x: cx - x, y: cy + y },
          ],
          bar: [
            { x: cx - x, y: bar },
            { x: cx + x, y: bar },
          ],
        };
      });
      return {
        lines: frames
          .map(({ corners, bar }) => `${line(corners)}Z${line(bar)}`)
          .join(""),
        nodes: frames.flatMap(({ corners }) => corners.slice(0, 2)),
      };
    },
  },
  // Regions that overlap: circles around a shared centre.
  cloud: {
    background: "#087f7a",
    ink: "#fff",
    draw: area => {
      const centres = ring(area, 10, area.reach * 0.5);
      const radius = area.reach * 0.5;
      return {
        lines: centres.map(({ x, y }) => circle({ x, y }, radius)).join(""),
        nodes: ring(area, 10, area.reach),
      };
    },
  },
  // Layers of a network, every point linked to the whole next layer.
  ai: {
    background: "#6741d9",
    ink: "#fff",
    draw: ({ cx, cy, reach }) => {
      const layers = [3, 5, 7, 5, 3].map((count, layer) =>
        Array.from({ length: count }, (_, i) => ({
          x: cx + (layer - 2) * reach * 1.05,
          y: cy + (i - (count - 1) / 2) * reach * 0.32,
        }))
      );
      return {
        lines: layers
          .slice(1)
          .flatMap((to, i) => layers[i].flatMap(a => to.map(b => line([a, b]))))
          .join(""),
        nodes: layers.flat(),
      };
    },
  },
  // Graphs over time, with a dot on every peak.
  monitoring: {
    background: "#ff7a3d",
    ink: "#000",
    draw: ({ width, cy, reach }) => {
      const graphs = Array.from({ length: 4 }, (_, row) =>
        Array.from({ length: 33 }, (_, i) => ({
          x: (width * i) / 32,
          y:
            cy +
            (row - 1) * reach * 0.6 -
            ((i + row * 3) % 8 === 4 ? reach * 0.5 : ((i * 5) % 3) * 3),
        }))
      );
      return {
        lines: graphs.map(line).join(""),
        nodes: graphs.flatMap((graph, row) =>
          graph.filter((_, i) => (i + row * 3) % 8 === 4)
        ),
      };
    },
  },
  // Machines on one host: a stack of flat plates.
  virtualization: {
    background: "#a9e34b",
    ink: "#000",
    draw: ({ cx, cy, reach }) => {
      const plates = Array.from({ length: 7 }, (_, i) => {
        const y = cy + (i - 3) * reach * 0.21;
        return [
          { x: cx, y: y - reach * 0.37 },
          { x: cx + reach * 1.6, y },
          { x: cx, y: y + reach * 0.37 },
          { x: cx - reach * 1.6, y },
        ];
      });
      return {
        lines: plates.map(corners => `${line(corners)}Z`).join(""),
        nodes: [
          ...plates.flatMap(p => [p[1], p[3]]),
          plates[0][0],
          plates[6][2],
        ],
      };
    },
  },
};

const SPARE_COLOURS = [
  ["#c92a2a", "#fff"],
  ["#2b7a3b", "#fff"],
  ["#495057", "#fff"],
  ["#ffa8d5", "#000"],
  ["#8f4a17", "#fff"],
  ["#74d3f0", "#000"],
];

/** A closed curve whose loops and colour follow from the name of the category. */
function makeTopic(name: string): Topic {
  let seed = 7;
  for (const letter of name) seed = (seed * 31 + letter.charCodeAt(0)) >>> 0;
  const [background, ink] = SPARE_COLOURS[seed % SPARE_COLOURS.length];
  const loops = 5 + ((seed >>> 4) % 7);
  const depth = 0.3 + ((seed >>> 8) % 4) * 0.1;

  return {
    background,
    ink,
    draw: ({ cx, cy, reach }) => {
      const curve = (turn: number) =>
        Array.from({ length: 241 }, (_, i) => {
          const angle = (i / 240) * Math.PI * 2;
          const radius =
            reach * (1 - depth + depth * Math.cos(loops * angle + turn));
          return {
            x: cx + Math.sin(angle) * radius * 1.5,
            y: cy - Math.cos(angle) * radius,
          };
        });
      return {
        lines: Array.from({ length: 6 }, (_, i) => line(curve(i * 0.5))).join(
          ""
        ),
        nodes: Array.from(
          { length: loops },
          (_, i) => curve(0)[Math.round((i / loops) * 240)]
        ),
      };
    },
  };
}

export const getTopic = (name: string): Topic =>
  Object.hasOwn(topics, name) ? topics[name] : makeTopic(name);

