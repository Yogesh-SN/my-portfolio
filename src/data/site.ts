export const profile = {
  name: 'Yogesh Singh Negi',
  title: 'Yogesh Singh Negi — Biotechnology, Bioinformatics & Data Science',
  description:
    'Portfolio of Yogesh Singh Negi, undergraduate in Biotechnology (Minor in Bioinformatics) and Data Science, working across wet-lab research, genome-scale metabolic modelling, and computational biology.',
  subtitle: 'My portfolio website!',
  pill: ['B.Sc. (Hons.) Biotechnology', 'Bioinformatics & Data Science'],
  email: 'yogeshnegi987@gmail.com',
  phoneDisplay: '+91 98209 95365',
  linkedin: 'https://www.linkedin.com/in/yogesh-negi-b87126278',
  github: 'https://github.com/Yogesh-SN',
  cvPath: '/cv/Yogesh_Singh_Negi_CV.pdf',
  latestUpdate: {
    date: 'Dec 2026',
    text: 'Jatamansi interactomics — disease-keyword ontology harvest completed (711 concepts); GEO/Open Targets steps next.',
    href: '#projects',
    projectId: 'jatamansi-interactomics',
  },
};

export type ProjectStage = {
  label: string;
  detail: string;
  status: 'complete' | 'in-progress' | 'planned';
};

