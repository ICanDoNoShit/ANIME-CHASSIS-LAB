export type MuscleDepthLayer = 'all' | 'superficial' | 'deep';

/**
 * Superficial muscles forming the 1st (outer contour) anatomy layer.
 */
export const SUPERFICIAL_MUSCLE_IDS = new Set<string>([
  // Head & Neck
  'frontalis',
  'occipitalis',
  'temporalis',
  'masseter',
  'orbicularis-oculi',
  'zygomaticus-major',
  'orbicularis-oris',
  'depressor-anguli-oris',
  'mentalis',
  'platysma',
  'sternocleidomastoid',

  // Torso, Back & Shoulder
  'trapezius',
  'latissimus-dorsi',
  'pectoralis-major',
  'serratus-anterior',
  'rectus-abdominis',
  'linea-alba',
  'external-oblique',
  'deltoid',
  'infraspinatus',
  'teres-major',

  // Upper Limb
  'biceps-brachii',
  'triceps-brachii',
  'brachialis',
  'anconeus',
  'brachioradialis',
  'pronator-teres',
  'flexor-carpi-radialis',
  'palmaris-longus',
  'flexor-carpi-ulnaris',
  'extensor-carpi-radialis-longus',
  'extensor-carpi-radialis-brevis',
  'extensor-digitorum',
  'extensor-digiti-minimi',
  'extensor-carpi-ulnaris',
  'abductor-pollicis-longus',
  'extensor-pollicis-brevis',
  'abductor-pollicis-brevis',
  'flexor-pollicis-brevis',
  'abductor-digiti-minimi-hand',
  'dorsal-interossei-hand',

  // Hip & Lower Limb
  'gluteus-maximus',
  'gluteus-medius',
  'tensor-fasciae-latae',
  'sartorius',
  'rectus-femoris',
  'vastus-lateralis',
  'vastus-medialis',
  'pectineus',
  'adductor-longus',
  'gracilis',
  'biceps-femoris',
  'semitendinosus',
  'semimembranosus',
  'tibialis-anterior',
  'extensor-digitorum-longus',
  'fibularis-longus',
  'fibularis-brevis',
  'gastrocnemius',
  'soleus',
  'calcaneal-tendon',
  'extensor-digitorum-brevis',
  'abductor-hallucis',
  'abductor-digiti-minimi-foot',
  'dorsal-interossei-foot',
]);

/**
 * Large covering shell muscles peeled off in "2-й этаж: Глубокие" mode
 * to expose underlying 2nd-layer muscles and bone attachments.
 */
export const COVERING_SHELL_IDS = new Set<string>([
  'platysma',
  'sternocleidomastoid',
  'trapezius',
  'latissimus-dorsi',
  'pectoralis-major',
  'external-oblique',
  'rectus-abdominis',
  'deltoid',
  'biceps-brachii',
  'triceps-brachii',
  'palmaris-longus',
  'flexor-carpi-radialis',
  'extensor-digitorum',
  'gluteus-maximus',
  'tensor-fasciae-latae',
  'sartorius',
  'rectus-femoris',
  'vastus-lateralis',
  'vastus-medialis',
  'biceps-femoris',
  'gastrocnemius',
  'frontalis',
  'epicranial-aponeurosis',
  'orbicularis-oculi',
  'orbicularis-oris',
  'diaphragm',
  'innermost-intercostals',
  'transversus-thoracis',
  'transversus-abdominis',
]);

export const HIDDEN_INTERNAL_GROUPS_IN_DEEP = new Set<string>(['Pelvic floor']);

