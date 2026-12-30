export interface ChronicleEntry {
  date: string;
  paragraphs: string[];
}

export interface ChronicleSection {
  page: number;
  era: string;
  title: string;
  subtitle?: string;
  illustration?: {
    src: string;
    caption: string;
    plate: string;
  };
  showPerceptionDiagram?: boolean;
  entries: ChronicleEntry[];
}

export const PERCEPTION_LEVELS = [
  {
    name: "Reality",
    meaning: "Direct personal sensation, perception, and lived experience.",
  },
  {
    name: "Fact",
    meaning: "The external world existing independently beyond the self.",
  },
  {
    name: "True",
    meaning: "Conviction, moral imagination, and good intention.",
  },
  {
    name: "Fake",
    meaning: "Compromise, concession, and passive acceptance.",
  },
  {
    name: "Lie",
    meaning: "An unreal world constructed outside the self.",
  },
  {
    name: "Ideality",
    meaning: "Sensations and experiences known only through the accounts of others.",
  },
] as const;

export const CHRONICLE_SECTIONS: ChronicleSection[] = [
  {
    page: 1,
    era: "A.D. 2035",
    title: "The Second Great Energy Crisis",
    subtitle: "Parallel Universe 2708# · Earth",
    illustration: {
      src: "/game/chronicle/ill-01-energy-crisis.jpg",
      plate: "Plate I · Cadarache, A.D. 2035",
      caption:
        "The silent toroidal hall after ITER’s aborted Deuterium–Tritium campaign, twenty-seven years in the making.",
    },
    entries: [
      {
        date: "March",
        paragraphs: [
          "The International Thermonuclear Experimental Reactor (ITER) initiates its long-awaited Deuterium–Tritium campaign on schedule. As early critics warned, the reactor is not ready; the run fails. Constructed over twenty-seven years at a cost of roughly €26 billion, the world’s largest magnetically confined tokamak falls dark.",
        ],
      },
      {
        date: "April",
        paragraphs: [
          "The Organization of the Petroleum Exporting Countries (OPEC) abruptly announces a 10% cut in oil exports, sending global energy prices surging—a shock widely attributed to ITER’s March failure.",
          "Public panic spreads as commentators warn that Earth’s energy horizon has closed. Comparable only to the 1973 oil shock of the previous century, the downturn enters history as the Second Great Energy Crisis.",
        ],
      },
    ],
  },
  {
    page: 2,
    era: "A.D. 2036",
    title: "Establishment of Pace Room",
    entries: [
      {
        date: "January",
        paragraphs: [
          "Under the auspices of the International Atomic Energy Agency (IAEA), ITER member states issue a joint statement acknowledging persistent technical and economic barriers in magnetically confined plasma fusion. To accelerate sustainable power deployment and blunt the crisis, the consortium pivots its primary research track toward inertial confinement fusion.",
        ],
      },
      {
        date: "February",
        paragraphs: [
          "Former ITER member states formally join the United States National Ignition Facility (NIF) program. Following intensive negotiations, the partners establish a unified international research body: Pace Room.",
          "Its name reflects the gravity of the hour: too much time had already been lost, and every step forward would have to be measured with discipline, lest humanity’s future slip beyond reach.",
        ],
      },
      {
        date: "April",
        paragraphs: [
          "Theorists propose modeling confinement after stellar fusion itself—establishing a strong gravitational core inside a solid fuel capsule. When fusion intensifies, outward thermal pressure expands the plasma and reduces density to temper the burn; as pressure drops, inward gravitational compression restores density and sustains the reaction for steady, long-term output.",
          "The immediate question—how to generate such a gravitational field on Earth without stellar mass—reopens physics’ century-old problem: unifying the four fundamental forces into a single theory.",
        ],
      },
    ],
  },
  {
    page: 3,
    era: "A.D. 2036 — 2037",
    title: "Realization of the Quantum Computer",
    entries: [
      {
        date: "September 2036",
        paragraphs: [
          "Ultra-long-distance quantum entanglement distribution crosses the 20,000-kilometer mark, placing an intercontinental quantum communications backbone within a five-year horizon.",
        ],
      },
      {
        date: "November 2036",
        paragraphs: [
          "A 1,000-qubit prototype is completed, demonstrating reliable logical qubits and bringing the post-classical computing era into view.",
        ],
      },
      {
        date: "May 2037",
        paragraphs: [
          "The Quantum Artificial Intelligence Laboratory (QAIL) announces that next-generation quantum computers will be committed directly to Pace Room’s inertial confinement fusion simulations.",
        ],
      },
      {
        date: "June 2037",
        paragraphs: [
          "Second-generation quantum communications satellites enter low-Earth orbit, inaugurating a two-year constellation of at least twenty satellites. With the global quantum network established, aerospace engineering pivots toward deep-space exploration.",
        ],
      },
    ],
  },
  {
    page: 4,
    era: "A.D. 2037 — 2038",
    title: "Discovery of the Centaurus Black Hole",
    illustration: {
      src: "/game/chronicle/ill-02-centaurus-probe.jpg",
      plate: "Plate II · Centaurus λ Nebula, A.D. 2038–2043",
      caption:
        "The Pace-1 Detector drifting along the lensing horizon of the Centaurus Black Hole, 4.7 light-years from Earth.",
    },
    entries: [
      {
        date: "November 2037",
        paragraphs: [
          "Pace Room reports major theoretical breakthroughs in the study of quantum gravity.",
        ],
      },
      {
        date: "December 2037",
        paragraphs: [
          "Pace Room announces a joint quantum-gravity exploration program with NASA, extending its experimental horizon into deep space.",
        ],
      },
      {
        date: "March 2038",
        paragraphs: [
          "Observations from the Hubble Space Telescope confirm a previously undetected intermediate-mass black hole near the Centaurus λ Nebula—roughly 4.7 light-years from Earth, far closer than Sagittarius A*. Astronomers designate it the Centaurus Black Hole.",
        ],
      },
      {
        date: "June — August 2038",
        paragraphs: [
          "Pace Room and NASA announce an off-world gravitational survey mission. In August, the rocket carrying the Pace-1 Detector launches from the United States, tasked with conducting in-situ measurements near the Centaurus Black Hole and tracking its trajectory via gamma-ray bursts.",
        ],
      },
    ],
  },
  {
    page: 5,
    era: "A.D. 2043",
    title: "Discovery of Heavy Element 126",
    subtitle: "Parts I & II",
    entries: [
      {
        date: "February",
        paragraphs: [
          "Pace Room and NASA announce that the Pace-1 Detector has reached the Centaurus λ Nebula and commenced physical monitoring of the black hole’s boundary.",
        ],
      },
      {
        date: "October",
        paragraphs: [
          "Horizon instruments detect Element 126—long conjectured to anchor the theoretical island of stability under the placeholder name unbihexium (Ubh-126). Within heavy atomic nuclei, long-range Coulomb repulsion between protons competes against the short-range strong nuclear force; above a critical nucleon count stability fails, yet calculations tracing back to Richard Feynman predicted a closed-shell island centered at Z = 126.",
        ],
      },
      {
        date: "November — December",
        paragraphs: [
          "Pace Room and NASA confirm that the captured sample is a short-lived isotope of Element 126 with a half-life of 2.6 seconds, proving that island-of-stability nuclides exist naturally as primordial radionuclides forged in the early universe.",
          "Further analysis traces the isotope to Hawking radiation at the Centaurus event horizon, where quantum vacuum fluctuations separate particle–antiparticle pairs: one escapes with real positive mass-energy while its partner falls inward with negative energy, slowly reducing the black hole’s mass while conserving total mass-energy.",
          "Because the initial capture yielded too few nuclei—too brief and prone to decoherence—to resolve intrinsic quantum properties, Pace Room expands the collection perimeter, detaching remote micro-probes closer to the horizon.",
        ],
      },
    ],
  },
  {
    page: 7,
    era: "A.D. 2046",
    title: "The Graviton and Truakeum",
    entries: [
      {
        date: "February",
        paragraphs: [
          "The Pace-2 Detector arrives at the Centaurus λ Nebula to assist and relieve Pace-1.",
        ],
      },
      {
        date: "March",
        paragraphs: [
          "Stabilized Element 126 nuclei undergo quantum testing. Measurements isolate an associated zero-spin, zero-charge, zero-rest-mass state. Scientists hypothesize they have detected the mediating quantum of gravity itself—the long-sought bridge between quantum mechanics and general relativity.",
        ],
      },
      {
        date: "August",
        paragraphs: [
          "Pace Room formally confirms the March findings. With the final fundamental mediator verified, the four fundamental forces are unified. Heavy Element 126 nuclei concentrated at black-hole horizons split into persistent macroscopic quantum entanglement across astronomical distances—wormhole channels linking massive bodies whose stretched entanglement manifests as spacetime curvature and gravitational waves.",
        ],
      },
      {
        date: "October",
        paragraphs: [
          "Pace Room officially names natural Element 126 Truakeum (Tk), paired with the Chinese name “Chuang” (创)—signifying creation and the key that unlocked the unified architecture of the cosmos.",
        ],
      },
    ],
  },
  {
    page: 8,
    era: "A.D. 2047",
    title: "Truake Laboratory & The Meaning of Truake",
    subtitle: "Parts I & II",
    showPerceptionDiagram: true,
    entries: [
      {
        date: "January",
        paragraphs: [
          "Breakthroughs in gravitational physics draw researchers worldwide to the study of quantum gravity and Truakeum-126. Pace Room is formally renamed Truake Laboratory (ChuangKe / 创科).",
        ],
      },
      {
        date: "Philosophy of Perception",
        paragraphs: [
          "The word Truakeum derives from Truake—a name rooted in how human cognition meets the boundary between the observable and the unobservable. Stellar collapse forms black holes whose torn horizon isotopes mark the outer limit of physical inference.",
          "Perception depends on observability: light, emission, reflection, refraction, and diffraction. Everything outside the event horizon belongs to the observable surface; inside the horizon, physical laws cease to yield inference, marking the boundary of pure Ideality.",
          "Between direct sight and hearsay sit Fact and Lie—like the ancient question of whether Atlantis existed. When perception blurs under pressure, idealizing leads toward True, while passive, selective acceptance settles into Fake. Discovering Element 126 placed humanity on the razor’s edge between conviction and illusion. That is the meaning of Truake: the world is never only its observable surface, but also its unobservable lining—and only together do the two compose reality.",
        ],
      },
    ],
  },
  {
    page: 10,
    era: "A.D. 2048",
    title: "Return of Truakeum Ore",
    entries: [
      {
        date: "March",
        paragraphs: [
          "Truake Lab announces plans to return stabilized Truakeum samples from the Centaurus Black Hole to Earth for joint inertial-confinement fusion trials with NIF. Public anxiety flares over fears that synthesizing Truakeum could seed an unevaporating micro-black hole on Earth; Truake Lab clarifies that the localized gravitational gradient serves strictly to pace fusion burn and is fully offset by external containment forces.",
        ],
      },
      {
        date: "May",
        paragraphs: [
          "Truake Lab and NASA complete the Centaurus λ Nebula–to–Earth quantum relay satellite network, begin recovering Pace-2, and schedule the launch of Pace-3 to maintain frontier monitoring.",
        ],
      },
      {
        date: "December",
        paragraphs: [
          "The first Truakeum-bearing ore—harvested across a 3,200-kilometer belt surrounding the Centaurus horizon—returns to Earth. Following a mandatory 14-day biological quarantine, processing begins in late December. Because the extraterrestrial gangue resists conventional solvents and mechanical grinding, refinement relies primarily on ion-exchange extraction.",
        ],
      },
    ],
  },
  {
    page: 11,
    era: "A.D. 2049",
    title: "Breakthrough in Inertial Confinement Fusion",
    subtitle: "Parts I & II",
    illustration: {
      src: "/game/chronicle/ill-03-truake-lab.jpg",
      plate: "Plate III · Truake Laboratory, A.D. 2049",
      caption:
        "The spherical NIF–Truake target chamber holding a ³¹⁶Tk gravitational core in sustained thermo-pressure equilibrium.",
    },
    entries: [
      {
        date: "March",
        paragraphs: [
          "Collaborating with CERN at the Large Hadron Collider, Truake Lab uses neutron bombardment to synthesize ³¹⁰Tk—126 protons and 184 neutrons, a doubly magic nucleus whose half-life exceeds one million years under Hartree–Fock calculations. Stable outside extreme radiation fields, ³¹⁰Tk serves as the safe long-term storage isotope for Truakeum fuel.",
        ],
      },
      {
        date: "April — May",
        paragraphs: [
          "At the LHC, Truake Lab synthesizes ³¹⁶Tk (half-life 34 hours), which catalyzes nuclear reactions above 10⁸ °C and induces controlled gravitational coupling.",
          "Using NIF’s symmetrical laser array, physicists embed a ³¹⁶Tk “gravitational core” inside a fusion fuel capsule. As laser irradiation bursts the outer shell and ignites the fuel, the activated core balances outward thermal pressure against inward gravitational compression within a radiation-isolated chamber—calibrated across more than 100 million quantum-computer simulations before ignition.",
        ],
      },
      {
        date: "November",
        paragraphs: [
          "After six months of validation, Truake Lab confirms sustained controlled nuclear fusion with continuous pressure equilibrium surpassing 300 hours and still running, setting mid-2055 as the target for full Deuterium–Tritium power operation.",
        ],
      },
    ],
  },
  {
    page: 13,
    era: "A.D. 2055 — 2059",
    title: "First Fusion Power Grid & Truake Box I",
    entries: [
      {
        date: "June — October 2055",
        paragraphs: [
          "Under global attention, Truake Lab and NIF bring the first Gravitational Thermo-Pressure Balance Controlled Nuclear Fusion Slow-Output System (GPBCN) online, marking the turning point of the Second Great Energy Crisis. The partners establish Truake Industry to scale fusion power commercially.",
          "In October, France breaks ground on a flagship GPBCN power plant at the former ITER site in Cadarache, Provence-Alpes.",
        ],
      },
      {
        date: "March — August 2058",
        paragraphs: [
          "Truake Industry partners with the International Center for Dense Magnetised Plasmas (ICDMP) in Warsaw, Poland, to build medium-scale direct-supply fusion units for light industry and remote bases.",
          "By August, engineers demonstrate a precision gravitational-autoclave fuel column adapted to ICDMP’s plasma focus. Pre-current ionizes the gas column into a magnetically pinched filament where fusion ignites, while surrounding electrodes convert nuclear output directly into electric current. Quantum-computer calibration holds density, pressure, and Truaken (the standardized name for the gravitational quantum) output within 1% deviation.",
        ],
      },
      {
        date: "April — June 2059",
        paragraphs: [
          "France’s Cadarache GPBCN station enters service in April, lifting nuclear and fusion generation past 95% of national power output. Two months later, Truake Industry and ICDMP enter mass production of the first-generation direct-supply fusion generator: Truake Box I.",
        ],
      },
    ],
  },
  {
    page: 15,
    era: "A.D. 2060",
    title: "Truake Box III & The Truake Cube",
    illustration: {
      src: "/game/chronicle/ill-04-truake-cube.jpg",
      plate: "Plate IV · Truake Industry Conference, May A.D. 2060",
      caption:
        "The first industrial Truake Cube prototype on the workshop bench—dual cylindrical terminals, vertical charge window, and 0.7 V monomer stack.",
    },
    entries: [
      {
        date: "May",
        paragraphs: [
          "At the annual Truake Industry Conference, engineers announce that Truake Box III has entered research and development to resolve high-precision temperature and pressure tolerances—before unveiling the year’s defining breakthrough: the Truake Cube.",
          "Built on plasma-focused fusion, the Truake Cube isolates protons (H⁺) from the slow-burn pp-I branch into an internal hydrogen storage matrix. On initial activation, controlled micro-fusion charges the fuel reservoir; once loaded, hydrogen ions and electrons drive modular fuel-cell monomers producing 0.7 V per cell, stacked into custom output-voltage configurations for industrial deployment.",
          "At launch, the Truake Cube is restricted strictly to heavy industrial markets. No consumer technology firm holds a license for basic civilian distribution—and senior members of Truake Industry sign a binding covenant barring military use.",
        ],
      },
    ],
  },
];
