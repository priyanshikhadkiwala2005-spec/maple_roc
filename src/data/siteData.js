export const navLinks = [
  { label: 'Home', href: '#', active: true},
  { label: 'About Us', href: '#about'},
  { label: 'Services', href: '#disciplines'},
  { label: 'Projects', href: '#portfolio'},
  { label: 'Brand Partners', href: '#partners'},
  { label: 'Clients & Associates', href: '#clients'},
  { label: 'Insights', href: '#about'},
  { label: 'Contact Us', href: '#contact'},
];

export const heroStats = [
  {
    number: '25+',
    title: 'Years Experience',
    subtitle: 'Proven track record of landmark commercial and institutional buildouts.',
  },
  {
    number: '3',
    title: 'Associate Brands',
    subtitle: 'Haworth, Geeken & Spacewood Office Solutions for every requirement.',
  },
  {
    number: '1',
    title: 'Accountable Partner',
    subtitle: 'Single-point accountability from first site survey to final handover.',
  },
  {
    number: '4',
    title: 'Core Disciplines',
    subtitle: 'Integrated furniture, interiors, architecture & turnkey solutions.',
  },
];

export const valueProps = [
  {
    id: 1,
    title: 'Single-Window Execution',
    description: 'One partner for everything — from the first site survey to the final handover.',
  },
  {
    id: 2,
    title: 'Time-Bound Delivery',
    description: 'Projects on schedule, with clear milestones and transparent communication.',
  },
  {
    id: 3,
    title: 'Cost-Efficient Solutions',
    description: 'Transparent budgeting backed by detailed cost estimation, planning and scheduling.',
  },
  {
    id: 4,
    title: 'Quality Assurance',
    description: 'Rigorous standards and quality control at each stage of every project.',
  },
];

export const disciplines = [
  {
    id: '01',
    title: 'Integrated Furniture',
    description: 'Office, home, hospital, laboratory and institutional furniture from leading brand partners — ready made or customized to your choice and budget.',
    linkText: 'Explore Furniture',
    tag: 'FURNITURE',
  },
  {
    id: '02',
    title: 'Interiors',
    description: 'Office spaces, retail environments and hospitality venues designed to enhance productivity, brand identity and customer experience.',
    linkText: 'Explore Interiors',
    tag: 'INTERIORS',
  },
  {
    id: '03',
    title: 'Architecture',
    description: 'Residential, commercial and institutional architecture, delivered with our associate firm Amaltas Design Works.',
    linkText: 'Explore Architecture',
    tag: 'ARCHITECTURE',
  },
  {
    id: '04',
    title: 'Turnkey Solutions',
    description: 'End-to-end project execution — civil, electrical, fire safety, false ceiling, custom furniture and AV integration under one roof.',
    linkText: 'Explore Turnkey',
    tag: 'TURNKEY',
  },
];

export const accountabilityFeatures = [
  {
    icon: 'Briefcase',
    title: '25+ Years of Industry Experience',
    description: 'Founded in 2000 as Shaleen Decor in Surat, serving Government, SME, Corporate, Industrial and Institutional customers across India.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Single-Point Accountability',
    description: 'An in-house design and coordination team responsible for every aspect of your project.',
  },
  {
    icon: 'Palette',
    title: 'Tailored to Your Vision',
    description: 'Fully integrated spaces tailored to your vision, your brand, and your future.',
  },
  {
    icon: 'Clock',
    title: 'Time-Bound Delivery',
    description: 'Clear milestones and structured planning & scheduling to keep every project on time.',
  },
  {
    icon: 'DollarSign',
    title: 'Transparent Budgeting',
    description: 'Cost estimation that quantifies budgets and resources, with transparent communication throughout.',
  },
  {
    icon: 'Award',
    title: 'Brands with Certified Brand Partners',
    description: 'Our associate brands carry global certifications such as ISO 9001, ISO 14001, BIFMA, GREENGUARD and GREENPRO.',
  },
];

export const portfolioCategories = [
  'All Projects',
  'Workplaces',
  'Institutional',
  'Healthcare',
];

