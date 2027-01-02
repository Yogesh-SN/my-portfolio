import { benchNotes, coursework, education, profile, projects, reactions, skills } from '../data/site';
import type { Reaction } from '../data/site';
import { parseInline, stripInline } from './richText';
import type { SearchDoc } from './search';

const clean = (value: string | undefined): string => stripInline(value ?? '').replace(/\s+/g, ' ').trim();

function collectEmphasis<T>(source: T): string[] {
  const terms = new Set<string>();
  const visit = (node: unknown) => {
    if (typeof node === 'string') {
      for (const token of parseInline(node)) {
        if (token.type === 'em') terms.add(token.value.trim());
      }
    } else if (Array.isArray(node)) {
      node.forEach(visit);
    } else if (node && typeof node === 'object') {
      Object.values(node).forEach(visit);
    }
  };
  visit(source);
  terms.delete('');
  return [...terms];
}

const bodyList = (values: Array<string | undefined>): string[] =>
  values.map((value) => clean(value)).filter((value) => value.length > 0);

const projectAliases: Record<string, string[]> = {
  'jatamansi-interactomics': [
    'jatamansi', 'nardostachys jatamansi', 'spikenard', 'epilepsy', 'network pharmacology',
    'admet', 'phytochemicals', 'geo', 'rna seq', 'deseq2', 'molecular docking',
  ],
  egvit1: [
    'egvit1', 'vit1', 'eucalyptus grandis', 'vacuolar iron transporter', 'blue rose', 'blue roses',
    'mutagenesis', 'metal binding', 'zinc', 'iron', '6iu3',
  ],
  'pseudoalteromonas-genome': [
    'pseudoalteromonas haloplanktis', 'pseudoalteromonas', 'p haloplanktis', 'genome annotation',
    'vitamin b12', 'cobalamin', 'cold active enzymes', 'psychrophile', 'prokka', 'antismash',
  ],
  'cyanobacteria-gsmm': [
    'cyanobacteria', 'cyanobacterial', 'gsmm', 'genome scale metabolic model', 'metabolic modelling',
    'cobrapy', 'fba', 'flux', 'metabolic engineering',
  ],
  'protein-engineering-problem': [
    'blue rose', 'blue roses', 'blue flower', 'cyanidin', 'delphinidin', 'f3 5 h', 'enzyme engineering',
    'protein engineering', 'anthocyanin', 'flavonoid', 'docking', 'planned project',
  ],
  'glp1r-internship': [
    'glp 1', 'glp1', 'glp 1 receptor', 'glp 1r', 'glp1r', 'glp 1r peptide agonists', 'glp 1ra',
    'incretin', 'peptides', 'chemoinformatics', 'chembl', 'docking', 'molecular dynamics', 'cnn', 'c2s2',
  ],
  'alternative-proteins-review': [
    'plant proteins', 'alternative proteins', 'plant based', 'review article', 'scientific writing', 'sustainability',
  ],
};

const courseAliases: Record<string, string[]> = {
  bvdv: [
    'bvdv', 'bovine viral diarrhea virus', 'pestivirus', 'flaviviridae', 'persistently infected calves',
    'pi calves', 'immune evasion', 'virology', 'rnase', 'npro',
  ],
  'zebrafish-development': [
    'zebrafish', 'danio rerio', 'embryo staging', 'embryonic development', 'somites', 'prim 5',
    'pharyngula', 'developmental biology', 'kimmel', 'hatching',
  ],
  'omim-braf': [
    'braf', 'v600e', 'omim', 'melanoma', 'mapk', 'erk', 'rasopathy', 'noonan syndrome', 'leopard syndrome',
    'vemurafenib', 'cancer', 'proto oncogene', '7q34',
  ],
  'cellulose-biosynthesis': [
    'cellulose', 'cellulose synthase', 'komagataeibacter xylinus', 'komagataeibacter nataicola',
    'plant cell wall', 'bacterial pellicle', 'glucan', 'bcsabcd', 'udp glucose', 'mini review',
  ],
  pheochromocytoma: [
    'pheochromocytoma', 'catecholamines', 'metanephrines', '3 methoxytyramine', '3 mt', 'metanephrine',
    'chromogranin a', 'adrenal', 'paraganglioma', 'lc ms ms',
  ],
  'fenugreek-lead-rbpt': [
    'fenugreek', 'trigonella foenum graecum', 'trigonella', 'lead stress', 'heavy metal', 'tbars', 'mda',
    'chlorophyll', 'carotenoids', 'anova', 'seed germination',
  ],
  'galaxy-metagenomics': [
    'galaxy', 'metagenomics', 'microbiome', 'kraken2', 'bracken', 'metaphlan', 'multiqc', 'velvet',
    'taxonomic profiling', 'fastqc', 'assembly',
  ],
  'prl-phylogeny': [
    'prl', 'prolactin', 'phylogeny', 'phylogenetic tree', 'vertebrates', 'muscle', 'weblogo', 'mega11',
    'tajima', 'maximum likelihood', 'neighbor joining',
  ],
};

