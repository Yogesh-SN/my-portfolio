export const profile = {
  name: 'Yogesh Singh Negi',
  title: 'Yogesh Singh Negi — Biotechnology, Bioinformatics & Data Science',
  description:
    'Portfolio of Yogesh Singh Negi, undergraduate in Biotechnology (Minor in Bioinformatics) and Data Science, working across wet-lab research, genome-scale metabolic modelling, and computational biology.',
  subtitle: 'My portfolio website!',
  pill: ['B.Sc. (Hons.) Biotechnology', 'Bioinformatics & Data Science'],
  email: 'yogeshnegi987@gmail.com',
  phoneDisplay: '+91 98209 95365',
  linkedin: 'https://www.linkedin.com/in/yogesh-singh-negi-b87126278/',
  github: 'https://github.com/Yogesh-SN',
  cvPath: '/cv/Yogesh_Singh_Negi_CV.pdf',
  latestUpdate: {
    date: 'Dec 2026',
    text: 'Jatamansi stage 5 under way — GEO screening complete: 650 Series → 36 RNA-seq studies included (7 human, 29 animal); per-study DESeq2 next.',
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
    tags: ['Network pharmacology', 'ADMET-AI', 'RDKit', 'PubChem', 'GEO', 'Python'],
    status: 'In progress — stages 1–4 complete, stage 5 under way',
    mechanism: [
      'Integrated IMPPAT 3.0, COCONUT, PubMed literature and BIMP into a single deduplicated compound table, resolving every entry through PubChem PUG REST (ambiguous lookups are left blank for manual review rather than guessed).',
      'Ran all 311 compounds through ADMET-AI 2.0.1 with RDKit descriptors: compounds predicted to be AMES/hERG/DILI/ClinTox/carcinogen risks at probability ≥ 0.5 are vetoed, and the remainder are ranked by a direction-corrected composite DrugBank-percentile score.',
      'Started stage 5 (disease-gene identification) with a GEO Datasets search for the broad term “Epilepsy” (4,544 hits; 650 Series). Metadata screening and a file-level raw-count audit narrowed these to 36 bulk RNA-seq studies with raw integer counts — 7 human and 29 animal (20 mouse, 7 rat, 1 zebrafish, 1 Xenopus). Per-study DESeq2, cross-study recurrence ranking and STRING network analysis are next; target prediction, networks and docking remain planned.',
    ],
    metrics: [
      { value: '311', label: 'final compounds with SMILES' },
      { value: '73', label: 'Tier A candidates after veto + ubiquitous filter' },
      { value: '36', label: 'GEO RNA-seq studies included (7 human, 29 animal)' },
    ],
    stages: [
      { label: 'Phytochemical database build', detail: 'IMPPAT + COCONUT + PubMed, PubChem resolution', status: 'complete' },
      { label: 'Deduplication & SMILES assignment', detail: 'InChIKey → name → connectivity-block dedup; 300 compounds', status: 'complete' },
      { label: 'BIMP additions', detail: '293 BIMP records retrieved, 11 new appended', status: 'complete' },
      { label: 'ADMET prediction & tiering', detail: 'ADMET-AI 2.0.1, hard veto + composite score, Tier A/B/C', status: 'complete' },
      { label: 'Disease-gene identification', detail: 'GEO screening complete: 650 Series → 36 RNA-seq studies; per-study DESeq2 next', status: 'in-progress' },
      { label: 'Target prediction', detail: 'For the 73 prioritised Tier A compounds', status: 'planned' },
      { label: 'PPI network & enrichment', detail: 'STRING network, hub-gene prioritisation, Cytoscape', status: 'planned' },
      { label: 'Molecular docking', detail: 'Prioritised bioactives × prioritised targets — the end goal', status: 'planned' },
    ],
    image: '/images/sheets/jatamansi-interactomics.webp',
    imageCaption:
      'Representative illustration — Nardostachys jatamansi with a stylised compound and interaction network (placeholder artwork, not project output).',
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
    image: '/images/sheets/genome-annotation.webp',
    imageCaption:
      'Circular genome annotation map from the project presentation (Proksee/CGView rendering of the P. haloplanktis assembly).',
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
    image: '/images/sheets/cyanobacteria-gsmm.webp',
    imageCaption:
      'Representative illustration — cyanobacteria linked to a constraint-based metabolic flux network (placeholder artwork, not project output).',
    links: [],
  },
  {
    id: 'protein-engineering-problem',
    figure: 'Figure 3–5',
    category: 'Protein engineering · Computational enzyme design',
    branchLabel: 'protein_engineering_transferase',
    title: 'Cyanidin → Delphinidin Enzyme Engineering',
    hook: 'A future protein-engineering project sparked by a question at the Biozone student seminar: can an enzyme be engineered to convert cyanidin into delphinidin, adding the B-ring hydroxyl that natural roses lack?',
    input: 'Cyanidin (catechol B-ring) and candidate enzyme scaffolds — e.g. F3′5′H, cyanidin glucoside transferase, anthocyanidin reductase',
    enzyme: 'protein_engineering_transferase',
    output: 'Planned: in-silico prioritised enzyme designs for cyanidin binding and 5′-hydroxylation',
    tags: ['Protein engineering', 'Delphinidin', 'F3′5′H', 'Molecular docking', 'Planned'],
    status: 'Future project — planned, not started',
    mechanism: [
      'Cyanidin and delphinidin differ by a single hydroxyl on the B-ring (catechol vs pyrogallol — the shift toward blue-violet). In plants the branches diverge upstream at the dihydroflavonol stage: F3′H leads to cyanidin and F3′5′H to delphinidin, rather than converting finished cyanidin. The question is whether an enzyme can instead be engineered to hydroxylate cyanidin directly.',
      'Planned computational route (not yet started): curate cyanidin/anthocyanidin analogues and candidate enzyme sequences from ChEMBL and sequence databases; obtain or predict a heme hydroxylase structure (e.g. F3′5′H); use AlphaFill to place the heme cofactor; dock cyanidin in PyRx and assess binding poses and geometry for 5′-hydroxylation against natural substrates.',
      'No enzyme has been engineered and no docking has been run yet — this sheet records the project idea only, inspired by a question during the Biozone 26–27 student seminar presentation on blue roses.',
    ],
    image: '/images/sheets/delphinidin-pathway.webp',
    imageCaption:
      'Flavonoid biosynthetic pathway showing the F3′H (cyanidin) and F3′5′H (delphinidin) branches — from the delphinidin-learning notes; pathway source: 10.1093/pcp/pcm131.',
    links: [],
  },
  {
    id: 'glp1r-internship',
    figure: 'Figure 3–6',
    category: 'Chemoinformatics internship · C2S2',
    branchLabel: 'peptide_screening_ligase',
    title: 'Molecular Docking Internship: GLP‑1R Peptide Agonists',
    hook: 'Chemoinformatics internship building a screening library of GLP-1R peptide agonists, ahead of docking, membrane MD and CNN-guided design.',
    input: 'GLP-1R agonist literature and ChEMBL bioactivity data',
    enzyme: 'peptide_screening_ligase',
    output: '~180 curated peptide candidates with 3D conformations and ChEMBL metadata',
    tags: ['GLP-1R', 'Chemoinformatics', 'ChEMBL', 'Peptide docking', 'Molecular dynamics'],
    status: 'Ongoing — Phase 1 library (~180 peptides) built; expanding toward 500; docking/MD and CNN planned',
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
    image: '/images/sheets/glp1r-binding-model.webp',
    imageCaption:
      'Class B1 GPCR two-domain binding model for GLP-1R peptide agonists — from the internship presentation (GLP-1R Agonists & Two-Domain Binding Model).',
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
    image: '/images/sheets/alternative-proteins.webp',
    imageCaption:
      'Representative illustration — plant protein sources and an open review manuscript (placeholder artwork, not article content).',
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
  image?: string;
  imageCaption?: string;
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
  image?: string;
  imageCaption?: string;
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
    image: '/images/sheets/bvdv-structure.webp',
    imageCaption:
      'BVDV virion structure — schematic cross-section with the corresponding 3D model, from the BVDV course presentation.',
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
    image: '/images/sheets/zebrafish-staging.webp',
    imageCaption:
      'Zebrafish embryo staging series — from the developmental biology course presentation.',
  },
  {
    id: 'omim-braf',
    figure: 'Figure 4–3',
    category: 'Semester IV · OMIM database assignment',
    title: 'BRAF Proto-Oncogene — OMIM Assignment',
    hook: 'Curating the BRAF proto-oncogene from OMIM: MAPK/ERK signalling, Rasopathy phenotypes and the activating V600E mutation.',
    input: 'BRAF (7q34) OMIM entry *164757',
    enzyme: 'gene_curation_kinase',
    output: 'Annotated record: MAPK function, Rasopathies, V600E and therapeutic relevance',
    tags: ['OMIM', 'BRAF', 'MAPK/ERK', 'V600E', 'Rasopathies'],
    status: 'Assignment report',
    mechanism: [
      'Official record: BRAF — B-Raf proto-oncogene, serine/threonine kinase — maps to chromosome 7q34 (OMIM *164757), spans ~211.6 kb with 18 exons and 17 introns, and is ubiquitously expressed (the OMIM entry cites cerebrum, fetal brain, placenta, testis and colon).',
      'Function: a serine/threonine kinase and molecular switch in the RAS–RAF–MEK–ERK (MAPK) cascade, transmitting signals from the cell surface to the nucleus. The assignment maps its germline and somatic phenotypes — Noonan syndrome 7, LEOPARD syndrome 3, cardiofaciocutaneous syndrome 1, melanoma, colorectal cancer, lung adenocarcinoma — and their autosomal-dominant inheritance.',
      'V600E (c.1799T>A, exon 15) substitutes valine with glutamic acid in the kinase activation segment, mimicking regulatory phosphorylation and locking BRAF into a constitutively active state. It accounts for ~92% of BRAF mutations in melanoma and is targeted by vemurafenib (PLX4032), though resistance can bypass the block (e.g. EGFR feedback activation in colon cancer, COT/PDGFRB upregulation).',
      'The exercise also covers BRAF fusion partners (TIF1-alpha/T18, PML–RARA) and notes that the OMIM entry reports no prevalence for the individual disorders; the lung adenocarcinoma MIM entry was the only one with a population-genetics figure.',
    ],
    links: [
      { label: 'Assignment report (Google Doc)', href: 'https://docs.google.com/document/d/1-7rVNnSXyidLU16-pClY8WJN4ZQwssOBeV9L_4_5774/edit?usp=sharing' },
    ],
    image: '/images/sheets/omim-braf-allelic-variants.webp',
    imageCaption:
      'OMIM allelic-variant table for BRAF (27 selected examples), cropped from the assignment — including V600E linked to melanoma, colorectal and thyroid cancers.',
  },
  {
    id: 'cellulose-biosynthesis',
    figure: 'Figure 4–4',
    category: 'Semester V · Cellular Metabolism II',
    title: 'Cellulose Biosynthesis: Plants vs Bacteria',
    hook: 'A mini-review comparing how plants and bacteria build the same β-(1→4)-glucan chain using completely different synthase architectures.',
    input: 'UDP-glucose + cellulose synthase (EC 2.4.1.12)',
    enzyme: 'cellulose_synthase_rosette',
    output: 'β-(1→4)-glucan chains → plant cell-wall microfibrils vs bacterial pellicles',
    tags: ['Cellulose synthase', 'Plant cell wall', 'Bacterial pellicle', 'Metabolic engineering', 'Mini-review'],
    status: 'Mini-review assignment',
    mechanism: [
      'Both lineages run the same chemistry: a GT-2 glycosyltransferase (EC 2.4.1.12, cellulose synthase) transfers glucose from UDP-glucose to the 4-OH of the growing glucan, forming β-(1→4) linkages. The reaction uses a conserved GT-A catalytic fold, with an aspartate activating the acceptor for nucleophilic attack on C1 of UDP-glucose.',
      'Plant architecture: hexameric rosette cellulose synthase complexes (CSCs) at the plasma membrane, guided along cortical microtubules by CSI1/POM2 and associated proteins, with sucrose synthase (Susy) channelling UDP-glucose near the membrane. The rosette extrudes multiple glucan chains that coalesce into 36-chain cellulose microfibrils in the cell wall.',
      'Bacterial architecture: the bcsABCD trans-envelope system of Komagataeibacter xylinus. BcsA is the inner-membrane glycosyltransferase with a C-terminal PilZ domain; c-di-GMP binding relieves autoinhibition and activates synthesis. BcsB is periplasmic, while BcsC and BcsD guide the emergent chain across the envelope to form pellicles and biofilm mats.',
      'Conclusion and industrial angle: convergent β-glucan chemistry, divergent supramolecular machinery. The review also discusses metabolic-engineering options — cellulose-synthase overexpression (0.5 → 1.0 mmol g⁻¹ DCW h⁻¹ in an in-silico Komagataeibacter nataicola model) and carbon-flux redirection — for cosmetics, biofuels, bioplastics, textiles and paper.',
    ],
    links: [
      { label: 'Mini-review (Google Doc)', href: 'https://docs.google.com/document/d/1H0Wbhcm-r_-yJPKLCFtY-naYcsU978ToC66YPrVQYCk/edit?usp=sharing' },
    ],
    image: '/images/sheets/cellulose-biosynthesis.webp',
    imageCaption:
      'Cellulose synthase rosette and microtubule-guided cellulose microfibril formation in plants — Figure 14 from the Cellular Metabolism II assignment (Mélida, 2010).',
  },
  {
    id: 'pheochromocytoma',
    figure: 'Figure 4–5',
    category: 'Semester V · Cellular Metabolism II Practical',
    title: 'Hormonal Disorders — Pheochromocytoma',
    hook: 'Cellular Metabolism II practical on pheochromocytoma — from catecholamine pathophysiology to a head-to-head comparison of 3-MT and chromogranin A as diagnostic add-ons.',
    input: 'Chromaffin-cell catecholamine excess (epinephrine / norepinephrine)',
    enzyme: 'catecholamine_synthesis_hydroxylase',
    output: 'Pathophysiology map plus a diagnostic appraisal: MNs + 3-MT via LC-MS/MS',
    tags: ['Pheochromocytoma', 'Catecholamines', 'Metanephrines', '3-Methoxytyramine', 'Diagnostics'],
    status: 'Practical assignment',
    mechanism: [
      'Pheochromocytoma is a rare neuroendocrine tumour of adrenal-medulla chromaffin cells (or extra-adrenal paraganglia), with an estimated incidence of ~0.8 per 100,000 people per year, secreting excess epinephrine and norepinephrine. Catecholamine surges act through α1, β1 and β2 receptors to produce hypertension, tachycardia, headache, diaphoresis and palpitations, and can precipitate arrhythmia, myocardial ischaemia or stroke.',
      'Diagnosis rests on plasma free metanephrines or 24-hour urinary fractionated metanephrines, followed by CT/MRI localisation; curative treatment is laparoscopic adrenalectomy after alpha-blockade (e.g. phenoxybenzamine or doxazosin) and volume expansion, adding a beta-blocker only after adequate alpha-blockade.',
      'Appraised paper (Liu et al., 2021; 125 patients at Peking University First Hospital — 33 PPGL, 92 controls): adding 3-methoxytyramine (3-MT) to plasma free metanephrines caught a dopamine-secreting paraganglioma missed by metanephrines alone, while adding chromogranin A (CgA) lowered specificity to 75.0% because many non-PPGL patients exceeded its cut-off.',
      'Conclusion: the best initial screen was LC-MS/MS measurement of MN, NMN and 3-MT together (AUC 0.991, 95% CI 0.955–1.0), outperforming MNs + CgA (AUC 0.962). CgA is discouraged as an initial screening marker because it adds false positives and cost. This is a critical appraisal of published data, not primary data.',
    ],
    links: [
      { label: 'Hormonal disorder report (Google Doc)', href: 'https://docs.google.com/document/d/1NELOuogMcqmXkp4D7YkpO77CFRTFGVVbdb0HXt_Gp6Y/edit?usp=sharing' },
    ],
    image: '/images/sheets/pheochromocytoma-pathophysiology.webp',
    imageCaption:
      'Catecholamine excess and α/β-adrenergic pathophysiology of pheochromocytoma — Figure 2 from the Hormonal Disorders practical (Bima et al., 2024).',
  },
  {
    id: 'fenugreek-lead-rbpt',
    figure: 'Figure 4–6',
    category: 'Semester IV · Cellular Organization and Function Laboratory',
    title: 'Lead Stress in Fenugreek (Trigonella foenum-graecum)',
    hook: 'Fenugreek grown under 0–225 ppm lead: germination, seedling growth, pigments and TBARS/MDA, with ANOVA and regression in R and Python.',
    input: 'Trigonella foenum-graecum (fenugreek) at 0, 75, 150, 225 ppm Pb',
    enzyme: 'antioxidant_stress_peroxidase',
    output: 'Morphological + pigment + TBARS dataset: mostly inconclusive; Chl-b, total Chl and carotenoids differ significantly',
    tags: ['Fenugreek', 'Lead stress', 'TBARS', 'ANOVA', 'R/Python'],
    status: 'Laboratory report',
    mechanism: [
      'Design: fenugreek (Trigonella foenum-graecum) exposed to 0, 75, 150 and 225 ppm Pb in a seed-germination assay and a pot-culture assay (n = 3 biological replicates; 10 technical replicates for morphological measurements).',
      'Assays: germination %, root and shoot length (seed germination and pot culture), chlorophyll a, chlorophyll b, total chlorophyll and carotenoid content, plus lipid peroxidation by TBARS (MDA) in leaf/cotyledon tissue; mean ± SD, one-way ANOVA and linear regression were done in Google Sheets and R/Python (matplotlib, ggplot2).',
      'Results: most morphological comparisons and MDA were statistically inconclusive — germination, root/shoot length and TBARS showed no significant differences, and MDA had no significant linear trend across 0–225 ppm (p = 0.699 / 0.6995). Chlorophyll b (p = 0.0177), total chlorophyll (p = 0.0413) and carotenoids (p = 0.00207) did differ, while Chl-a was not significant (p = 0.877); the report flags inconsistent absorbance handling at 150 ppm and calls for tighter standardisation and more trials.',
      'Learning outcome: the report’s main conclusion is methodological — the limits of a small concentration range and replicate variance, and the importance of standardised assays before drawing Pb-toxicity conclusions for fenugreek.',
    ],
    links: [
      { label: 'RBPT report (Google Doc)', href: 'https://docs.google.com/document/d/17LwI_KdXAdF8ZhZ13ZknH00uOXkBs40jAbgRjpDwU3Q/edit?usp=sharing' },
    ],
    image: '/images/sheets/fenugreek-lead-seedlings.webp',
    imageCaption:
      'Fenugreek seedlings from the pot-culture assay (control, 10 technical replicates) — Figure 7 from the RBPT report.',
  },
  {
    id: 'galaxy-metagenomics',
    figure: 'Figure 4–7',
    category: 'Semester IV · Metagenomics (Galaxy tutorials)',
    title: 'Metagenomics Data Processing & Analysis in Galaxy',
    hook: 'Hands-on Galaxy tutorial across the metagenomics workflow: QC, taxonomic profiling with Kraken2/Bracken and MetaPhlAn, and a Velvet assembly.',
    input: 'Paired-end metagenomic reads (soil and human-gut tutorial samples)',
    enzyme: 'kraken2_taxonomic_classifier',
    output: 'QC reports, Kraken2/Bracken & MetaPhlAn profiles, and a Velvet assembly (87.97% reference coverage)',
    tags: ['Galaxy', 'Kraken2', 'MetaPhlAn', 'MultiQC', 'Velvet'],
    status: 'Tutorial report',
    mechanism: [
      'Workflow: Galaxy tutorials covering the microbiome metagenomics pipeline — microbiome vs amplicon/shotgun concepts, Galaxy histories, collections and workflows; paired-end FASTQ collections were QC’d with FASTQE, FastQC and Cutadapt (adapter trimming), summarised with MultiQC and checked for long reads with NanoPlot/PycoQC.',
      'Taxonomic profiling: k-mer classification with Kraken2 followed by Bracken abundance re-estimation, visualised with Krona and Pavian; complemented by marker-gene profiling with MetaPhlAn 4. In the tutorial samples, unclassified reads made up ~78% of JC1A and ~90% of JP4D; JP4D had a much higher bacterial fraction (>93%) than JC1A (57%).',
      'Assembly extension: a Velvet de Bruijn-graph assembly (k = 29) of short reads; after converting contig lengths from k-mer units to bp (mean ≈544 bp), Quast reported 190 contigs, 47 longer than 500 bp, ~87.97% reference coverage, GC 33.64% (reference 33.43%), one relocation misassembly and low error rates.',
      'Conclusion: the tutorial compares k-mer (Kraken2) and marker-gene (MetaPhlAn) routes and their biases — incomplete reference databases and low read depth can leave communities under-classified, so tool choice should follow sample type and data quality.',
    ],
    links: [
      { label: 'Galaxy tutorial report (Google Doc)', href: 'https://docs.google.com/document/d/12IHMTXnRogiB0_2JJuVfjur4f_bAIWXnoE0G4j3LSTg/edit?usp=sharing' },
    ],
    image: '/images/sheets/galaxy-metagenomics-multiqc.webp',
    imageCaption:
      'MultiQC aggregate QC report from the Galaxy metagenomics tutorial (paired-end reads, datasets 13 and 15) — cropped from the tutorial report.',
  },
  {
    id: 'prl-phylogeny',
    figure: 'Figure 4–8',
    category: 'Semester III · Bioinformatics end-semester project',
    title: 'Phylogenetic Analysis of PRL Protein',
    hook: 'Bioinformatics end-semester project tracing prolactin evolution across 32 vertebrates with MSA, WebLogo conservation and ML/NJ phylogenies.',
    input: '32 vertebrate PRL (prolactin) protein orthologs',
    enzyme: 'multiple_alignment_ligase',
    output: 'ML/NJ trees, WebLogo conservation profile and Tajima’s D = 1.059323',
    tags: ['Phylogenetics', 'PRL', 'MUSCLE', 'WebLogo', 'Tajima’s D'],
    status: 'End-semester project',
    mechanism: [
      'Dataset and alignment: 32 vertebrate PRL (prolactin) protein orthologs — mammals, birds, reptiles and amphibians — aligned with MUSCLE in MEGA11. Human PRL is a 227-aa, 23 kDa four-helix-bundle hormone (gene at 6p22.3), so the alignment spans a functional hormone with osmoregulatory, reproductive and lactational roles across taxa.',
      'Phylogenetics: Neighbor-Joining and Maximum-Likelihood trees were built; the ML tree with “natural” branch lengths was interpreted. It recovered expected clades (primates; testudines with very short internal branches), an early mammal-vs-sauropsid/amphibian split, and two counterintuitive nearest-neighbour pairs — Big Brown Bat with Domestic Cow, and Pig with Killer Whale — highlighting molecular signal beyond morphology.',
      'Conservation and statistics: WebLogo/JalView described highly conserved sites across the MSA while Shannon entropy quantified per-residue variability; Tajima’s D = 1.059323 (π > θ) was interpreted as an excess of intermediate-frequency variants. Merits included the 32-sequence dataset and combined qualitative/quantitative analyses; limitations included sparse amphibian/fish sampling and the need for signal-peptide removal and structural follow-up.',
    ],
    links: [
      { label: 'Project report (Google Doc)', href: 'https://docs.google.com/document/d/1MaGKxeDn8NX9mSXa-8FtHclRABikJffPlVdlIPQ5uX8/edit?usp=sharing' },
    ],
    image: '/images/sheets/prl-phylogeny.webp',
    imageCaption:
      'Maximum-likelihood PRL phylogeny with “natural” branch lengths across 32 vertebrate orthologs — Figure 15 from the Bioinformatics end-semester project.',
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
      'Network-pharmacology pipeline for Nardostachys jatamansi bioactives in epilepsy: 311-compound database built, ADMET tiering complete (73 Tier A candidates), and stage 5 under way — GEO screening complete with 650 Series reduced to 36 RNA-seq studies; per-study DESeq2 next, while target prediction, networks and docking remain planned.',
    skills: ['Python', 'RDKit', 'ADMET-AI', 'PubChem PUG REST', 'GEO screening'],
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
    image: '/images/sheets/blue-rose-seminar.webp',
    imageCaption:
      'Conventional roses vs the engineered blue-violet “Applause” rose — from the Biozone seminar presentation.',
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
    title: 'Cyanidin → Delphinidin Enzyme Engineering',
    org: 'Future project (planned)',
    enzyme: 'protein_engineering_transferase',
    outcome:
      'Planned protein-engineering project from a Biozone seminar question: can an enzyme be engineered to convert cyanidin to delphinidin? In-silico route planned (ChEMBL, AlphaFill heme placement, PyRx docking) — nothing run yet.',
    skills: ['Protein engineering', 'Enzyme design', 'Molecular docking'],
    projectId: 'protein-engineering-problem',
  },
  {
    date: 'Ongoing',
    period: 'C2S2',
    kind: 'Research',
    title: 'Chemoinformatics Internship — GLP‑1R Peptide Agonists',
    org: 'Centre for Excellence in Computational Science & Simulations (C2S2)',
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
    image: '/images/sheets/methane-inhibition.webp',
    imageCaption:
      '3-Nitrooxypropanol and its competitive inhibition of methyl-coenzyme M reductase (docking panels and structure; Duin et al., 2016) — from the Biozone seminar presentation.',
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
    title: 'Jatamansi stage 5: GEO screening complete — 650 Series → 36 studies',
    text: 'GEO’s broad “Epilepsy” search returned 4,544 hits (650 Series); metadata and raw-count screening kept 36 bulk RNA-seq studies (7 human, 29 animal). Per-study DESeq2, cross-study recurrence ranking and STRING network analysis are next — target prediction, networks and docking stay labelled planned.',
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
    detail: 'Double diploma program · CGPA 9.58 · linear algebra, ODEs, inferential statistics, Python, DSA, machine learning',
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
