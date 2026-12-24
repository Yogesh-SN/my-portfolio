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
      'Characterised EgVIT1 at sequence and structure level (ExPASy ProtParam, Kyte–Doolittle hydropathy, Jpred4 vs DSSP secondary structure, MOTIFS/SMART/InterProScan domains, SignalP): a predominantly α-helical, five-transmembrane protein with a conserved VIT1/CCC1 domain and no signal peptide (SignalP “OTHER”, probability 1.0). Jpred4 and the experimental structure agreed on 90.97% of compared α-helical assignments.',
      'Designed six mutations in PyMOL: metal-binding targets E102Q, M149A and the E102Q/M149A double, and translocation targets D43N, M80A and D43N/M80A. All mutant models passed MolProbity validation with zero steric clashes; MutPred2 flagged potentially functionally relevant effects, particularly altered metal binding.',
      'MIB2 docking of wild type and M149A predicted higher binding scores for Zn²⁺ than Fe²⁺ in both structures, and M149A raised the predicted scores for both ions. M149A kept a low local RMSD (0.250 Å) and global RMSD (0.164 Å) versus wild type — a local change to the metal-binding environment without substantially disrupting the overall fold. These are computational predictions, not measurements of transport.',
      'Framed toward blue floral pigmentation, where vacuolar iron availability modulates metal–anthocyanin complex formation — and toward iron biofortification, with experimental validation (transport assays, plant transformation) still future work.',
    ],
    metrics: [
      { value: '6', label: 'targeted mutations modelled (PyMOL)' },
      { value: '90.97%', label: 'Jpred4–DSSP helix agreement' },
      { value: '0.250 Å', label: 'M149A local RMSD vs wild type' },
    ],
    image: '/images/vit1-6iu3.webp',
    imageCaption:
      'EgVIT1 (PDB 6IU3) rendered in PyMOL from RCSB coordinates; zinc ions shown as violet spheres. Original render for this portfolio.',
    links: [
      { label: 'Full project write-up (Google Doc)', href: 'https://docs.google.com/document/d/1Kg_Kc-EhcGfJ-5MwncnXpJWZ5WV8if4SvpedZakd8xY/edit?usp=sharing' },
      { label: 'PDB 6IU3', href: 'https://www.rcsb.org/structure/6IU3' },
    ],
  },
  {
    id: 'pseudoalteromonas-genome',
    figure: 'Figure 3–3',
    category: 'Genome annotation',
    branchLabel: 'genome_annotation_polymerase',
    title: 'Pseudoalteromonas haloplanktis Genome Annotation',
    hook: 'Genome annotation and pathway analysis of the cold-adapted marine bacterium Pseudoalteromonas haloplanktis — including its vitamin B12 production potential.',
    input: 'Assembled P. haloplanktis genome (NZ_CAMAPB010000001.1, Illumina NextSeq 500)',
    enzyme: 'genome_annotation_polymerase',
    output: 'Annotated metabolic pathways: B12 biosynthesis, metabolic-engineering targets, cold-active enzymes',
    tags: ['Genome annotation', 'metabolic pathways', 'Vitamin B12', 'Cold-active enzymes'],
    status: 'Completed project',
    mechanism: [
      'Structural annotation with Prokka, RAST and NCBI PGAP, then functional annotation with KEGG (BlastKOALA), eggNOG-mapper (COG/GO), antiSMASH, CAZy and SignalP, driven from Python/Colab notebooks. The assembly is 40% GC, 86.2% complete, 4.2% contaminated, with 93 RNAs and a circular map rendered in Proksee.',
      'Mapped complete B-vitamin biosynthesis routes — riboflavin (B2), nicotinamide (B3), pantothenate/CoA (B5), pyridoxine (B6), biotin (B7), tetrahydrofolate (B9) and cobalamin (B12) — alongside abundant amino-acid, carbohydrate and cofactor metabolism, supporting a self-sufficient, protein-producing psychrophile.',
      'Cross-checked literature claims against the annotation: eggNOG recovered TonB-dependent transporters for iron siderophores, B12 and carbohydrates, supporting the uptake claims; CAZy showed no polysaccharide lyase activity; antiSMASH gave only weak terpene-precursor hits. A multiple-sequence check of the psychrophile-vs-thermophile α-amylase claim was inconclusive.',
      'Conclusion: robust metabolic versatility with clear biotechnological potential (B12 production, transporters, cold-active enzymes), but sequence-based predictions need structural and functional validation before any enzyme or engineering claim holds.',
    ],
    metrics: [
      { value: '86.2%', label: 'assembly completeness (40% GC)' },
      { value: '93', label: 'annotated RNAs' },
      { value: '7', label: 'B-vitamin pathways mapped (B2–B12)' },
    ],
    links: [
      { label: 'Presentation (Canva)', href: 'https://canva.link/mm7h4wde6vvxzyp' },
      { label: 'Colab: functional genome annotation', href: 'https://colab.research.google.com/drive/1IkgW48w7Hi_04siQqkO0oNSNdJKeFWOT?usp=sharing' },
      { label: 'Colab: SignalP analysis', href: 'https://colab.research.google.com/drive/1d5ZTun4Wr9xi5w0dq5l4_J8bOoY0eQ0T?usp=sharing' },
    ],
  },
  {
    id: 'cyanobacteria-gsmm',
    figure: 'Figure 3–4',
    category: 'Metabolic engineering · Systems biology',
    branchLabel: 'metabolic_flux_transferase',
    title: 'Genome-Scale Metabolic Modelling (Cyanobacteria)',
    hook: 'Current project: genome-scale metabolic modelling (GSMM) of cyanobacteria — a constraint-based model for predicting fluxes and prioritising interventions.',
    input: 'Cyanobacterial metabolic network (genome-scale reconstruction)',
    enzyme: 'metabolic_flux_transferase',
    output: 'Constraint-based model for predicting fluxes and prioritising interventions',
    tags: ['GSMM', 'COBRApy', 'FBA', 'Metabolic engineering', 'Systems biology'],
    status: 'Ongoing',
    mechanism: [
      'Building a genome-scale metabolic model of a cyanobacterial chassis and analysing fluxes with constraint-based methods (COBRApy).',
      'Using model predictions to identify growth-limiting bottlenecks and promising metabolic interventions in the cyanobacterial network.',
      'Builds on certificate coursework including an NPTEL Metabolic Engineering topper certificate (IIT Kharagpur) and Systems Biology (Icahn School of Medicine at Mount Sinai).',
    ],
    links: [],
  },
  {
    id: 'protein-engineering-problem',
    figure: 'Figure 3–5',
    category: 'Protein engineering',
    branchLabel: 'protein_engineering_transferase',
    title: 'Protein Engineering Problem',
    hook: 'A future project: a defined protein-engineering problem to tackle next, separate from the cyanobacteria modelling work.',
    input: 'Protein engineering problem (to be defined)',
    enzyme: 'protein_engineering_transferase',
    output: 'Planned: engineered variants, assessed in silico first',
    tags: ['Protein engineering', 'Planned', 'Future project'],
    status: 'Future project — planned',
    mechanism: [
      'This is a planned project, kept separate from the genome-scale metabolic modelling work: no problem statement, target protein or results exist yet, so nothing is claimed here.',
      'When taken up, the intended route is the same computational-first pattern used elsewhere on this page — define the engineering objective, assess candidates in silico, and label predictions as predictions until experimental validation exists.',
    ],
    links: [],
  },
  {
    id: 'glp1r-internship',
    figure: 'Figure 3–6',
    category: 'Chemoinformatics internship · C2S2',
    branchLabel: 'peptide_screening_ligase',
    title: 'Molecular Docking Internship: GLP-1R Peptide Agonists',
    hook: 'Solo chemoinformatics internship building a screening library of GLP-1R peptide agonists, ahead of docking, membrane MD and CNN-guided design.',
    input: 'GLP-1R agonist literature and ChEMBL bioactivity data',
    enzyme: 'peptide_screening_ligase',
    output: '~180 curated peptide candidates with 3D conformations and ChEMBL metadata',
    tags: ['GLP-1R', 'Chemoinformatics', 'ChEMBL', 'Peptide docking', 'Molecular dynamics'],
    status: 'Internship report complete — docking/MD and CNN pipeline planned',
    mechanism: [
      'Phase 1 (completed): keyword mining (GLP-1 receptor agonist, GLP-1RA, incretin mimetic, exendin and related terms), ChEMBL retrieval cross-checked by API and literature, acquisition of verified 2D SDF files, Python conversion to 3D conformers, and a gap-tracking sheet for peptides lacking pre-built structures. GLP-1R agonists follow the class B1 two-domain model: the peptide C-helix anchors to the extracellular domain and the N-terminus engages the transmembrane core to trigger Gs signalling.',
      'Gathering more peptides (in progress): targeting 500 candidates via NIH clinical-trial and literature analysis plus UniProtKB/PubChem sequence search for peptides without SDF/PDB files, deduplicated against the existing set.',
      'Planned, not done: structure-based docking and membrane MD (MODELLER, CHARMM-GUI, GROMACS) across the ECD and 7TM pockets, then a 1D-CNN framework trained on experimental EC50/IC50 values and docking/MD scores to score and prioritise designed peptide sequences. The CNN step requires the larger, consistently labelled peptide set first.',
    ],
    metrics: [
      { value: '~180', label: 'peptides curated with 3D conformations (done)' },
      { value: '500', label: 'target library size (planned)' },
      { value: '2', label: 'binding sites in the docking plan (ECD + 7TM)' },
    ],
    stages: [
      { label: 'Database construction (keyword mining, ChEMBL, SDF acquisition, 2D→3D)', detail: 'Completed — ~180 GLP-1R candidates with ChEMBL metadata', status: 'complete' },
      { label: 'Gathering more peptides (trials, literature, UniProtKB/PubChem)', detail: 'Target 500 peptides; deduplication against the existing set', status: 'in-progress' },
      { label: 'Docking & membrane MD (MODELLER, CHARMM-GUI, GROMACS)', detail: 'Planned across ECD and 7TM pockets — no scores yet', status: 'planned' },
      { label: '1D-CNN scoring & sequence design', detail: 'Planned after docking/MD labels (EC50/IC50) exist for training', status: 'planned' },
    ],
    links: [
      { label: 'Internship presentation (Google Slides)', href: 'https://docs.google.com/presentation/d/1VpbVipIISqzxdT3tXmo_PI71DfikY5RvnUobiKyVcFQ/edit?usp=sharing' },
    ],
  },
  {
    id: 'alternative-proteins-review',
    figure: 'Figure 3–7',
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
  abstract?: string[];
  links?: { label: string; href: string }[];
};