export const portfolioItems = [
  // Workplaces
  {
    id: 1,
    title: 'Executive Boardroom & Leadership Suite',
    category: 'Workplaces',
    tags: ['COMMERCIAL', 'CORPORATE'],
    specs: '4,500 sq.ft. corporate office suite with integrated conference AV & acoustics',
    image: '/images/image-1-meeting-room.jpg',
    featured: true,
  },
  {
    id: 2,
    title: 'Lounge & Collaboration Zone',
    category: 'Workplaces',
    tags: ['COLLABORATION', 'AGILE'],
    specs: 'Agile breakout alcoves & flexible collaborative community spaces',
    image: '/images/lounge-collaboration-zone.jpg',
    tall: true,
  },
  {
    id: 3,
    title: 'Open-Plan Workstations',
    category: 'Workplaces',
    tags: ['WORKSPACES', 'MODULAR'],
    specs: 'High-density ergonomic desk clusters with cable management',
    image: '/images/image-26-workstations-yellow-pedestal.jpg',
  },
  {
    id: 4,
    title: 'Executive Leadership Cabin',
    category: 'Workplaces',
    tags: ['EXECUTIVE', 'CABIN'],
    specs: 'Private executive cabin with solid timber veneer joinery & acoustic glazing',
    image: '/images/image-10-office-cabin.jpg',
  },
  {
    id: 5,
    title: 'Corporate Reception & Waiting Lounge',
    category: 'Workplaces',
    tags: ['RECEPTION', 'FITOUT'],
    specs: 'Custom architectural monolith front desk & ambient illuminated lobby',
    image: '/images/image-27-office-reception-fitout.jpg',
  },
  {
    id: 6,
    title: 'Modular Focus Workstations',
    category: 'Workplaces',
    tags: ['MODULAR', 'ERGONOMICS'],
    specs: 'Acoustic screen divided workstations with concealed cable management',
    image: '/images/image-30-blue-modular-workstations.jpg',
  },

  // Institutional
  {
    id: 7,
    title: 'Architectural Auditoria & Council Hall',
    category: 'Institutional',
    tags: ['INSTITUTIONAL', 'ACOUSTICS'],
    specs: '500-seat tiered acoustic auditorium with balcony seating & stage lighting',
    image: '/images/image-33-cinema-auditorium-red-seats.jpg',
  },
  {
    id: 8,
    title: 'Council Auditorium & Balcony Fitout',
    category: 'Institutional',
    tags: ['AUDITORIUM', 'CAMPUS'],
    specs: 'Tiered stepped seating, acoustic timber baffles, and complete AV integration',
    image: '/images/image-31-large-auditorium-balcony.jpg',
  },
  {
    id: 9,
    title: 'Integrated Enterprise & Tech Campus',
    category: 'Institutional',
    tags: ['MASTERPLAN', 'EDUCATION'],
    specs: '85,000 sq.ft. multi-facility campus planning & turnkey contracting',
    image: '/images/image-34-brick-arch-building-night.jpg',
  },
  {
    id: 10,
    title: 'Campus Central Courtyard & Ramp Walkway',
    category: 'Institutional',
    tags: ['CAMPUS', 'ARCHITECTURE'],
    specs: 'Barrier-free accessible pedestrian ramps, brick colonnade & landscape integration',
    image: '/images/image-28-commercial-fitout-red-walls.jpg',
  },
  {
    id: 11,
    title: 'Biophilic Breakout & Dining Hall',
    category: 'Institutional',
    tags: ['DINING', 'SOCIAL'],
    specs: 'Solid ash timber dining tables, acoustic ceiling clouds & modular joinery',
    image: '/images/image-35-cafeteria-dining-hall.jpg',
  },
  {
    id: 12,
    title: 'Heritage Architectural Arcade & Colonnade',
    category: 'Institutional',
    tags: ['HERITAGE', 'COLONNADE'],
    specs: 'Restored brickwork arches, vaulted walkways & high-durability finishes',
    image: '/images/image-29-manager-cabins-render.jpg',
  },

  // Healthcare
  {
    id: 13,
    title: 'Multispecialty Hospital Reception',
    category: 'Healthcare',
    tags: ['HOSPITAL', 'HEALTHCARE'],
    specs: 'Double-height hospital reception lobby with anti-microbial surfaces & triage desks',
    image: '/images/image-17-hospital-reception-vitrag.jpg',
  },
  {
    id: 14,
    title: 'Clinical Lobby & Patient Waiting Lounge',
    category: 'Healthcare',
    tags: ['CLINIC', 'WELLNESS'],
    specs: 'Warm architectural wood finishes & signature monolith reception counter',
    image: '/images/image-18-clinic-lobby-reception.jpg',
  },
  {
    id: 15,
    title: 'Specialized Clinical Facility Fitout',
    category: 'Healthcare',
    tags: ['CLINICAL', 'MEDICAL'],
    specs: 'Clean-room compliant consultation cabins, hygienic vinyl flooring & nurse desks',
    image: '/images/image-15-healthcare-clinic.jpg',
  },
  {
    id: 16,
    title: 'Hospital ICU & Critical Care Ward',
    category: 'Healthcare',
    tags: ['ICU WARD', 'HEALTHCARE'],
    specs: 'HEPA filtration integration, medical gas headwalls & sterile partitions',
    image: '/images/image-16-hospital-icu-ward.jpg',
  },
  {
    id: 17,
    title: 'Doctor Consultation & Diagnostic Cabin',
    category: 'Healthcare',
    tags: ['CONSULTATION', 'ERGONOMICS'],
    specs: 'Ergonomic examination desk, acoustic privacy doors & patient counseling zone',
    image: '/images/image-19-doctor-consulting-cabin.jpg',
  },
];

