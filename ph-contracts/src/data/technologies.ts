import { mediaAssets } from "./media";

export type TechSpec = { label: string; value: string };

export type Technology = {
  id: string;
  slug: string;
  title: string;
  category: string;
  img?: string;
  description: string;
  longDescription: string;
  specs: TechSpec[];
};

export const technologies: Technology[] = [
  {
    id: "orbital",
    slug: "orbital-shipyards",
    title: "Orbital Shipyards",
    category: "Infrastructure",
    img: mediaAssets?.[1]?.src,
    description:
      "Our modular zero-gravity construction platforms in LEO enable continuous assembly of vessels and hab rings too large to launch from Earth's surface. Orbital Shipyard Alpha currently supports 14 simultaneous assembly bays and a crew complement of 380 specialists.",
    longDescription:
      "Helios Orbital Shipyards are the backbone of permanent space industry. Built as modular truss networks in low Earth orbit, they host continuous fabrication of interplanetary vessels, habitat rings, and depot modules that cannot survive a ground launch. Shipyard Alpha operates fourteen active assembly bays with robotic arms, crew habitats, and on-orbit logistics that keep construction running without Earth-side downtime.",
    specs: [
      { label: "Assembly Bays", value: "14 Active" },
      { label: "Max Module Mass", value: "2,400 tonnes" },
      { label: "Altitude", value: "420 km LEO" },
      { label: "Crew Complement", value: "380" },
    ],
  },
  {
    id: "robotics",
    slug: "lunar-robotics",
    title: "Lunar Construction Robotics",
    category: "Robotics",
    img: mediaAssets?.[2]?.src,
    description:
      "Autonomous robotic systems engineered for the lunar vacuum and extreme thermal cycles. The Lunar Crawler excavates and grades regolith at 800 m² per hour; the Sky Crane positions structural modules with ±3 mm precision at full operational mass.",
    longDescription:
      "Our lunar robotics fleet is purpose-built for vacuum, radiation, and 300°C thermal swings. Crawler swarms prepare foundations and berms; Sky Crane manipulators place habitat modules with millimeter accuracy. Fleet coordination software keeps sixty-plus units synchronized across multi-kilometer construction sites without continuous Earth teleoperation.",
    specs: [
      { label: "Crawler Excavation Rate", value: "800 m²/hr" },
      { label: "Positioning Accuracy", value: "±3 mm" },
      { label: "Operating Temp Range", value: "-173°C to +127°C" },
      { label: "Swarm Units Deployed", value: "62" },
    ],
  },
  {
    id: "mining",
    slug: "asteroid-mining",
    title: "Asteroid Mining",
    category: "Resource Extraction",
    img: mediaAssets?.[3]?.src,
    description:
      "Fully autonomous prospecting and extraction platforms capable of latching onto C-type and S-type asteroids to harvest iron, nickel, platinum-group metals, and water ice. Current mission: 2029 Itokawa revisit with deep-core extraction drill suite.",
    longDescription:
      "Helios mining platforms latch to near-Earth and belt asteroids, prospect with onboard spectrometers, and extract metals and volatiles for in-space refining. Water ice feeds propellant depots; platinum-group metals and structural iron feed orbital manufacturing. Autonomy packages are rated for multi-year missions with sparse Earth contact.",
    specs: [
      { label: "Target Bodies", value: "C-type, S-type" },
      { label: "Extraction Rate", value: "12 tonnes/day" },
      { label: "Max Mission Duration", value: "42 months" },
      { label: "Ore Processing Onboard", value: "Yes" },
    ],
  },
  {
    id: "propulsion",
    slug: "fusion-propulsion",
    title: "Fusion Propulsion",
    category: "Propulsion",
    img: mediaAssets?.[4]?.src,
    description:
      "Helios Orion-Class fusion-pulse drives achieve specific impulse of 900–1,200 seconds, enabling trans-planetary journeys in 26–31 days. Three drives currently operational; production capacity scaling to 8 units per annum by 2051.",
    longDescription:
      "The Orion-Class fusion-pulse drive collapses Earth–Mars transit into roughly a month. Magnetic nozzle design and pulsed ignition cycles deliver high thrust with specific impulse an order of magnitude above chemical stages. Three flight units are certified; production is scaling to meet Mars Gateway and belt logistics demand.",
    specs: [
      { label: "Specific Impulse", value: "900–1,200 s" },
      { label: "Earth–Mars Transit", value: "26–31 days" },
      { label: "Thrust (per unit)", value: "450 kN" },
      { label: "Operational Units", value: "3" },
    ],
  },
  {
    id: "communication",
    slug: "communication",
    title: "Deep-Space Communication",
    category: "Networks",
    img: mediaAssets?.[6]?.src,
    description:
      "Phased-array quantum-relay stations maintaining high-bandwidth, low-latency communication across the solar system. The backbone supports real-time teleoperation of lunar and orbital assets and asynchronous deep-probe command sequences.",
    longDescription:
      "Helios relay stations form a solar-system backbone for command, telemetry, and high-rate science downlink. Phased arrays and quantum-assisted links keep lunar and LEO assets under near-real-time control while deep probes store-and-forward through the same mesh. Coverage and redundancy are designed for continuous settlement operations.",
    specs: [
      { label: "Network Nodes", value: "7 Active" },
      { label: "Max Bandwidth", value: "2.4 Gbps" },
      { label: "Mars Round-Trip Delay", value: "3–22 min" },
      { label: "Quantum Relay Coverage", value: "99.7%" },
    ],
  },
  {
    id: "logistics",
    slug: "mars-logistics",
    title: "Mars Logistics",
    category: "Infrastructure",
    img: mediaAssets?.[5]?.src,
    description:
      "End-to-end supply chain orchestration from Earth orbit through lunar waypoints to Mars surface depots. The system coordinates manifest planning, cargo routing, and just-in-time delivery protocols sustaining permanent settlement operations.",
    longDescription:
      "Mars Logistics is Helios's end-to-end cargo system: orbital depots, lunar waypoints, and surface conveyors coordinated by a single manifesting layer. Planners route propellant, habitat modules, and consumables with visibility from Earth launch through Mars touchdown—keeping permanent crews supplied without ad-hoc missions.",
    specs: [
      { label: "Cargo Throughput (annual)", value: "8,400 tonnes" },
      { label: "Depot Nodes", value: "4" },
      { label: "Average Delivery Cycle", value: "118 days" },
      { label: "Supply Chain Visibility", value: "End-to-end" },
    ],
  },
];

export function getTechnologyBySlug(slug: string): Technology | undefined {
  return technologies.find((t) => t.slug === slug);
}