const reactionAliases: Record<string, string[]> = {
  'nanobios-research-intern': [
    'nanobios', 'iit bombay', 'internship', 'nanoparticles', 'nanogels', 'nanoemulsion', 'liposomes',
    'photothermal therapy', 'psoriasis', 'dls', 'rheology', 'lyophilisation',
  ],
  'biozone-blue-roses': [
    'blue rose', 'blue roses', 'applause', 'suntory', 'florigene', 'biozone', 'biozone 2026',
    'student seminar', 'seminar', 'presented', 'presentation', 'award', 'first prize', 'ssbas',
    'flavonoid', 'anthocyanin', 'delphinidin', 'metabolic engineering', 'biosafety', 'gmo',
  ],
  'c2s2-glp1r-internship': [
    'glp 1', 'glp 1r', 'glp1r', 'glp 1 receptor', 'peptide agonists', 'chemoinformatics', 'internship',
    'chembl', 'molecular docking', 'molecular dynamics', 'c2s2', 'peptides',
  ],
  'dean-student-welfare-treasurer': [
    'treasurer', 'joint head treasurer', 'dean student welfare committee', 'leadership', 'finance',
    'budget', 'somaiya youth festival',
  ],
  'biozone-methane-inhibition': [
    'methane', '3 nop', '3 nitrooxypropanol', 'nitrooxypropanol', 'biozone', 'student seminar', 'seminar',
    'award', 'first prize', 'ssbas', 'methanobrevibacter', 'methanothermobacter', 'methanogenesis',
    'rumen', 'livestock', 'bioe3',
  ],
  'actrec-cancer-cytogenetics': [
    'actrec', 'tata memorial', 'cancer cytogenetics', 'cytogenetics', 'karyotyping', 'karyotype', 'fish',
    'g banding', 'ikaros', 'training', 'internship',
  ],
  'kore-laboratory-intern': [
    'kore', 'laboratory intern', 'internship', 'microbiology', 'escherichia coli', 'e coli',
    'staphylococcus aureus', 's aureus', 'disc diffusion', 'microbial culture', 'biochemical tests',
  ],
};

const noteAliases: Record<string, string[]> = {
  'jatamansi-geo-screen': ['jatamansi', 'geo', 'epilepsy', 'rna seq', 'deseq2', 'stage 5', 'latest addition'],
  'nptel-metabolic-engineering': ['nptel', 'metabolic engineering', 'iit kharagpur', 'topper', 'certificate', 'coursework'],
  'plant-protein-review': ['plant proteins', 'alternative proteins', 'review article', 'writing', 'in preparation'],
};

function reactionKindLabel(reaction: Reaction): string {
  if (reaction.abstract) return 'Award & presentation';
  if (reaction.kind === 'Research') return 'Internship & training';
  return 'Award & leadership';
}

