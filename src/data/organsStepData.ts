import { CameraPresetKey } from '../three/toonMaterials';

export type OrganModelKey =
  | 'vessels'
  | 'lungs'
  | 'heart'
  | 'kidneys'
  | 'bladder'
  | 'stomach'
  | 'liver'
  | 'intestines';

export interface OrganModelSpec {
  key: OrganModelKey;
  url: string;
  centerMm: [number, number, number];
  scale: number;
}

/** Reference origin of /models/skeleton.glb in BodyParts3D mm coordinates */
export const SKEL_CENTER_MM: [number, number, number] = [
  -0.667999267578125,
  -109.74665069580078,
  817.0244853496552,
];
export const SKEL_SCALE = 0.0025;

/** Exact OrganUI BodyParts3D manifest transforms for millimeter-accurate alignment inside skeleton.glb */
export const ORGAN_MODEL_SPECS: Record<OrganModelKey, OrganModelSpec> = {
  vessels: {
    key: 'vessels',
    url: './models/organs/vessels.glb',
    centerMm: [0.0024999999999977263, -95.36285000000001, 739.6817],
    scale: 0.004,
  },
  lungs: {
    key: 'lungs',
    url: './models/organs/lungs.glb',
    centerMm: [-0.13700000000000045, -106.13425000000001, 1255.975],
    scale: 0.018,
  },
  heart: {
    key: 'heart',
    url: './models/organs/heart.glb',
    centerMm: [21.5438, -113.22494999999999, 1245.6399999999999],
    scale: 0.02,
  },
  kidneys: {
    key: 'kidneys',
    url: './models/organs/kidneys.glb',
    centerMm: [1.4037999999999968, -89.9492, 950.8215],
    scale: 0.025,
  },
  bladder: {
    key: 'bladder',
    url: './models/organs/bladder.glb',
    centerMm: [-0.6646499633789062, -81.73940086364746, 822.9369812011719],
    scale: 0.02,
  },
  stomach: {
    key: 'stomach',
    url: './models/organs/stomach.glb',
    centerMm: [26.178302764892578, -121.87445068359375, 1126.7100219726562],
    scale: 0.02,
  },
  liver: {
    key: 'liver',
    url: './models/organs/liver.glb',
    centerMm: [-10.348599999999998, -122.87085, 1101.3600000000001],
    scale: 0.02,
  },
  intestines: {
    key: 'intestines',
    url: './models/organs/intestines.glb',
    centerMm: [-4.650500000000001, -104.1059, 917.2185],
    scale: 0.012,
  },
};

export interface OrganPartInfo {
  titleRu: string;
  latin: string;
  colorHex: string;
}