export const brandPartners = [
  {
    name: 'HAWORTH',
    subtitle: 'Workplace furniture',
    category: 'Workplace furniture',
    description: 'A world leader in developing and manufacturing working worlds — from office floorplate essentials and social spaces to hospitality and healthcare environments.',
    website: 'https://www.haworth.com',
    image: '/images/comapny/Haworth1.png',
  },
  {
    name: 'SOS',
    subtitle: 'Spacewood Office Solutions',
    category: 'Spacewood Office Solutions',
    description: 'A one-stop solutions provider for office, education and government sectors — furniture, seating, collaborative and storage solutions, plus technology, wellness and acoustic products.',
    website: 'https://www.sosoffice.in/',
    image: '/images/comapny/sos1.png',
  },
  {
    name: 'Geeken',
    subtitle: 'Seating Collection',
    category: 'Seating Collection',
    description: 'Trusted for 35+ years — modular office & home furniture, seating for stadiums, auditoriums and schools, and hospital & lab furniture.',
    website: 'https://geeken.in/',
    image: '/images/comapny/geeken2.png',
  },
];

export const clientSectors = [
  {
    title: 'Government & Public',
    clients: [
      'NHAI, IRB, NPCIL, GIPCL, NHSRCL (Bullet Train)',
      'Income Tax Office & Appellate Tribunal, Kribhco',
      'Directorate of Enforcement & Revenue Intelligence',
      'Airport Authority of India, Air India Ltd., Powergrid Corp.',
      'Indian Coast Guard, Central Board of Excise & Customs',
      'Prasar Bharati, Dist. Rural Dev. Agency, Provident Fund Office',
      'BPCL, ONGC, GAIL India Ltd., NTPC, IOCL',
    ],
  },
  {
    title: 'Corporate & Industrial',
    clients: [
      'Reliance Industries Ltd., Cairn India Ltd., Adani Enterprises',
      'Larsen & Toubro Ltd., ThyssenKrupp Ind. Ltd., G.D.Walder India Ltd.',
      'TCL, Nissan Bharat Rasyan, Petronet LNG',
      'Adani Enterprises Ltd., HILTMfg. India Pvt. Ltd.',
      'Ultratech Cement, Vikram Solar Ltd., ABG Shipyard Ltd.',
      'Abbott Healthcare Pvt. Ltd., Piramal Glass Ltd.',
      'Make My Trip, Avenue Supermarts Ltd., Atul Ltd.',
    ],
  },
  {
    title: 'Banking & Financial',
    clients: [
      'SBI',
      'HDFC Bank',
      'Bank of Baroda',
      'Canara Bank',
      'Union Bank',
      'Federal Bank',
      'South Indian Bank',
      'Vijaya Bank',
      'Mannapuram Finance',
      'Muthoot Fincorp Ltd.',
    ],
  },
  {
    title: 'Education, Healthcare & Others',
    clients: [
      'SVNIT College, S.D. Jain International School',
      'INV School, D.P. World, Gyansadan Education Trust',
      'Ratnadeep Hospital, Tristar Hospital',
      'Tata Memorial Centre, Institute of C.A., Colortex Industries',
      'Vikram Solar Ltd., Laxmipati Sarees',
      'Veer Narmad South Gujarat University, Gujarat Hira Bourse',
    ],
  },
];

