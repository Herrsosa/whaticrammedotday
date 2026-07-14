export type ContextKind = "conversation" | "listed" | "context";

export type InfrastructureCompany = {
  name: string;
  ticker?: string;
  relationship: string;
  context: ContextKind;
  marketUrl?: string;
};

export type InfrastructureLayer = {
  id: string;
  shortLabel: string;
  title: string;
  role: string;
  demand: string;
  patelPoint: string;
  uncertainty: string;
  companies: InfrastructureCompany[];
};

const nasdaq = (ticker: string) =>
  `https://www.nasdaq.com/market-activity/stocks/${ticker.toLowerCase()}`;

export const infrastructureLayers: InfrastructureLayer[] = [
  {
    id: "models",
    shortLabel: "Models",
    title: "Frontier models",
    role: "Models turn compute into useful capabilities: writing, reasoning, coding and tool use.",
    demand: "When models become more capable, people can give them longer and more valuable jobs. That can create new demand rather than simply make old work cheaper.",
    patelPoint: "Patel contrasts fixed workflows with open-ended assistant work. SemiAnalysis increasingly uses capable models for research, coding and building internal tools, not only for isolated prompts.",
    uncertainty: "Premium quality matters only if better results save enough human time or unlock work that customers value.",
    companies: [
      { name: "Anthropic", relationship: "Develops Claude models used heavily in Patel’s company example.", context: "conversation" },
      { name: "OpenAI", relationship: "Develops models Patel compares with Claude for difficult coding, scientific and mathematical work.", context: "conversation" },
      { name: "Google", ticker: "GOOGL", relationship: "Develops Gemini models and operates its own AI infrastructure.", context: "conversation", marketUrl: nasdaq("GOOGL") },
      { name: "xAI", relationship: "Frontier-model developer named in the discussion of model access at SemiAnalysis.", context: "conversation" },
    ],
  },
  {
    id: "accelerators",
    shortLabel: "Compute",
    title: "Accelerators and custom compute",
    role: "Accelerators perform the heavy calculations needed to train models and run inference.",
    demand: "More model training, longer reasoning and higher inference volume all require more accelerator time.",
    patelPoint: "Nvidia remains central to the buildout. Patel’s wider point is that accelerator fleets also pull demand through the rest of the system.",
    uncertainty: "Value depends on performance, software, supply, competition and how quickly each generation displaces the last.",
    companies: [
      { name: "Nvidia", ticker: "NVDA", relationship: "Supplies AI accelerators, systems and networking used across frontier-model infrastructure.", context: "conversation", marketUrl: nasdaq("NVDA") },
      { name: "AMD", ticker: "AMD", relationship: "Develops AI accelerators and the CPUs that support agent workloads.", context: "conversation", marketUrl: nasdaq("AMD") },
      { name: "Google TPUs", ticker: "GOOGL", relationship: "Google’s custom accelerators provide an alternative path for training and inference.", context: "conversation", marketUrl: nasdaq("GOOGL") },
      { name: "Amazon Trainium", ticker: "AMZN", relationship: "Amazon’s custom AI compute supports workloads inside AWS.", context: "listed", marketUrl: nasdaq("AMZN") },
    ],
  },
  {
    id: "manufacturing",
    shortLabel: "Fabrication",
    title: "Advanced manufacturing",
    role: "Leading chip designs only become physical products when they can be fabricated and packaged at scale.",
    demand: "More accelerators and advanced memory increase demand for leading-edge wafer capacity, specialist equipment and packaging.",
    patelPoint: "Patel uses TSMC and ASML to explain why industry structure matters: concentrated capacity does not automatically produce the same pricing behaviour in every market.",
    uncertainty: "Large capital programmes can add supply, while customer relationships, contracts and pricing discipline determine how much value reaches manufacturers.",
    companies: [
      { name: "TSMC", ticker: "TSM", relationship: "Manufactures many of the world’s leading AI chips at advanced process nodes.", context: "conversation", marketUrl: nasdaq("TSM") },
      { name: "ASML", ticker: "ASML", relationship: "Supplies lithography systems required for leading-edge semiconductor manufacturing.", context: "conversation", marketUrl: nasdaq("ASML") },
      { name: "Advanced packaging", relationship: "Packaging capacity connects processors and high-bandwidth memory into complete accelerator systems.", context: "context" },
    ],
  },
  {
    id: "memory",
    shortLabel: "Memory",
    title: "Memory",
    role: "Fast memory keeps model weights, context and intermediate work close to the processor.",
    demand: "Longer context windows and agents that work for hours can increase the amount of information a system must keep available.",
    patelPoint: "Patel argues that reasoning and long-horizon agents can make memory demand grow differently from raw compute. More accelerators are not enough if memory supply lags.",
    uncertainty: "Memory is cyclical. New capacity, customer inventories, product mix and contract pricing can change scarcity and margins quickly.",
    companies: [
      { name: "SK Hynix", relationship: "Supplies high-bandwidth memory used alongside AI accelerators.", context: "listed" },
      { name: "Micron", ticker: "MU", relationship: "Supplies high-bandwidth and data-centre memory.", context: "listed", marketUrl: nasdaq("MU") },
      { name: "Samsung Electronics", relationship: "Produces memory and other semiconductor components used in data-centre systems.", context: "listed" },
    ],
  },
  {
    id: "cpus",
    shortLabel: "CPUs",
    title: "CPUs",
    role: "CPUs run ordinary software, operating systems and many of the tools surrounding a model.",
    demand: "Agents search, compile code, call databases, operate websites and verify results. Those jobs can require substantial CPU capacity alongside GPUs.",
    patelPoint: "Patel describes AI companies seeking CPU capacity from major clouds and distinguishes high-core-count designs from fewer, faster cores for different agent workloads.",
    uncertainty: "The current demand surge may partly be catch-up. CPUs still receive far less spend per AI system than accelerators and memory.",
    companies: [
      { name: "AMD", ticker: "AMD", relationship: "Supplies high-core-count server CPUs used for parallel agent environments.", context: "conversation", marketUrl: nasdaq("AMD") },
      { name: "Intel", ticker: "INTC", relationship: "Supplies server CPUs and competes for expanding AI-adjacent workloads.", context: "conversation", marketUrl: nasdaq("INTC") },
      { name: "Arm", ticker: "ARM", relationship: "Provides CPU architecture used in cloud and custom server processors.", context: "conversation", marketUrl: nasdaq("ARM") },
      { name: "Nvidia Vera", ticker: "NVDA", relationship: "Nvidia’s CPU design is discussed as part of its integrated AI systems.", context: "conversation", marketUrl: nasdaq("NVDA") },
    ],
  },
  {
    id: "networking",
    shortLabel: "Network",
    title: "Networking",
    role: "Networking moves data between processors, racks and data-centre buildings.",
    demand: "Larger clusters require more bandwidth. Slow links leave costly processors waiting instead of calculating.",
    patelPoint: "The interview examines copper, conventional optics and co-packaged optics. Patel expects optics to matter more over time, but argues that difficult manufacturing and delayed co-packaged optics can extend the role of improved copper and conventional optical links.",
    uncertainty: "Distance, bandwidth, power, cost and manufacturing readiness determine the mix. The discussion does not imply that one technology will win every connection.",
    companies: [
      { name: "Nvidia", ticker: "NVDA", relationship: "Develops switches, interconnects and complete networked AI systems.", context: "conversation", marketUrl: nasdaq("NVDA") },
      { name: "Marvell", ticker: "MRVL", relationship: "Develops data-centre networking and optical connectivity silicon.", context: "conversation", marketUrl: nasdaq("MRVL") },
      { name: "Ciena", ticker: "CIEN", relationship: "Supplies optical networking systems discussed in the wider optics chain.", context: "conversation", marketUrl: nasdaq("CIEN") },
      { name: "Amphenol", ticker: "APH", relationship: "Supplies connectors and cables that remain relevant while copper links persist.", context: "conversation", marketUrl: nasdaq("APH") },
      { name: "Broadcom", ticker: "AVGO", relationship: "Supplies switching and custom-compute connectivity products.", context: "listed", marketUrl: nasdaq("AVGO") },
      { name: "Arista Networks", ticker: "ANET", relationship: "Supplies high-speed data-centre networking equipment.", context: "listed", marketUrl: nasdaq("ANET") },
    ],
  },
  {
    id: "data-centres",
    shortLabel: "Facilities",
    title: "Data-centre power and cooling",
    role: "Facilities hold dense computing systems and keep their temperature and electrical supply within safe limits.",
    demand: "More chips per rack increase heat, power density and the need for cooling, switchgear and backup systems.",
    patelPoint: "Patel treats data centres as physical systems with permitting, construction and conversion constraints—not merely buildings that can be added instantly.",
    uncertainty: "Supply chains are fragmented, projects can be delayed and strong demand does not guarantee equal pricing power for every equipment supplier.",
    companies: [
      { name: "Vertiv", ticker: "VRT", relationship: "Supplies data-centre power management and cooling equipment.", context: "listed", marketUrl: nasdaq("VRT") },
      { name: "Eaton", ticker: "ETN", relationship: "Supplies electrical distribution and power-management equipment.", context: "listed", marketUrl: nasdaq("ETN") },
      { name: "Construction and permitting", relationship: "Local approvals, labour and project delivery can constrain how quickly capacity becomes usable.", context: "context" },
    ],
  },
  {
    id: "power",
    shortLabel: "Power",
    title: "Electricity generation",
    role: "Generation produces electricity; transmission moves it; conversion turns it into the stable voltages chips can use.",
    demand: "Large AI sites need continuous power at a scale that local grid connections may not provide quickly enough.",
    patelPoint: "Patel discusses gas turbines, reciprocating engines and generation placed directly beside data centres. He separates the problem into generation, transmission and conversion.",
    uncertainty: "Fuel, permitting, grid rules, equipment lead times, reliability and power-conversion hardware can each become the binding constraint.",
    companies: [
      { name: "GE Vernova", ticker: "GEV", relationship: "Supplies gas turbines and other generation equipment named in the on-site power discussion.", context: "conversation", marketUrl: nasdaq("GEV") },
      { name: "Mitsubishi Power", relationship: "Supplies gas-turbine systems named in the discussion of dedicated generation.", context: "conversation" },
      { name: "Siemens Energy", relationship: "Supplies power-generation equipment named alongside other turbine providers.", context: "conversation" },
      { name: "Caterpillar", ticker: "CAT", relationship: "Supplies engines and power systems relevant to on-site generation; it is additional listed-market context.", context: "listed", marketUrl: nasdaq("CAT") },
      { name: "On-site generation", relationship: "Gas engines, turbines and batteries can be installed behind the meter when grid connections are delayed.", context: "context" },
    ],
  },
];

export const companyExplorerGroups = [
  { id: "models", label: "Models", layerIds: ["models"] },
  { id: "chips", label: "Chips", layerIds: ["accelerators", "manufacturing", "cpus"] },
  { id: "memory", label: "Memory", layerIds: ["memory"] },
  { id: "networking", label: "Networking", layerIds: ["networking"] },
  { id: "data-centres", label: "Data centres", layerIds: ["data-centres"] },
  { id: "power", label: "Power", layerIds: ["power"] },
] as const;

export function contextLabel(context: ContextKind) {
  if (context === "conversation") return "Mentioned in the conversation";
  if (context === "listed") return "Related listed company";
  return "Additional market context";
}
