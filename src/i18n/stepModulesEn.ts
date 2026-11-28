import type { Lang } from './LanguageContext';
import type { BodyPartModule, BodyPartModuleId, BuildStep } from '../data/stepByStepModules';
import { STEP_ITEMS_EN_BODY } from './stepModulesEnBody';
import { STEP_ITEMS_EN_LIMBS, type StepEnText } from './stepModulesEnLimbs';

export interface ModuleEnText {
  title: string;
  subtitle: string;
}

export const STEP_MODULES_EN: Record<BodyPartModuleId, ModuleEnText> = {
  full_body: {
    title: '★ Full Body (Skeleton → Muscles)',
    subtitle: '57 inside-out layers: 7 bone stages + 50 non-overlapping muscle depth layers so every deep muscle is seen before outer layers cover it',
  },
  torso_front: {
    title: 'Torso: Chest & Abdomen',
    subtitle: 'Step by step from spine and sternum through ribs to pecs, abs, and oblique flanks',
  },
  back_shoulders: {
    title: 'Back & Shoulder Blades',
    subtitle: 'Layered back build: sacrum and erectors through rhomboids to lats and trapezius',
  },
  pelvis_thigh: {
    title: 'Pelvis & Thigh (Hip Anchor)',
    subtitle: 'Inspect the hip joint step by step: femoral L-neck and every muscle tying leg to pelvis',
  },
  full_leg_single: {
    title: 'Full Single Leg (Thigh + Knee + Shin)',
    subtitle: 'One leg pelvis-to-foot: see how thigh and lower-leg muscles interlock across the knee',
  },
  arm_single: {
    title: 'Arm: Upper Arm & Forearm',
    subtitle: 'One full arm close-up — every head, flexor, and extensor added individually',
  },
  hand_single: {
    title: 'Hand Close-Up (Forearm → Hand)',
    subtitle: 'Single hand with radius & ulna anchors: wrist joint, carpals/metacarpals, phalanges, interossei, thenar & hypothenar',
  },
  lower_leg_single: {
    title: 'Lower Leg, Knee & Foot',
    subtitle: 'One lower leg close-up: knee hinge, soleus, calf heart, Achilles, shin & foot',
  },
  foot_single: {
    title: 'Foot Close-Up (Shin → Foot)',
    subtitle: 'Single foot with tibia & fibula anchors: ankle mortise, heel & arch wedge, toes, dorsal pad, inner arch & sole',
  },
  head_neck: {
    title: 'Head & Neck',
    subtitle: 'From cranium and mandible through cervical column and SCM to chewing & facial muscles',
  },
};

export const STEP_ITEMS_EN: Record<string, StepEnText> = {
  ...STEP_ITEMS_EN_BODY,
  ...STEP_ITEMS_EN_LIMBS,
};

export function getLocalizedModule(mod: BodyPartModule, lang: Lang): BodyPartModule {
  if (lang === 'ru') return mod;
  const en = STEP_MODULES_EN[mod.id];
  if (!en) return mod;
  return {
    ...mod,
    title: en.title,
    subtitle: en.subtitle,
  };
}

export function getLocalizedStep(step: BuildStep, lang: Lang): BuildStep {
  if (lang === 'ru') return step;
  const en = STEP_ITEMS_EN[step.id];
  if (!en) return step;
  return {
    ...step,
    shortTitle: en.shortTitle,
    titleRu: en.title,
    attachment: en.attachment,
    functionDesc: en.functionDesc,
    howToDraw: en.howToDraw,
    watchOut: en.watchOut,
  };
}