export const ORGAN_PART_INFO: Record<string, OrganPartInfo> = {
  // Vessels
  'thoracic-aorta': { titleRu: 'Грудная аорта', latin: 'Aorta thoracica', colorHex: '#dc2626' },
  'abdominal-aorta': { titleRu: 'Брюшная аорта', latin: 'Aorta abdominalis', colorHex: '#ef4444' },
  'inferior-vena-cava': { titleRu: 'Нижняя полая вена', latin: 'Vena cava inferior', colorHex: '#2563eb' },
  'brachiocephalic-trunk': { titleRu: 'Плечеголовной ствол', latin: 'Truncus brachiocephalicus', colorHex: '#ef4444' },
  'brachiocephalic-veins': { titleRu: 'Плечеголовные вены', latin: 'Venae brachiocephalicae', colorHex: '#3b82f6' },
  'carotid-arteries': { titleRu: 'Сонные артерии', latin: 'Arteriae carotides', colorHex: '#f87171' },
  'jugular-veins': { titleRu: 'Ярёмные вены', latin: 'Venae jugulares', colorHex: '#60a5fa' },
  'subclavian-arteries': { titleRu: 'Подключичные артерии', latin: 'Arteriae subclaviae', colorHex: '#ef4444' },
  'subclavian-veins': { titleRu: 'Подключичные вены', latin: 'Venae subclaviae', colorHex: '#3b82f6' },
  'common-iliac-arteries': { titleRu: 'Общие подвздошные артерии', latin: 'Arteriae iliacae communes', colorHex: '#dc2626' },
  'common-iliac-veins': { titleRu: 'Общие подвздошные вены', latin: 'Venae iliacae communes', colorHex: '#2563eb' },
  'external-iliac-arteries': { titleRu: 'Наружные подвздошные артерии', latin: 'Arteriae iliacae externae', colorHex: '#ef4444' },
  'external-iliac-veins': { titleRu: 'Наружные подвздошные вены', latin: 'Venae iliacae externae', colorHex: '#3b82f6' },
  'internal-iliac-arteries': { titleRu: 'Внутренние подвздошные артерии', latin: 'Arteriae iliacae internae', colorHex: '#f87171' },
  'internal-iliac-veins': { titleRu: 'Внутренние подвздошные вены', latin: 'Venae iliacae internae', colorHex: '#60a5fa' },
  'celiac-trunk': { titleRu: 'Чревный ствол', latin: 'Truncus coeliacus', colorHex: '#ef4444' },
  'superior-mesenteric-artery': { titleRu: 'Верхняя брыжеечная артерия', latin: 'A. mesenterica superior', colorHex: '#dc2626' },
  'inferior-mesenteric-artery': { titleRu: 'Нижняя брыжеечная артерия', latin: 'A. mesenterica inferior', colorHex: '#f87171' },
  'renal-veins': { titleRu: 'Почечные вены', latin: 'Venae renales', colorHex: '#3b82f6' },
  'portal-vein': { titleRu: 'Воротная вена печени', latin: 'Vena portae hepatis', colorHex: '#6366f1' },

  // Kidneys & Bladder
  'right-kidney': { titleRu: 'Правая почка', latin: 'Ren dexter', colorHex: '#b45309' },
  'left-kidney': { titleRu: 'Левая почка', latin: 'Ren sinister', colorHex: '#d97706' },
  'right-ureter': { titleRu: 'Правый мочеточник', latin: 'Ureter dexter', colorHex: '#eab308' },
  'left-ureter': { titleRu: 'Левый мочеточник', latin: 'Ureter sinister', colorHex: '#facc15' },
  'right-renal-artery': { titleRu: 'Правая почечная артерия', latin: 'A. renalis dextra', colorHex: '#ef4444' },
  'left-renal-artery': { titleRu: 'Левая почечная артерия', latin: 'A. renalis sinistra', colorHex: '#ef4444' },
  'urinary-bladder': { titleRu: 'Мочевой пузырь', latin: 'Vesica urinaria', colorHex: '#f59e0b' },
  urethra: { titleRu: 'Мочеиспускательный канал', latin: 'Urethra', colorHex: '#eab308' },
  prostate: { titleRu: 'Предстательная железа', latin: 'Prostata', colorHex: '#d97706' },
  'right-seminal-vesicle': { titleRu: 'Правый семенной пузырёк', latin: 'Vesicula seminalis dextra', colorHex: '#ca8a04' },
  'left-seminal-vesicle': { titleRu: 'Левый семенной пузырёк', latin: 'Vesicula seminalis sinistra', colorHex: '#ca8a04' },

  // Trachea & Lungs (FMA IDs inside lungs.glb)
  FMA7394: { titleRu: 'Трахея', latin: 'Trachea', colorHex: '#38bdf8' },
  FMA26661: { titleRu: 'Правое бронхиальное дерево', latin: 'Bronchi dextri', colorHex: '#0ea5e9' },
  FMA26662: { titleRu: 'Левое бронхиальное дерево', latin: 'Bronchi sinistri', colorHex: '#0284c7' },
  FMA7338: { titleRu: 'Правое лёгкое (верхушка)', latin: 'Pulmo dexter', colorHex: '#f472b6' },
  FMA7339: { titleRu: 'Правое лёгкое (верх-зад)', latin: 'Pulmo dexter', colorHex: '#f472b6' },
  FMA7359: { titleRu: 'Правое лёгкое (верх-перед)', latin: 'Pulmo dexter', colorHex: '#f472b6' },
  FMA7361: { titleRu: 'Правое лёгкое (средняя доля)', latin: 'Pulmo dexter', colorHex: '#fb7185' },
  FMA7360: { titleRu: 'Правое лёгкое (средняя медиал.)', latin: 'Pulmo dexter', colorHex: '#fb7185' },
  FMA7366: { titleRu: 'Правое лёгкое (нижняя верх)', latin: 'Pulmo dexter', colorHex: '#ec4899' },
  FMA7364: { titleRu: 'Правое лёгкое (нижняя перед)', latin: 'Pulmo dexter', colorHex: '#ec4899' },
  FMA7363: { titleRu: 'Правое лёгкое (нижняя латер.)', latin: 'Pulmo dexter', colorHex: '#ec4899' },
  FMA7362: { titleRu: 'Правое лёгкое (нижняя зад)', latin: 'Pulmo dexter', colorHex: '#ec4899' },
  FMA7372: { titleRu: 'Левое лёгкое (верхушка)', latin: 'Pulmo sinister', colorHex: '#f472b6' },
  FMA7373: { titleRu: 'Левое лёгкое (верх-перед)', latin: 'Pulmo sinister', colorHex: '#f472b6' },
  FMA7374: { titleRu: 'Левое лёгкое (язычок верх)', latin: 'Pulmo sinister', colorHex: '#fb7185' },
  FMA7375: { titleRu: 'Левое лёгкое (язычок низ)', latin: 'Pulmo sinister', colorHex: '#fb7185' },
  FMA7376: { titleRu: 'Левое лёгкое (нижняя верх)', latin: 'Pulmo sinister', colorHex: '#ec4899' },
  FMA7378: { titleRu: 'Левое лёгкое (нижняя перед)', latin: 'Pulmo sinister', colorHex: '#ec4899' },
  FMA7379: { titleRu: 'Левое лёгкое (нижняя латер.)', latin: 'Pulmo sinister', colorHex: '#ec4899' },
  FMA7380: { titleRu: 'Левое лёгкое (нижняя зад)', latin: 'Pulmo sinister', colorHex: '#ec4899' },

  // Heart
  'right-atrium': { titleRu: 'Правое предсердие', latin: 'Atrium dextrum', colorHex: '#be123c' },
  'left-atrium': { titleRu: 'Левое предсердие', latin: 'Atrium sinistrum', colorHex: '#e11d48' },
  'ventricular-wall': { titleRu: 'Мышечная стенка желудочков', latin: 'Myocardium', colorHex: '#dc2626' },
  'right-ventricle': { titleRu: 'Правый желудочек', latin: 'Ventriculus dexter', colorHex: '#b91c1c' },
  'left-ventricle': { titleRu: 'Левый желудочек', latin: 'Ventriculus sinister', colorHex: '#991b1b' },
  'ascending-aorta': { titleRu: 'Восходящая аорта', latin: 'Aorta ascendens', colorHex: '#ef4444' },
  'aortic-arch': { titleRu: 'Дуга аорты', latin: 'Arcus aortae', colorHex: '#f87171' },
  'pulmonary-trunk': { titleRu: 'Лёгочный ствол', latin: 'Truncus pulmonalis', colorHex: '#3b82f6' },
  'superior-vena-cava': { titleRu: 'Верхняя полая вена', latin: 'Vena cava superior', colorHex: '#2563eb' },
  'left-coronary': { titleRu: 'Левая коронарная артерия', latin: 'A. coronaria sinistra', colorHex: '#fbbf24' },
  'right-coronary': { titleRu: 'Правая коронарная артерия', latin: 'A. coronaria dextra', colorHex: '#fbbf24' },

  // Upper Abdomen: Pancreas, Spleen, Stomach, Liver
  pancreas: { titleRu: 'Поджелудочная железа', latin: 'Pancreas', colorHex: '#facc15' },
  spleen: { titleRu: 'Селезёнка', latin: 'Splen / Lien', colorHex: '#9333ea' },
  'splenic-artery': { titleRu: 'Селезёночная артерия', latin: 'A. splenica', colorHex: '#ef4444' },
  esophagus: { titleRu: 'Пищевод', latin: 'Oesophagus', colorHex: '#fb923c' },
  stomach: { titleRu: 'Желудок', latin: 'Gaster / Ventriculus', colorHex: '#f97316' },
  duodenum: { titleRu: 'Двенадцатиперстная кишка', latin: 'Duodenum', colorHex: '#fb923c' },
  'left-gastric-artery': { titleRu: 'Левая желудочная артерия', latin: 'A. gastrica sinistra', colorHex: '#ef4444' },
  'common-hepatic-artery': { titleRu: 'Общая печёночная артерия', latin: 'A. hepatica communis', colorHex: '#ef4444' },
  liver: { titleRu: 'Печень', latin: 'Hepar', colorHex: '#881337' },
  gallbladder: { titleRu: 'Желчный пузырь', latin: 'Vesica biliaris', colorHex: '#16a34a' },
  portal: { titleRu: 'Воротная вена (внутри печени)', latin: 'Vena portae', colorHex: '#4f46e5' },
  'hepatic-veins': { titleRu: 'Печёночные вены', latin: 'Venae hepaticae', colorHex: '#2563eb' },
  artery: { titleRu: 'Печёночная артерия', latin: 'A. hepatica', colorHex: '#ef4444' },
  biliary: { titleRu: 'Желчные протоки', latin: 'Ductus hepatici', colorHex: '#22c55e' },
  cystic: { titleRu: 'Пузырный проток', latin: 'Ductus cysticus', colorHex: '#4ade80' },

  // Intestines
  appendix: { titleRu: 'Аппендикс (Червеобразный отросток)', latin: 'Appendix vermiformis', colorHex: '#a3e635' },
  'ascending-colon': { titleRu: 'Восходящая ободочная кишка', latin: 'Colon ascendens', colorHex: '#65a30d' },
  'transverse-colon': { titleRu: 'Поперечная ободочная кишка', latin: 'Colon transversum', colorHex: '#84cc16' },
  'descending-colon': { titleRu: 'Нисходящая ободочная кишка', latin: 'Colon descendens', colorHex: '#4d7c0f' },
  rectum: { titleRu: 'Прямая кишка', latin: 'Rectum', colorHex: '#3f6212' },
  'mesocolic-taenia': { titleRu: 'Лента ободочной кишки', latin: 'Taenia mesocolica', colorHex: '#bef264' },
  'omental-taenia': { titleRu: 'Сальниковая лента кишки', latin: 'Taenia omentalis', colorHex: '#bef264' },
  'free-taenia': { titleRu: 'Свободная лента кишки', latin: 'Taenia libera', colorHex: '#bef264' },
  jejunum: { titleRu: 'Тощая кишка (верхняя часть тонкой)', latin: 'Jejunum', colorHex: '#f59e0b' },
  ileum: { titleRu: 'Подвздошная кишка (нижняя часть тонкой)', latin: 'Ileum', colorHex: '#ea580c' },
};