export type Project = {
  id: string;
  figure: string;
  category: string;
  branchLabel: string;
  title: string;
  hook: string;
  input: string;
  enzyme: string;
  output: string;
  tags: string[];
  status: string;
  mechanism: string[];
  metrics?: { value: string; label: string }[];
  stages?: ProjectStage[];
  image?: string;
  imageCaption?: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: 'jatamansi-interactomics',
    figure: 'Figure 3–1',
    category: 'Computational chemistry · Network pharmacology',
    branchLabel: 'admet_prioritization_transferase',
    title: 'Jatamansi Interactomics',
    hook: 'An in-silico pipeline that builds a phytochemical database for Nardostachys jatamansi, prioritises compounds by predicted ADMET properties, and targets epilepsy-relevant proteins for docking.',
    input: 'One medicinal plant, three compound sources (IMPPAT, COCONUT, PubMed/BIMP)',
    enzyme: 'phytochemical_curation + admet_prioritization',
    output: 'A ranked candidate pool ready for target prediction, networks, and docking',
    tags: ['Network pharmacology', 'ADMET-AI', 'RDKit', 'PubChem', 'Mondo', 'Python'],
    status: 'In progress — stages 1–4 complete, stage 5 under way',
    mechanism: [
      'Integrated IMPPAT 3.0, COCONUT, PubMed literature and BIMP into a single deduplicated compound table, resolving every entry through PubChem PUG REST (ambiguous lookups are left blank for manual review rather than guessed).',
      'Ran all 311 compounds through ADMET-AI 2.0.1 with RDKit descriptors: compounds predicted to be AMES/hERG/DILI/ClinTox/carcinogen risks at probability ≥ 0.5 are vetoed, and the remainder are ranked by a direction-corrected composite DrugBank-percentile score.',
      'Harvested an epilepsy/seizure disease-keyword ontology with Mondo as the spine (HP phenotypes, Disease Ontology synonyms, EFO/MeSH/ICD-10/UMLS crosswalks) to prepare disease–gene collection from GEO and Open Targets.',
    ],
    metrics: [
      { value: '311', label: 'final compounds with SMILES' },
      { value: '73', label: 'Tier A candidates after veto + ubiquitous filter' },
      { value: '711', label: 'disease concepts / 2,654 keyword rows' },
    ],
    stages: [
      { label: 'Phytochemical database build', detail: 'IMPPAT + COCONUT + PubMed, PubChem resolution', status: 'complete' },
      { label: 'Deduplication & SMILES assignment', detail: 'InChIKey → name → connectivity-block dedup; 300 compounds', status: 'complete' },
      { label: 'BIMP additions', detail: '293 BIMP records retrieved, 11 new appended', status: 'complete' },
      { label: 'ADMET prediction & tiering', detail: 'ADMET-AI 2.0.1, hard veto + composite score, Tier A/B/C', status: 'complete' },
      { label: 'Disease-gene identification', detail: 'Mondo ontology harvest done; GEO + Open Targets next', status: 'in-progress' },
      { label: 'Target prediction', detail: 'For the 73 prioritised Tier A compounds', status: 'planned' },
      { label: 'PPI network & enrichment', detail: 'STRING network, hub-gene prioritisation, Cytoscape', status: 'planned' },
      { label: 'Molecular docking', detail: 'Prioritised bioactives × prioritised targets — the end goal', status: 'planned' },
    ],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/Yogesh-SN/jatamansi-interactomics' },
    ],
  },
  {
    id: 'egvit1',
    figure: 'Figure 3–2',
    category: 'Structural bioinformatics',
    branchLabel: 'structural_modeling_kinase',
    title: 'EgVIT1 Structural Analysis & Mutagenesis',
    hook: 'Structural analysis of the Eucalyptus grandis vacuolar iron transporter EgVIT1, with six targeted mutations modelled to probe metal-ion binding.',
    input: 'EgVIT1 structure (Eucalyptus grandis VIT1, PDB 6IU3)',
    enzyme: 'structural_modeling_kinase',
    output: 'Six targeted mutations assessed for metal-binding geometry — proposed relevance to blue-rose pigmentation',
    tags: ['EgVIT1', '6IU3', 'Structural analysis', 'Mutagenesis', 'Metal binding'],
    status: 'Completed project',
    mechanism: [
      'Analysed the EgVIT1 structure to map the metal-ion binding pocket of this vacuolar iron transporter.',
      'Modelled six targeted mutations and evaluated their effect on ion coordination and binding geometry.',
      'Framed the findings toward a potential application in blue rose pigmentation, where vacuolar iron transport influences petal colour.',
    ],
    image: '/images/vit1-6iu3.webp',
    imageCaption:
      'EgVIT1 (PDB 6IU3) rendered in PyMOL from RCSB coordinates; zinc ions shown as violet spheres. Original render for this portfolio.',
    links: [{ label: 'PDB 6IU3', href: 'https://www.rcsb.org/structure/6IU3' }],
  },
  {
    id: 'pseudoalteromonas-genome',
    figure: 'Figure 3–3',
    category: 'Genome annotation',
    branchLabel: 'genome_annotation_polymerase',
    title: 'Pseudoalteromonas haloplanktis Genome Annotation',
    hook: 'Genome annotation and pathway analysis of the cold-adapted marine bacterium Pseudoalteromonas haloplanktis — including its vitamin B12 production potential.',
    input: 'Assembled P. haloplanktis genome sequence',
    enzyme: 'genome_annotation_polymerase',
    output: 'Annotated metabolic pathways: B12 biosynthesis, metabolic-engineering targets, cold-active enzymes',
    tags: ['Genome annotation', 'metabolic pathways', 'Vitamin B12', 'Cold-active enzymes'],
    status: 'Completed project',
    mechanism: [
      'Annotated genes and characterised metabolic pathways encoded by the P. haloplanktis genome.',
      'Assessed vitamin B12 production within its metabolic network and biotechnological potential overall.',
      'Flagged metabolic-engineering opportunities and cold-active enzymes of interest for low-temperature biocatalysis.',
    ],
    links: [],
  },
  {
    id: 'cyanobacteria-gsmm',
    figure: 'Figure 3–4',
    category: 'Metabolic engineering · Systems biology',
    branchLabel: 'metabolic_flux_transferase',
    title: 'Cyanobacteria Protein Engineering & Genome-Scale Modelling',
    hook: 'Current project combining protein engineering with genome-scale metabolic modelling (GSMM) of cyanobacteria.',
    input: 'Cyanobacterial metabolism and candidate engineering targets',
    enzyme: 'metabolic_flux_transferase',
    output: 'Constraint-based model for predicting fluxes and prioritising interventions',
    tags: ['GSMM', 'COBRApy', 'FBA', 'Metabolic engineering', 'Protein engineering'],
    status: 'Ongoing',
    mechanism: [
      'Building a genome-scale metabolic model of a cyanobacterial chassis and analysing fluxes with constraint-based methods (COBRApy).',
      'Pairing model predictions with protein-engineering targets to identify growth-limiting bottlenecks and promising interventions.',
      'Builds on certificate coursework including an NPTEL Metabolic Engineering topper certificate (IIT Kharagpur) and Systems Biology (Icahn School of Medicine at Mount Sinai).',
    ],
    links: [],
  },
  {
    id: 'alternative-proteins-review',
    figure: 'Figure 3–5',
    category: 'Scientific writing',
    branchLabel: 'literature_synthesis_ligase',
    title: 'Review Article — Plant & Alternative Proteins',
    hook: 'A review article in preparation on plant and alternative proteins: sources, production challenges, and sustainability context.',
    input: 'Primary literature on plant and alternative proteins',
    enzyme: 'literature_synthesis_ligase',
    output: 'Review article (in preparation)',
    tags: ['Review article', 'Alternative proteins', 'Scientific writing'],
    status: 'In preparation',
    mechanism: [
      'Surveying the current literature on plant and alternative protein sources and production routes.',
      'Synthesising nutritional, technological and sustainability angles into a structured review.',
    ],
    links: [],
  },
];