export function buildSearchIndex(): SearchDoc[] {
  const projectDocs: SearchDoc[] = projects.map((project) => ({
    id: `project:${project.id}`,
    kind: 'project',
    kindLabel: 'Project',
    title: clean(project.title),
    titleMarkup: project.title,
    meta: `${clean(project.figure)} · ${clean(project.category)}`,
    summary: clean(project.hook),
    body: bodyList([
      project.hook,
      project.input,
      project.output,
      project.enzyme,
      project.status,
      project.category,
      ...project.mechanism,
      ...(project.metrics ?? []).flatMap((metric) => [metric.value, metric.label]),
      ...(project.stages ?? []).flatMap((stage) => [stage.label, stage.detail, stage.status]),
      project.imageCaption,
      ...project.links.map((link) => link.label),
    ]),
    tags: project.tags.map(clean),
    keywords: projectAliases[project.id] ?? [],
    emphasis: collectEmphasis(project),
    boost: project.id === 'protein-engineering-problem' ? 4 : undefined,
    target: { type: 'project', id: project.id },
  }));

  const courseDocs: SearchDoc[] = coursework.map((course) => ({
    id: `course:${course.id}`,
    kind: 'coursework',
    kindLabel: 'Course Work',
    title: clean(course.title),
    titleMarkup: course.title,
    meta: `${clean(course.figure)} · ${clean(course.category)}`,
    summary: clean(course.hook),
    body: bodyList([
      course.hook,
      course.input,
      course.output,
      course.enzyme,
      course.status,
      course.category,
      ...course.mechanism,
      course.imageCaption,
      ...course.links.map((link) => link.label),
    ]),
    tags: course.tags.map(clean),
    keywords: courseAliases[course.id] ?? [],
    emphasis: collectEmphasis(course),
    target: { type: 'course', id: course.id },
  }));

  const reactionDocs: SearchDoc[] = reactions.map((reaction) => ({
    id: `reaction:${reaction.id}`,
    kind: 'reaction',
    kindLabel: reactionKindLabel(reaction),
    title: clean(reaction.title),
    titleMarkup: reaction.title,
    meta: `${clean(reaction.date)} · ${clean(reaction.org)}`,
    summary: clean(reaction.outcome),
    body: bodyList([
      reaction.outcome,
      reaction.org,
      reaction.period,
      reaction.date,
      reaction.kind,
      reaction.enzyme,
      ...reaction.skills,
      ...(reaction.abstract ?? []),
      reaction.imageCaption,
      ...(reaction.links ?? []).map((link) => link.label),
    ]),
    tags: reaction.skills.map(clean),
    keywords: reactionAliases[reaction.id] ?? [],
    emphasis: collectEmphasis(reaction),
    boost: reaction.id === 'biozone-blue-roses' ? 12 : undefined,
    target: { type: 'reaction', id: reaction.id },
  }));

  const noteDocs: SearchDoc[] = benchNotes.map((note) => ({
    id: `note:${note.id}`,
    kind: 'note',
    kindLabel: 'Bench Note',
    title: clean(note.title),
    titleMarkup: note.title,
    meta: `${clean(note.date)} · ${clean(note.label).replace(/_/g, ' ')}`,
    summary: clean(note.text),
    body: bodyList([note.text, note.title, note.label]),
    keywords: noteAliases[note.id] ?? [],
    emphasis: collectEmphasis(note),
    target: { type: 'anchor', id: `note-${note.id}` },
  }));

  const profileDoc: SearchDoc = {
    id: 'profile:overview',
    kind: 'profile',
    kindLabel: 'Profile',
    title: 'Profile Overview — Yogesh Singh Negi',
    meta: 'Chapter 02 · Substrate',
    summary: clean(profile.lede),
    body: bodyList([
      profile.lede,
      profile.title,
      profile.description,
      profile.pill.join(' · '),
      'Major: Biotechnology at Somaiya School of Basic & Applied Sciences — cellular metabolism, enzymology, molecular biology, bioprocess technology, microbiology.',
      'Minor: Bioinformatics — phylogeny methods, genome annotation, transcriptomics and proteomics.',
      'Interests: bioinformatics, metabolic engineering, systems biology.',
      ...education.flatMap((entry) => [entry.title, entry.org, entry.detail]),
      ...Object.entries(skills).flatMap(([group, items]) => [group, ...items]),
    ]),
    tags: ['Profile', 'Education', 'Skills', 'Biotechnology', 'Bioinformatics', 'Data Science'],
    keywords: ['about', 'biography', 'cgpa', 'major', 'minor', 'interests', 'cv', 'resume', 'somaiya', 'iit madras'],
    target: { type: 'anchor', id: 'overview' },
  };

  const contactDoc: SearchDoc = {
    id: 'profile:contact',
    kind: 'contact',
    kindLabel: 'Contact',
    title: 'Contact & CV',
    meta: 'Chapter 07 · Correspondence',
    summary: 'Contact details, email, phone, GitHub, LinkedIn and CV.',
    body: bodyList([
      'Interested in biotechnology research, computational modelling, or a collaboration? The product of this pathway is a conversation — substrates welcome.',
      profile.email,
      profile.phoneDisplay,
      profile.github,
      profile.linkedin,
      'Download CV PDF',
    ]),
    tags: ['Contact', 'Email', 'GitHub', 'LinkedIn', 'CV'],
    keywords: ['contact', 'email', 'phone', 'github', 'linkedin', 'cv', 'resume', 'collaboration', 'correspondence'],
    target: { type: 'anchor', id: 'contact' },
  };

  return [...projectDocs, ...courseDocs, ...reactionDocs, ...noteDocs, profileDoc, contactDoc];
}