const EXPLICIT_MUSCLE_COLORS: Record<string, string> = {
  deltoid: '#38bdf8',
  'pectoralis-major': '#f97316',
  'pectoralis-minor': '#fb923c',
  'serratus-anterior': '#eab308',
  'rectus-abdominis': '#ef4444',
  'linea-alba': '#cbd5e1',
  'external-oblique': '#ec4899',
  'internal-oblique': '#f43f5e',
  trapezius: '#a855f7',
  'latissimus-dorsi': '#8b5cf6',
  'rhomboid-major': '#f472b6',
  'rhomboid-minor': '#fb7185',
  infraspinatus: '#14b8a6',
  supraspinatus: '#2dd4bf',
  'teres-major': '#06b6d4',
  'teres-minor': '#67e8f9',
  subscapularis: '#6366f1',
  sternocleidomastoid: '#fb923c',
  platysma: '#fdba74',
  'biceps-brachii': '#f43f5e',
  brachialis: '#fbbf24',
  coracobrachialis: '#f59e0b',
  'triceps-brachii': '#6366f1',
  anconeus: '#818cf8',
  brachioradialis: '#2dd4bf',
  'pronator-teres': '#f97316',
  'extensor-digitorum': '#60a5fa',
  'extensor-carpi-radialis-longus': '#38bdf8',
  'extensor-carpi-radialis-brevis': '#0ea5e9',
  'extensor-carpi-ulnaris': '#818cf8',
  'flexor-carpi-ulnaris': '#e879f9',
  'flexor-carpi-radialis': '#fb7185',
  'palmaris-longus': '#f472b6',
  'gluteus-maximus': '#c084fc',
  'gluteus-medius': '#34d399',
  'gluteus-minimus': '#10b981',
  'tensor-fasciae-latae': '#facc15',
  piriformis: '#f97316',
  iliacus: '#fb923c',
  'psoas-major': '#f59e0b',
  sartorius: '#fde047',
  'rectus-femoris': '#38bdf8',
  'vastus-lateralis': '#60a5fa',
  'vastus-medialis': '#2dd4bf',
  'vastus-intermedius': '#818cf8',
  pectineus: '#f472b6',
  'adductor-longus': '#ec4899',
  'adductor-brevis': '#f43f5e',
  'adductor-magnus': '#db2777',
  gracilis: '#e879f9',
  'biceps-femoris': '#a855f7',
  semitendinosus: '#c084fc',
  semimembranosus: '#8b5cf6',
  gastrocnemius: '#fb7185',
  soleus: '#fdba74',
  'calcaneal-tendon': '#e2e8f0',
  'tibialis-anterior': '#34d399',
  'fibularis-longus': '#38bdf8',
  'fibularis-brevis': '#06b6d4',
  'extensor-digitorum-longus': '#60a5fa',
  masseter: '#f97316',
  temporalis: '#a855f7',
  frontalis: '#fb923c',
};

const FALLBACK_PALETTE = [
  '#f87171',
  '#fb923c',
  '#fbbf24',
  '#a3e635',
  '#34d399',
  '#2dd4bf',
  '#38bdf8',
  '#60a5fa',
  '#818cf8',
  '#a78bfa',
  '#c084fc',
  '#e879f9',
  '#f472b6',
  '#fb7185',
  '#22d3ee',
  '#facc15',
  '#4ade80',
  '#fda4af',
];

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getMuscleDistinctColor(baseId: string, rawGroup: string): string {
  const direct = EXPLICIT_MUSCLE_COLORS[baseId];
  if (direct) return direct;
  const idx = hashString(`${rawGroup}:${baseId}`) % FALLBACK_PALETTE.length;
  return FALLBACK_PALETTE[idx];
}

export function isSuperficialMuscle(baseId: string): boolean {
  return SUPERFICIAL_MUSCLE_IDS.has(baseId);
}

export function matchesMuscleDepthLayer(baseId: string, rawGroup: string, layer: MuscleDepthLayer): boolean {
  if (layer === 'all') return true;
  if (layer === 'superficial') {
    return SUPERFICIAL_MUSCLE_IDS.has(baseId);
  }
  // 'deep': peel off large superficial shell & hide pelvic floor / diaphragm clutter
  if (COVERING_SHELL_IDS.has(baseId) || HIDDEN_INTERNAL_GROUPS_IN_DEEP.has(rawGroup)) {
    return false;
  }
  return true;
}