export type CourseWork = {
  id: string;
  figure: string;
  category: string;
  title: string;
  hook: string;
  input: string;
  enzyme: string;
  output: string;
  tags: string[];
  status: string;
  mechanism: string[];
  links: { label: string; href: string }[];
};

export const coursework: CourseWork[] = [
  {
    id: 'bvdv',
    figure: 'Figure 4–1',
    category: 'Semester IV · Basics of Immunology & Virology',
    title: 'Bovine Viral Diarrhea Virus',
    hook: 'Learning virus structure through models: BVDV genome, structural proteins, pathogenesis and immune evasion.',
    input: 'BVDV (Pestivirus A/B, family Flaviviridae)',
    enzyme: 'viral_evasion_polymerase',
    output: 'Mechanistic account from entry and polyprotein processing to persistently infected calves',
    tags: ['Pestivirus', 'Flaviviridae', 'Immune evasion', 'PI calves'],
    status: 'Course presentation',
    mechanism: [
      'BVDV is an enveloped, roughly spherical (~50–65 nm) positive-sense ssRNA pestivirus (12.3–16.5 kb, single ORF) whose major structural proteins are C (p14), Erns, E1 and E2. Entry at oral/nasal mucosa uses Erns/E1/E2-mediated attachment (e.g. CD46) and membrane fusion, after which the genome is translated as one polyprotein and cleaved into structural and non-structural proteins in membrane-associated replication complexes.',
      'Immune evasion drives persistence: Npro targets IRF-3 for ubiquitination and degradation, blocking type-I interferon production; Erns RNase degrades extracellular viral RNA PAMPs; NS4B inhibits RLR signalling via MDA5 while promoting autophagy. Cytopathic strains (via NS2-3 cleavage releasing NS3) cause mucosal disease; fetal infection can produce persistently infected calves that shed virus lifelong.',
      'Conclusion drawn in the presentation: control and vaccination remain essential to reduce BVDV impact on livestock, precisely because persistently infected animals maintain transmission.',
    ],
    links: [{ label: 'Presentation (Canva)', href: 'https://canva.link/j6rgwa8kiomng3m' }],
  },
  {
    id: 'zebrafish-development',
    figure: 'Figure 4–2',
    category: 'Semester VI · Developmental Biology',
    title: 'Zebrafish Embryonic Development: 26+ Somites & Prim-5',
    hook: 'Diagnostic staging of zebrafish embryos from late segmentation (26+ somites, 22 hpf) to early pharyngula (Prim-5, 24 hpf).',
    input: 'Zebrafish embryo staging landmarks (Kimmel et al.)',
    enzyme: 'somitogenesis_transferase',
    output: 'Stage table linking somite count, morphology and underlying developmental processes',
    tags: ['Developmental biology', 'Somitogenesis', 'Embryo staging', 'Organogenesis'],
    status: 'Course presentation',
    mechanism: [
      'At 22 hpf (embryonic length ≈1.6 mm, late segmentation) embryos show more than 26 somites, an elongating ventrally-curved tail, a yolk extension nearly as long as the yolk ball, the lateral-line primordium around the third somite, and pigmentation becoming visible. By 24 hpf (Prim-5, ≈1.9 mm, early pharyngula) somites reach approximately 30, the yolk extension roughly equals the yolk-ball diameter, the primordium sits around the fifth somite, and retinal/skin pigmentation is more evident.',
      'Processes underway across this window: continued somitogenesis (precursors of skeletal muscle and vertebrae), neural tube formation and brain regionalisation, primary neurogenesis and neural crest migration, otic vesicle/otolith formation, median fin-fold emergence, and an established heartbeat with increasingly coordinated circulation and touch responses.',
      'Yolk catabolism shifts after segmentation ends (~24 hpf): large-scale lipid hydrolysis via acidic lipases (e.g. Pla2g15, Lipf) and Mttp-dependent lipoprotein export ramp up under zygotic hnf4a/b activation, mobilising fat and phospholipids for rapid tissue synthesis.',
    ],
    links: [
      { label: 'Presentation (Google Slides)', href: 'https://docs.google.com/presentation/d/1VpE6f9CArTCKUWuaAPY7KJKXyAhSaycjaQ0BY06q_Ko/edit?usp=sharing' },
    ],
  },
];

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
    abstract: [
      'Suntory/Florigene’s “Applause” rose produces delphinidin — absent from natural roses — by re-routing anthocyanin flux: heterologous F3′5′H and 5AT with DFR suppression via binary vectors, delivered through Agrobacterium-mediated transformation of stem-internode explants and tissue-culture regeneration. The pSPB919 construct (“Lavande”) won on delphinidin content against petal hue.',
      'The blue is qualified: delphinidin production alone does not give true blue, because acidic vacuolar pH and native co-pigments keep the phenotype violet/mauve. Biosafety assessment found the GM lines are periclinal chimeras — transgenes do not reach the L2 layer, so no transgene transmission via pollen — with no enhanced fecundity, persistence or soil-microbiome effects in field trials.',
      'Commercially it is a boutique product: roughly 14 years of R&D plus 4 years of biosafety/regulatory work before 2009 sales, at about $20–35 per stem. Proposed upgrades toward bluer petals include RcNHX2 overexpression to raise vacuolar pH and vacuolar iron transporters (VITs) to increase metal-ion availability for bathochromic shifting.',
    ],
    links: [{ label: 'Presentation (Canva)', href: 'https://canva.link/z6w3omh3secfg2g' }],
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
    title: 'Genome-Scale Metabolic Modelling (Cyanobacteria)',
    org: 'Research project',
    enzyme: 'metabolic_flux_transferase',
    outcome:
      'Constraint-based (COBRApy/FBA) modelling of cyanobacterial metabolism to predict fluxes and prioritise interventions.',
    skills: ['GSMM', 'COBRApy', 'Systems biology'],
    projectId: 'cyanobacteria-gsmm',
  },
  {
    date: 'Future',
    period: 'Planned',
    kind: 'Project',
    title: 'Protein Engineering Problem',
    org: 'Future project (planned)',
    enzyme: 'protein_engineering_transferase',
    outcome:
      'A protein-engineering problem to be taken up next, separate from the cyanobacteria modelling. No target or results yet — recorded here as planned, not in progress.',
    skills: ['Protein engineering'],
    projectId: 'protein-engineering-problem',
  },
  {
    date: 'Internship',
    period: 'C2S2',
    kind: 'Research',
    title: 'Chemoinformatics Internship — GLP-1R Peptide Agonists',
    org: 'Centre for Excellence in Computational Science & Simulations (C2S2) · Solo project',
    enzyme: 'peptide_screening_ligase',
    outcome:
      'Built the Phase-1 screening library: ~180 GLP-1R peptide agonists curated from ChEMBL/literature with verified SDF files and Python-generated 3D conformations. Docking/membrane MD and a 1D-CNN design framework are planned next; expanding the library toward 500 peptides is under way.',
    skills: ['Chemoinformatics', 'ChEMBL', 'RDKit/Python', 'Peptide docking', 'Molecular dynamics'],
    projectId: 'glp1r-internship',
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
    abstract: [
      'Framed against food-system greenhouse gases (CH₄ carries a 100-year GWP of 25–28), the talk traced enteric methane to rumen methanogens — Methanobrevibacter dominant at ~63% — whose methyl-coenzyme M reductase (coenzyme F430-dependent) catalyses the final, rate-limiting step of methanogenesis.',
      '3-NOP is a competitive inhibitor of that enzyme (docking and in-vitro work on Methanothermobacter marburgensis isoenzyme I). Animal studies report methane production, yield and intensity reductions of roughly 31–33% (≈32.7%, 30.9% and 32.6%) with no significant long-term effect on dry-matter intake, body weight or body condition, and numerically higher milkfat and milk protein — energy redirected toward milk rather than lost as methane.',
      'The case was mapped onto BioE3’s Environment (primary) and Economy (secondary) pillars. The stated caveat: the evidence is Western-centric (mostly Holstein–Friesian dairy cows), so breed- and diet-specific validation in Indian cattle, with integrated metagenomics/metabolomics, is still needed.',
    ],
    links: [{ label: 'Presentation (Canva)', href: 'https://canva.link/gptyqkhou5ddl83' }],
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
      'Analysed the Eucalyptus grandis vacuolar iron transporter EgVIT1 and modelled six targeted mutations (E102Q, M149A, D43N, M80A and doubles) investigating metal-ion binding — M149A locally remodelled the binding site (0.250 Å local RMSD) with higher predicted Zn²⁺/Fe²⁺ docking scores — with potential application in blue rose pigmentation.',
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