export type Reaction = {
  date: string;
  period: string;
  kind: 'Research' | 'Project' | 'Awards & Leadership';
  title: string;
  org: string;
  enzyme: string;
  outcome: string;
  skills: string[];
  projectId?: string;
};

export const reactions: Reaction[] = [
  {
    date: 'Ongoing',
    period: '2026 — Present',
    kind: 'Project',
    title: 'Jatamansi Interactomics',
    org: 'Independent research project · GitHub: Yogesh-SN/jatamansi-interactomics',
    enzyme: 'admet_prioritization_transferase',
    outcome:
      'Network-pharmacology pipeline for Nardostachys jatamansi bioactives in epilepsy: 311-compound database built, ADMET tiering complete (73 Tier A candidates), disease-ontology harvest done; target prediction, networks and docking planned.',
    skills: ['Python', 'RDKit', 'ADMET-AI', 'PubChem PUG REST', 'Mondo/HP ontologies'],
    projectId: 'jatamansi-interactomics',
  },
  {
    date: 'Apr — May 2026',
    period: '2026',
    kind: 'Research',
    title: 'Nanobiotechnology Research Intern',
    org: 'Nanobios Lab, IIT Bombay',
    enzyme: 'nanoparticle_assembly_synthase',
    outcome:
      'Observed photothermal-therapy nanoparticle systems (liposomes, gold coating, peptide conjugation); built nanoemulsion-based nanogels with controlled gelation for psoriasis treatment; performed purification and characterisation (DLS, lyophilisation, rheology).',
    skills: ['Nanoparticles', 'DLS', 'Lyophilisation', 'Rheology', 'Nanogels'],
  },
  {
    date: '2026 — 2027',
    period: '2026–27',
    kind: 'Awards & Leadership',
    title: '1st Prize — Biozone Student Seminar, SSBAS',
    org: 'Somaiya School of Basic & Applied Sciences',
    enzyme: 'flavonoid_hydroxylase_engineering',
    outcome:
      'Presented a research-driven analysis of GMO blue roses (“Applause” by Suntory): flavonoid hydroxylase metabolic engineering, biosafety, phenotypic limitations, future engineering strategies and commercial feasibility.',
    skills: ['Metabolic engineering', 'Science communication', 'Biosafety assessment'],
  },
  {
    date: 'Ongoing',
    period: '2025 — Present',
    kind: 'Project',
    title: 'Review Article on Plant & Alternative Proteins',
    org: 'Scientific writing project',
    enzyme: 'literature_synthesis_ligase',
    outcome:
      'Writing a review article surveying plant and alternative protein sources, production challenges and sustainability context.',
    skills: ['Literature synthesis', 'Scientific writing'],
    projectId: 'alternative-proteins-review',
  },
  {
    date: 'Ongoing',
    period: '2025 — Present',
    kind: 'Project',
    title: 'Protein Engineering & Genome-Scale Metabolic Modelling (Cyanobacteria)',
    org: 'Research project',
    enzyme: 'metabolic_flux_transferase',
    outcome:
      'Constraint-based modelling of cyanobacterial metabolism combined with protein-engineering targets.',
    skills: ['GSMM', 'COBRApy', 'Systems biology'],
    projectId: 'cyanobacteria-gsmm',
  },
  {
    date: 'Sep 2025 — Present',
    period: '2025 — Present',
    kind: 'Awards & Leadership',
    title: 'Joint Head Treasurer, Dean Student Welfare Committee',
    org: 'Somaiya Vidyavihar University',
    enzyme: 'budget_coordination_ligase',
    outcome:
      'Supporting financial operations and reporting for student-led initiatives, including budgeting for the 2025 Somaiya Youth Festival; assisting in organising university-level events.',
    skills: ['Financial reporting', 'Event operations', 'Leadership'],
  },
  {
    date: '2025 — 2026',
    period: '2025–26',
    kind: 'Awards & Leadership',
    title: '1st Prize — Biozone Student Seminar, SSBAS',
    org: 'Somaiya School of Basic & Applied Sciences',
    enzyme: 'methane_mitigation_pathway',
    outcome:
      'Presented a research-based analysis of 3-nitrooxypropanol as a methane-mitigating feed additive: biochemical mechanism, market potential and the BioE3 sustainability framework.',
    skills: ['Biochemistry', 'Market analysis', 'Science communication'],
  },
  {
    date: 'Jun 2025',
    period: '2025',
    kind: 'Research',
    title: 'Training — Cancer Cytogenetics Department',
    org: 'ACTREC, Tata Memorial Centre (2 weeks)',
    enzyme: 'karyotyping_polymerase',
    outcome:
      'Observed laboratory techniques including G-banding, karyotyping and FISH in diagnostic workflows; hands-on experience with virtual karyotyping (Ikaros).',
    skills: ['G-banding', 'Karyotyping', 'FISH', 'Ikaros'],
  },
  {
    date: 'May — Jun 2025',
    period: '2025',
    kind: 'Research',
    title: 'Laboratory Intern',
    org: 'Kore Additive Manufacturing & Medical Reconstruction (1 month)',
    enzyme: 'microbiology_technique_kinase',
    outcome:
      'Performed core microbiology techniques: culture handling, identification of E. coli and S. aureus, biochemical tests and disc-diffusion assays; assisted in anatomical and biomaterial studies.',
    skills: ['Microbial culture', 'Biochemical tests', 'Disc diffusion'],
  },
  {
    date: 'Project',
    period: '2024 — 2026',
    kind: 'Project',
    title: 'EgVIT1 Structural Analysis & Targeted Mutagenesis',
    org: 'Bioinformatics project (PDB 6IU3)',
    enzyme: 'structural_modeling_kinase',
    outcome:
      'Analysed the Eucalyptus grandis vacuolar iron transporter EgVIT1 and modelled six targeted mutations investigating metal-ion binding, with potential application in blue rose pigmentation.',
    skills: ['Structural analysis', 'In-silico mutagenesis', 'PyMOL'],
    projectId: 'egvit1',
  },
  {
    date: 'Project',
    period: '2024 — 2026',
    kind: 'Project',
    title: 'Pseudoalteromonas haloplanktis Genome Annotation',
    org: 'Bioinformatics project',
    enzyme: 'genome_annotation_polymerase',
    outcome:
      'Annotated and analysed the genome to characterise metabolic pathways and biotechnological potential, including vitamin B12 production, metabolic engineering and cold-active enzymes.',
    skills: ['Genome annotation', 'KEGG', 'Pathway analysis'],
    projectId: 'pseudoalteromonas-genome',
  },
];

