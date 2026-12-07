export const navigation = [
  { key: 'profile', label: 'Profile', zh: '个人档案', icon: 'profile', number: '01' },
  { key: 'research', label: 'Research', zh: '科研成果', icon: 'research', number: '02' },
  { key: 'projects', label: 'Projects', zh: '开发项目', icon: 'projects', number: '03' },
  { key: 'achievements', label: 'Achievements', zh: '荣誉成就', icon: 'achievements', number: '04' },
  { key: 'records', label: 'Records', zh: '个人履历', icon: 'records', number: '05' },
  { key: 'dev-log', label: 'Dev Log', zh: '开发日志', icon: 'log', number: '06' },
  { key: 'contact', label: 'Contact', zh: '联系方式', icon: 'contact', number: '07' },
] as const;

export type Section = typeof navigation[number]['key'];

export const person = {
  name: 'Vergil Lu',
  formalName: 'Ruizhe Lu',
  affiliation: 'Maynooth University',
  github: 'https://github.com/VergiLu',
  email: undefined as string | undefined,
  academicProfile: undefined as string | undefined,
  cv: undefined as string | undefined,
};

export const education = [
  { name: 'Fuzhou University', subject: 'Digital Media Technology', period: '2024–2028 (expected)' },
  { name: 'Maynooth University', subject: 'Multimedia, Mobile and Web Development', period: '2024–2028 (expected)' },
];

export const interests = [
  { title: 'Generative AI', text: 'Text-to-3D generation, model evaluation and geometric validation.' },
  { title: 'Game systems', text: 'Modular gameplay, tooling and software architecture in Unity.' },
  { title: 'Interactive media', text: 'Educational games and interactive applications built around clear feedback.' },
];

export const recognition = [
  { title: 'Serious Games Competition finalist', event: 'European Conference on Games Based Learning', project: 'Flora’s Garden' },
];
