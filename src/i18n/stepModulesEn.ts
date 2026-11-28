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
    subtitle: '14 inside-out steps: spine and transversus through deep obliques/serratus/pec minor to abs, pecs, trapezius & deltoid',
  },
  back_shoulders: {
    title: 'Back & Shoulder Blades',
    subtitle: '16 inside-out steps: erectors and deep scapular/gluteal layers before obliques, lats, trapezius & gluteus maximus',
  },
  pelvis_thigh: {
    title: 'Pelvis & Thigh (Hip Anchor)',
    subtitle: '20 inside-out steps: deep rotators, gluteus minimus & deep adductors before superficial hip & thigh layers',
  },
  full_leg_single: {
    title: 'Full Single Leg (Thigh + Knee + Shin)',
    subtitle: '31 inside-out steps pelvis-to-foot: every deep layer on hip, thigh, shin & foot shown before outer muscles cover it',
  },
  arm_single: {
    title: 'Arm: Upper Arm & Forearm',
    subtitle: '24 inside-out steps: supinator, pronator quadratus, deep flexors/extensors & hand interossei shown before outer layers',
  },
  hand_single: {
    title: 'Hand Close-Up (Forearm → Hand)',
    subtitle: 'Forearm + hand linked (14 inside-out steps): bones, pronator quadratus, deep/mid/outer flexors & extensors, deep palm & pads',
  },
  lower_leg_single: {
    title: 'Lower Leg, Knee & Foot',
    subtitle: '17 inside-out steps: popliteus & tibialis posterior, soleus, calf, deep extensors/fibularis & 5-layer foot',
  },
  foot_single: {
    title: 'Foot Close-Up (Shin → Foot)',
    subtitle: 'Shin + foot linked (15 inside-out steps): bones, deep posterior/soleus/calf, anterior & fibularis layers, 5-layer foot',
  },
  head_neck: {
    title: 'Head & Neck',
    subtitle: '15 inside-out steps: scalenes before splenius, deep buccinator before masseter, and facial layers',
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