export const benchNotes = [
  {
    date: 'Dec 2026',
    label: 'latest_addition',
    title: 'Jatamansi stage 5: disease ontology harvest complete',
    text: '2,654 epilepsy/seizure keyword rows across 711 concepts, harvested with Mondo as the spine. GEO/Open Targets disease–gene analysis, target prediction, networks and docking are next — and are labelled planned until results exist.',
    projectId: 'jatamansi-interactomics',
  },
  {
    date: 'Coursework',
    label: 'metabolic_engineering_topper',
    title: 'NPTEL Metabolic Engineering (IIT Kharagpur) — topper',
    text: 'Together with Systems Biology (Icahn School of Medicine), Gut Microbiome Analysis (UC San Diego / UColorado Boulder) and Algae Biotechnology (UC San Diego), these certificates underpin the modelling work.',
    projectId: 'cyanobacteria-gsmm',
  },
  {
    date: 'In preparation',
    label: 'now_writing',
    title: 'Review article on plant & alternative proteins',
    text: 'A synthesis of sources, production routes and sustainability questions in alternative proteins — the writing counterpart to the computational work.',
    projectId: 'alternative-proteins-review',
  },
];

export const education = [
  {
    title: 'B.Sc. (Hons.) Biotechnology',
    org: 'Somaiya School of Basic & Applied Sciences',
    detail: '2024 — Present · Sem VI · CGPA 9.99 · 1st Rank (FY, SY) · Minor: Bioinformatics',
  },
  {
    title: 'B.S. Data Science & Applications (Online)',
    org: 'Indian Institute of Technology Madras',
    detail: 'Double diploma program · CGPA 9.58 · Python, DSA, ML, statistics, linear algebra, ODEs',
  },
  {
    title: 'IB Diploma (41/45)',
    org: 'D Y Patil International School',
    detail: '2022 — 2024 · Normalized 93.8% · Comparative acid phosphatase study',
  },
];

export const skills = {
  Bioinformatics: ['Sequence analysis', 'Genome annotation', 'RNA-seq', 'Metagenomics', 'Molecular docking', 'Metabolic modelling', 'Network analysis'],
  Programming: ['Python (NumPy, SciPy, matplotlib, seaborn)', 'R', 'Linux/Bash', 'Git/GitHub'],
  Tools: ['COBRApy', 'Biopython', 'BLAST', 'PyMOL', 'PyRx', 'Open Babel', 'MEGA', 'eggNOG', 'KEGG', 'antiSMASH', 'SignalP', 'Galaxy', 'Docker', 'Rosetta'],
  Laboratory: ['PCR', 'Gel electrophoresis', 'Spectrophotometry', 'Protein quantification', 'Enzyme assays', 'Microbial culture handling'],
};