export const showroomGallery = [
  {
    id: 'overview',
    tag: 'Bharuch Experience Center',
    title: 'Full Showroom & Systems Gallery',
    description:
      'Walk through live-scale office setups featuring our ergonomic seating lineup, collaborative meeting pods, modular workstations, and executive suites under architectural lighting.',
    highlights: ['Live Ergonomic Chair Trials', 'Full-Scale Workstation Mockups', 'Bharuch GIDC Studio'],
    image: '/images/showroom-overview.jpg',
    alt: 'MapleRoc Bharuch showroom panoramic overview featuring seating lineup and workstations',
  },
  {
    id: 'seating',
    tag: 'Ergonomic Seating',
    title: 'Performance Task & Executive Chair Lineup',
    description:
      'Compare certified mesh task chairs, high-back headrest seating, and executive leather chairs side by side—including Haworth Aloha Pro and multi-posture ergonomic models.',
    highlights: ['Haworth Aloha Pro & Mesh Series', '4D Armrest & Lumbar Testing', 'Task & Executive Models'],
    image: '/images/showroom-ergonomic-seating.jpg',
    alt: 'Row of ergonomic office chairs including Haworth Aloha Pro on display in MapleRoc showroom',
  },
  {
    id: 'collaboration',
    tag: 'Collaboration Zone',
    title: 'Huddle Tables & Agile Meeting Setups',
    description:
      'Explore compact round conference tables with integrated power-box grommets, maroon ergonomic task seating, and acoustic privacy dividers for team huddles.',
    highlights: ['Integrated Cable Grommets', 'Acoustic Privacy Dividers', 'Compact Huddle Seating'],
    image: '/images/showroom-collaboration-zone.jpg',
    alt: 'Round collaboration table with red task chairs and modular desking in MapleRoc showroom',
  },
  {
    id: 'executive',
    tag: 'Executive Suite',
    title: 'Leadership Desking & Storage Credenzas',
    description:
      'Inspect precision-crafted executive L-desks, angled steel-leg manager workstations, sliding-door low credenza cabinets, and ergonomic footrest accessories.',
    highlights: ['Timber & White Laminate Finishes', 'Sliding Credenza Storage', 'Manager & MD Desk Systems'],
    image: '/images/showroom-executive-desk.jpg',
    alt: 'Executive and manager desk setups with storage credenza in MapleRoc showroom',
  },
  {
    id: 'workstations',
    tag: 'Modular Systems',
    title: 'Partition Cubicles & Finish Combinations',
    description:
      'Evaluate fabric-clad modular workstation partitions, high-pressure laminate worktops, and powder-coated steel frames tailored for high-density corporate floorplates.',
    highlights: ['Fabric Acoustic Partitions', 'Custom RAL Frame Finishes', 'Turnkey Layout Prototyping'],
    image: '/images/showroom-workstation-cubicle.jpg',
    alt: 'Grey fabric-panel workstation cubicle and collaboration area at MapleRoc showroom entrance',
  },
];