export interface OrganPartRef {
  model: OrganModelKey;
  mesh: string;
}

export interface OrganBuildStep {
  id: string;
  kind: 'bone' | 'organ';
  shortTitle: string;
  titleRu: string;
  latinOrEn: string;
  accentHex: string;
  /** Direction vector in world space for exploded view */
  explodeDir: [number, number, number];
  parts?: OrganPartRef[];
  attachment: string;
  functionDesc: string;
  projection: string;
  woundNote: string;
  recommendedCamera?: CameraPresetKey;
}

export const ORGAN_TORSO_MUSCLE_IDS = [
  'pectoralis-major',
  'rectus-abdominis',
  'external-oblique',
  'latissimus-dorsi',
  'trapezius',
  'gluteus-maximus',
];

export const ORGAN_BUILD_STEPS: OrganBuildStep[] = [
  {
    id: 'org_skeleton',
    kind: 'bone',
    shortTitle: 'Каркас: Рёбра, Позвоночник и Таз',
    titleRu: 'Этап 1: Костный щит и опора органов',
    latinOrEn: 'Thorax, Vertebral Column, Pelvis & Shoulders',
    accentHex: '#e4d5b7',
    explodeDir: [0, 0, 0],
    attachment: 'Органы не болтаются в пустоте: сверху их накрывает купол грудной клетки и диафрагма (на уровне 5–6 ребра), сзади подпирает позвоночник, а снизу держит чаша таза.',
    functionDesc: 'Задаёт жёсткую броню для сердца, лёгких и верха печени. Между нижним краем рёбер и гребнем таза остаётся единственная мягкая зона без костей спереди — живот!',
    projection: 'Мечевидный отросток грудины (под ямкой между грудных) — верхняя граница живота; пупок сидит ровно на уровне поясничного позвонка L3–L4.',
    woundNote: 'Любой удар выше линии 10-х рёбер втыкается в костную клетку (лёгкие, сердце, печень); живот открыт спереди только от пупка/арки рёбер до лобка.',
  },
  {
    id: 'org_vessels',
    kind: 'organ',
    shortTitle: 'Аорта и Полые вены (Вдоль позвоночника)',
    titleRu: 'Этап 2: Главные магистральные сосуды корпуса',
    latinOrEn: 'Thoracic & Abdominal Aorta, Inferior Vena Cava & Iliacs',
    accentHex: '#ef4444',
    explodeDir: [0, 0, -0.35],
    parts: [
      { model: 'vessels', mesh: 'thoracic-aorta' },
      { model: 'vessels', mesh: 'abdominal-aorta' },
      { model: 'vessels', mesh: 'inferior-vena-cava' },
      { model: 'vessels', mesh: 'brachiocephalic-trunk' },
      { model: 'vessels', mesh: 'brachiocephalic-veins' },
      { model: 'vessels', mesh: 'carotid-arteries' },
      { model: 'vessels', mesh: 'jugular-veins' },
      { model: 'vessels', mesh: 'subclavian-arteries' },
      { model: 'vessels', mesh: 'subclavian-veins' },
      { model: 'vessels', mesh: 'common-iliac-arteries' },
      { model: 'vessels', mesh: 'common-iliac-veins' },
      { model: 'vessels', mesh: 'external-iliac-arteries' },
      { model: 'vessels', mesh: 'external-iliac-veins' },
      { model: 'vessels', mesh: 'internal-iliac-arteries' },
      { model: 'vessels', mesh: 'internal-iliac-veins' },
      { model: 'vessels', mesh: 'celiac-trunk' },
      { model: 'vessels', mesh: 'superior-mesenteric-artery' },
      { model: 'vessels', mesh: 'inferior-mesenteric-artery' },
      { model: 'vessels', mesh: 'renal-veins' },
      { model: 'vessels', mesh: 'portal-vein' },
    ],
    attachment: 'Брюшная аорта (слева-спереди) и нижняя полая вена (справа-спереди) плотно прижаты прямо к передней поверхности тел поясничных позвонков, раздваиваясь у пупка в обе ноги.',
    functionDesc: 'Главный кровоток всего тела: от них веером уходят ветви к почкам, печени, желудку, кишечнику и бедренным артериям ног.',
    projection: 'Проходят глубоко строго по центру корпуса сзади; развилка на подвздошные сосуды лежит чуть ниже пупка (уровень L4).',
    woundNote: 'Самая глубокая и опасная мишень в животе: при глубоком проникающем ударе прямо по центральной линии у пупка или в пах повреждаются аорта/подвздошные сосуды.',
  },
  {
    id: 'org_kidneys',
    kind: 'organ',
    shortTitle: 'Почки и Мочеточники (У поясницы сзади)',
    titleRu: 'Этап 3: Почки и мочеточники (Забрюшинное пространство)',
    latinOrEn: 'Right & Left Kidneys, Ureters & Renal Arteries',
    accentHex: '#d97706',
    explodeDir: [-0.25, 0, -0.5],
    recommendedCamera: 'backThreeQuarter',
    parts: [
      { model: 'kidneys', mesh: 'right-kidney' },
      { model: 'kidneys', mesh: 'left-kidney' },
      { model: 'kidneys', mesh: 'right-ureter' },
      { model: 'kidneys', mesh: 'left-ureter' },
      { model: 'kidneys', mesh: 'right-renal-artery' },
      { model: 'kidneys', mesh: 'left-renal-artery' },
    ],
    attachment: 'Лежат высоко СЗАДИ прямо на поясничных мышцах по бокам от позвоночника, частично прикрытые снизу 11–12 рёбрами! Причём ПРАВАЯ почка сидит чуть НИЖЕ левой (её сверху прижимает печень).',
    functionDesc: 'Фильтруют кровь и спускают мочу вниз по двум тонким трубкам-мочеточникам в малый таз.',
    projection: 'Их ищут не спереди на животе, а со спины — в мягких поясничных углах сразу под нижними рёбрами слева и справа от позвоночника.',
    woundNote: 'При боковом или заднем ранении в поясницу под 12-м ребром первыми задеваются почки (а не кишечник!).',
  },
  {
    id: 'org_bladder',
    kind: 'organ',
    shortTitle: 'Мочевой пузырь (За лобковой костью)',
    titleRu: 'Этап 4: Мочевой пузырь и органы малого таза',
    latinOrEn: 'Urinary Bladder, Urethra & Prostate',
    accentHex: '#f59e0b',
    explodeDir: [0, -0.2, 0.55],
    parts: [
      { model: 'bladder', mesh: 'urinary-bladder' },
      { model: 'bladder', mesh: 'urethra' },
      { model: 'bladder', mesh: 'prostate' },
      { model: 'bladder', mesh: 'right-seminal-vesicle' },
      { model: 'bladder', mesh: 'left-seminal-vesicle' },
    ],
    attachment: 'Прячется прямо за лобковым симфизом (самым низом передней стенки таза) на тазовом дне.',
    functionDesc: 'Принимает мочу от обоих мочеточников из почек и удерживает её внутри кольца таза.',
    projection: 'В пустом виде почти не выступает выше лобковой кости; при наполнении приподнимается в самый низ живота по центру.',
    woundNote: 'Спрятан за передней стенкой таза; сзади него прямо к крестцу прижата прямая кишка.',
  },
  {
    id: 'org_trachea',
    kind: 'organ',
    shortTitle: 'Трахея и Бронхи (Дыхательное дерево)',
    titleRu: 'Этап 5: Трахея и главные бронхи',
    latinOrEn: 'Trachea & Main Bronchial Trees',
    accentHex: '#38bdf8',
    explodeDir: [0, 0.25, 0.3],
    parts: [
      { model: 'lungs', mesh: 'FMA7394' },
      { model: 'lungs', mesh: 'FMA26661' },
      { model: 'lungs', mesh: 'FMA26662' },
    ],
    attachment: 'Трахея (хрящевая трубка) спускается по центру шеи прямо за ярёмной ямкой и делится на правый и левый бронхи на уровне грудины.',
    functionDesc: 'Проводит воздух от горла в оба лёгких, образуя жёсткий скелет внутри груди.',
    projection: 'Начало трахеи прощупывается и видно на рисунке прямо по центру шеи над ключицами (под кадыком).',
    woundNote: 'Проходит вплотную спереди от пищевода — ранение центра шеи затрагивает именно её.',
  },
  {
    id: 'org_heart',
    kind: 'organ',
    shortTitle: 'Сердце и Коронарные сосуды',
    titleRu: 'Этап 6: Сердце (Между лёгкими, чуть влево)',
    latinOrEn: 'Heart Chambers, Aortic Arch & Pulmonary Trunk',
    accentHex: '#e11d48',
    explodeDir: [0.22, 0.08, 0.9],
    parts: [
      { model: 'heart', mesh: 'right-atrium' },
      { model: 'heart', mesh: 'left-atrium' },
      { model: 'heart', mesh: 'ventricular-wall' },
      { model: 'heart', mesh: 'right-ventricle' },
      { model: 'heart', mesh: 'left-ventricle' },
      { model: 'heart', mesh: 'ascending-aorta' },
      { model: 'heart', mesh: 'aortic-arch' },
      { model: 'heart', mesh: 'pulmonary-trunk' },
      { model: 'heart', mesh: 'superior-vena-cava' },
      { model: 'heart', mesh: 'left-coronary' },
      { model: 'heart', mesh: 'right-coronary' },
    ],
    attachment: 'Подвешено на крупных сосудах (дуга аорты, полая вена, лёгочный ствол) прямо за телом грудины и опирается снизу на диафрагму.',
    functionDesc: 'Четырёхкамерный насос размером примерно с кулак; 2/3 массы лежат ЛЕВЕЕ центральной линии, верхушка смотрит вниз-влево к 5-му ребру.',
    projection: 'Частая ошибка в кино: сердце рисуют высоко у левого плеча, а на самом деле оно почти по центру за грудиной, лишь чуть сдвинуто влево (на уровне середины грудных мышц).',
    woundNote: 'Защищено спереди плоской костью грудины и хрящами 3–6 рёбер.',
  },
  {
    id: 'org_lungs',
    kind: 'organ',
    shortTitle: 'Лёгкие (Правое — 3 доли, Левое — 2)',
    titleRu: 'Этап 7: Лёгкие (Заполняют всю грудную клетку)',
    latinOrEn: 'Right & Left Lungs (Pulmonary Segments)',
    accentHex: '#f472b6',
    explodeDir: [0, 0.12, 0.4],
    parts: [
      { model: 'lungs', mesh: 'FMA7338' },
      { model: 'lungs', mesh: 'FMA7339' },
      { model: 'lungs', mesh: 'FMA7359' },
      { model: 'lungs', mesh: 'FMA7361' },
      { model: 'lungs', mesh: 'FMA7360' },
      { model: 'lungs', mesh: 'FMA7366' },
      { model: 'lungs', mesh: 'FMA7364' },
      { model: 'lungs', mesh: 'FMA7363' },
      { model: 'lungs', mesh: 'FMA7362' },
      { model: 'lungs', mesh: 'FMA7372' },
      { model: 'lungs', mesh: 'FMA7373' },
      { model: 'lungs', mesh: 'FMA7374' },
      { model: 'lungs', mesh: 'FMA7375' },
      { model: 'lungs', mesh: 'FMA7376' },
      { model: 'lungs', mesh: 'FMA7378' },
      { model: 'lungs', mesh: 'FMA7379' },
      { model: 'lungs', mesh: 'FMA7380' },
    ],
    attachment: 'Нанизаны на бронхи и обнимают сердце с двух сторон; верхушки поднимаются ВЫШЕ ключиц (!) в основание шеи, а широкое дно стоит на куполе диафрагмы.',
    functionDesc: 'Левое лёгкое чуть уже, потому что уступает сердечную вырезку сердцу. Снизу между рёбрами и диафрагмой они НЕ доходят до нижнего края рёберной дуги!',
    projection: 'От надключичной ямки до 6-го ребра спереди и до 10-го ребра сзади. Внизу под рёбрами уже начинаются печень и желудок.',
    woundNote: 'Любой глубокий прокол грудной клетки между рёбрами (и даже над ключицей!) пробивает плевру и лёгкое.',
  },
  {
    id: 'org_pancreas_spleen',
    kind: 'organ',
    shortTitle: 'Поджелудочная и Селезёнка (За желудком)',
    titleRu: 'Этап 8: Поджелудочная железа и селезёнка',
    latinOrEn: 'Pancreas & Spleen',
    accentHex: '#eab308',
    explodeDir: [0.45, 0.05, 0.35],
    parts: [
      { model: 'stomach', mesh: 'pancreas' },
      { model: 'stomach', mesh: 'spleen' },
      { model: 'stomach', mesh: 'splenic-artery' },
    ],
    attachment: 'Поджелудочная лежит горизонтально поперёк позвоночника (головка справа в подкове 12-перстной кишки, хвост тянется влево к селезёнке). Селезёнка прижата к 9–11 рёбрам СЛЕВА сбоку-сзади.',
    functionDesc: 'Поджелудочная выделяет пищеварительные ферменты и инсулин; селезёнка — плотный темно-фиолетовый «фильтр крови» в левом боку.',
    projection: 'Поджелудочная — строго поперёк верхней половины живота на полпути между грудиной и пупком (спрятана за желудком). Селезёнка — под левыми нижними рёбрами сбоку.',
    woundNote: 'Удар в левый нижний бок по 9–11 рёбрам очень часто травмирует селезёнку; она мягкая и богато снабжается кровью.',
  },
  {
    id: 'org_stomach',
    kind: 'organ',
    shortTitle: 'Пищевод, Желудок и 12-перстная кишка',
    titleRu: 'Этап 9: Пищевод, желудок и двенадцатиперстная кишка',
    latinOrEn: 'Esophagus, Stomach & Duodenum',
    accentHex: '#f97316',
    explodeDir: [0.65, 0.1, 0.65],
    parts: [
      { model: 'stomach', mesh: 'esophagus' },
      { model: 'stomach', mesh: 'stomach' },
      { model: 'stomach', mesh: 'duodenum' },
      { model: 'stomach', mesh: 'left-gastric-artery' },
      { model: 'stomach', mesh: 'common-hepatic-artery' },
    ],
    attachment: 'Пищевод идёт за трахеей прямо перед позвоночником, пробивает диафрагму и переходит в J-образный желудок (под левой долей диафрагмы и прикрытый спереди левыми рёбрами и краем печени). Справа он загибается в С-образную подкову 12-перстной кишки вокруг поджелудочной.',
    functionDesc: 'Механически и кислотой перетирает пищу и порциями передаёт в тонкий кишечник.',
    projection: 'Расположен ВЫШЕ, чем многие думают — сразу под левой рёберной дугой («под ложечкой» и чуть левее центра), а НЕ внизу у пупка!',
    woundNote: 'Ранение в верхнюю центральную/левую часть живота сразу под рёбрами («под дых») попадает именно в желудок и левую долю печени.',
  },
  {
    id: 'org_liver',
    kind: 'organ',
    shortTitle: 'Печень и Желчный пузырь (Под правыми рёбрами)',
    titleRu: 'Этап 10: Печень и желчный пузырь',
    latinOrEn: 'Liver & Gallbladder',
    accentHex: '#be123c',
    explodeDir: [-0.8, 0.1, 0.5],
    parts: [
      { model: 'liver', mesh: 'liver' },
      { model: 'liver', mesh: 'gallbladder' },
      { model: 'liver', mesh: 'portal' },
      { model: 'liver', mesh: 'hepatic-veins' },
      { model: 'liver', mesh: 'artery' },
      { model: 'liver', mesh: 'biliary' },
      { model: 'liver', mesh: 'cystic' },
    ],
    attachment: 'Огромный плотный клин подвешен прямо под правым куполом диафрагмы (почти полностью спрятан под правыми рёбрами!), а острый левый край тянется через середину и слегка накрывает желудок. Снизу в ямке висит зелёный мешочек желчного пузыря.',
    functionDesc: 'Самая крупная внутренняя железа (~1.5 кг): очищает всю кровь из кишечника через воротную вену и вырабатывает желчь.',
    projection: 'Весь правый верхний угол под рёбрами (с 5-го ребра до самого нижнего края правой рёберной арки + «под ложечкой» по центру).',
    woundNote: 'Один из самых массивных и кровоточащих органов: удар под правые рёбра или глубокий косой порез справа-спереди всегда задевает печень.',
  },
  {
    id: 'org_small_intestine',
    kind: 'organ',
    shortTitle: 'Тонкий кишечник (От 12-перстной, центр живота)',
    titleRu: 'Этап 11: Тонкий кишечник — тощая и подвздошная кишки',
    latinOrEn: 'Jejunum & Ileum (Small Intestine)',
    accentHex: '#f59e0b',
    explodeDir: [0, -0.08, 1.3],
    parts: [
      { model: 'intestines', mesh: 'jejunum' },
      { model: 'intestines', mesh: 'ileum' },
    ],
    attachment: 'Продолжает двенадцатиперстную кишку: длинные петли подвешены сзади к позвоночнику на веере брыжейки и уложены компактным «клубком» в центре живота прямо за мышцами пресса, а внизу справа подвздошная кишка впадает в толстую.',
    functionDesc: 'Главный «реактор» переваривания и всасывания пищи (~5–6 метров в жизни): тощая кишка занимает верх-левую половину клубка, подвздошная — низ-правую.',
    projection: 'Занимает всю центральную мягкую область вокруг пупка и ниже него до самого лобка.',
    woundNote: 'Первое, что лежит сразу за мышцами пресса в зоне пупка и низа живота: при глубоком ранении или разрезе передней стенки живота петли тонкой кишки ближе всего к поверхности.',
  },
  {
    id: 'org_colon',
    kind: 'organ',
    shortTitle: 'Толстый кишечник и Аппендикс (Рамка по краям)',
    titleRu: 'Этап 12: Толстый кишечник, аппендикс и прямая кишка',
    latinOrEn: 'Appendix, Ascending/Transverse/Descending Colon & Rectum',
    accentHex: '#65a30d',
    explodeDir: [0, -0.05, 0.85],
    parts: [
      { model: 'intestines', mesh: 'appendix' },
      { model: 'intestines', mesh: 'ascending-colon' },
      { model: 'intestines', mesh: 'transverse-colon' },
      { model: 'intestines', mesh: 'descending-colon' },
      { model: 'intestines', mesh: 'rectum' },
      { model: 'intestines', mesh: 'mesocolic-taenia' },
      { model: 'intestines', mesh: 'omental-taenia' },
      { model: 'intestines', mesh: 'free-taenia' },
    ],
    attachment: 'Принимает содержимое из конца тонкой кишки в ПРАВОЙ подвздошной ямке (там внизу торчит аппендикс) и огибает весь тонкий кишечник большой рамкой: вверх до печени, поперёк под желудком к селезёнке и вниз по левому боку в прямую кишку таза.',
    functionDesc: 'Впитывает воду и формирует стул; продольные полоски-ленты (taeniae) собирают стенку в характерные бугорчатые складки-гаустры.',
    projection: 'Обрамляет весь живот буквой П по бокам и чуть выше пупка. Нижние бока живота — слепая кишка с аппендиксом (справа) и сигмовидная (слева).',
    woundNote: 'Любое боковое проникающее ранение мягкого живота (слева или справа выше подвздошного гребня таза) почти гарантированно цепляет толстую кишку.',
  },
];
