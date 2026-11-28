import type { Lang } from './LanguageContext';
import type { OrganBuildStep, OrganPartInfo } from '../data/organsStepData';
import { ORGAN_PART_INFO } from '../data/organsStepData';

export const ORGAN_PARTS_EN: Record<string, string> = {
  // Vessels
  'thoracic-aorta': 'Thoracic Aorta',
  'abdominal-aorta': 'Abdominal Aorta',
  'inferior-vena-cava': 'Inferior Vena Cava',
  'brachiocephalic-trunk': 'Brachiocephalic Trunk',
  'brachiocephalic-veins': 'Brachiocephalic Veins',
  'carotid-arteries': 'Carotid Arteries',
  'jugular-veins': 'Jugular Veins',
  'subclavian-arteries': 'Subclavian Arteries',
  'subclavian-veins': 'Subclavian Veins',
  'common-iliac-arteries': 'Common Iliac Arteries',
  'common-iliac-veins': 'Common Iliac Veins',
  'external-iliac-arteries': 'External Iliac Arteries',
  'external-iliac-veins': 'External Iliac Veins',
  'internal-iliac-arteries': 'Internal Iliac Arteries',
  'internal-iliac-veins': 'Internal Iliac Veins',
  'celiac-trunk': 'Celiac Trunk',
  'superior-mesenteric-artery': 'Superior Mesenteric Artery',
  'inferior-mesenteric-artery': 'Inferior Mesenteric Artery',
  'renal-veins': 'Renal Veins',
  'portal-vein': 'Hepatic Portal Vein',

  // Kidneys & Bladder
  'right-kidney': 'Right Kidney',
  'left-kidney': 'Left Kidney',
  'right-ureter': 'Right Ureter',
  'left-ureter': 'Left Ureter',
  'right-renal-artery': 'Right Renal Artery',
  'left-renal-artery': 'Left Renal Artery',
  'urinary-bladder': 'Urinary Bladder',
  urethra: 'Urethra',
  prostate: 'Prostate Gland',
  'right-seminal-vesicle': 'Right Seminal Vesicle',
  'left-seminal-vesicle': 'Left Seminal Vesicle',

  // Trachea & Lungs
  FMA7394: 'Trachea',
  FMA26661: 'Right Bronchial Tree',
  FMA26662: 'Left Bronchial Tree',
  FMA7338: 'Right Lung (Apex)',
  FMA7339: 'Right Lung (Superior-Posterior)',
  FMA7359: 'Right Lung (Superior-Anterior)',
  FMA7361: 'Right Lung (Middle Lobe)',
  FMA7360: 'Right Lung (Middle Medial)',
  FMA7366: 'Right Lung (Inferior-Superior)',
  FMA7364: 'Right Lung (Inferior-Anterior)',
  FMA7363: 'Right Lung (Inferior-Lateral)',
  FMA7362: 'Right Lung (Inferior-Posterior)',
  FMA7372: 'Left Lung (Apex)',
  FMA7373: 'Left Lung (Superior-Anterior)',
  FMA7374: 'Left Lung (Lingula Superior)',
  FMA7375: 'Left Lung (Lingula Inferior)',
  FMA7376: 'Left Lung (Inferior-Superior)',
  FMA7378: 'Left Lung (Inferior-Anterior)',
  FMA7379: 'Left Lung (Inferior-Lateral)',
  FMA7380: 'Left Lung (Inferior-Posterior)',

  // Heart
  'right-atrium': 'Right Atrium',
  'left-atrium': 'Left Atrium',
  'ventricular-wall': 'Ventricular Wall (Myocardium)',
  'right-ventricle': 'Right Ventricle',
  'left-ventricle': 'Left Ventricle',
  'ascending-aorta': 'Ascending Aorta',
  'aortic-arch': 'Aortic Arch',
  'pulmonary-trunk': 'Pulmonary Trunk',
  'superior-vena-cava': 'Superior Vena Cava',
  'left-coronary': 'Left Coronary Artery',
  'right-coronary': 'Right Coronary Artery',

  // Upper Abdomen
  pancreas: 'Pancreas',
  spleen: 'Spleen',
  'splenic-artery': 'Splenic Artery',
  esophagus: 'Esophagus',
  stomach: 'Stomach',
  duodenum: 'Duodenum',
  'left-gastric-artery': 'Left Gastric Artery',
  'common-hepatic-artery': 'Common Hepatic Artery',
  liver: 'Liver',
  gallbladder: 'Gallbladder',
  portal: 'Portal Vein (Intrahepatic)',
  'hepatic-veins': 'Hepatic Veins',
  artery: 'Hepatic Artery',
  biliary: 'Hepatic Bile Ducts',
  cystic: 'Cystic Duct',

  // Intestines
  appendix: 'Appendix (Vermiform Appendix)',
  'ascending-colon': 'Ascending Colon',
  'transverse-colon': 'Transverse Colon',
  'descending-colon': 'Descending Colon',
  rectum: 'Rectum',
  'mesocolic-taenia': 'Mesocolic Taenia',
  'omental-taenia': 'Omental Taenia',
  'free-taenia': 'Free Taenia',
  jejunum: 'Jejunum (Upper Small Intestine)',
  ileum: 'Ileum (Lower Small Intestine)',
};

export interface OrganStepEnText {
  shortTitle: string;
  title: string;
  attachment: string;
  functionDesc: string;
  projection: string;
  woundNote: string;
}

export const ORGAN_STEPS_EN: Record<string, OrganStepEnText> = {
  org_skeleton: {
    shortTitle: 'Frame: Ribs, Spine & Pelvis',
    title: 'Step 1: Bony Shield & Organ Support Frame',
    attachment:
      'Organs do not float in empty space: from above they sit beneath the ribcage dome and diaphragm (around the 5th–6th rib), from behind the spine supports them, and from below the pelvic bowl cradles them.',
    functionDesc:
      'Provides rigid armor for the heart, lungs, and upper liver. Between the lower costal arch and the iliac crest lies the only large soft anterior zone without bone — the abdomen!',
    projection:
      'The xiphoid process of the sternum (below the chest cleft) marks the top of the abdomen; the navel aligns horizontally with lumbar vertebrae L3–L4.',
    woundNote:
      'Any strike above the 10th rib line meets the bony ribcage (protecting lungs, heart, liver); the anterior abdomen is exposed mainly from the costal arch/navel down to the pubic bone.',
  },
  org_vessels: {
    shortTitle: 'Aorta & Vena Cava (Along Spine)',
    title: 'Step 2: Great Trunk Vessels (Aorta & Vena Cava)',
    attachment:
      'The abdominal aorta (slightly left-anterior) and inferior vena cava (right-anterior) hug the front of the lumbar vertebral bodies directly, bifurcating near the navel into the iliac vessels for both legs.',
    functionDesc:
      'The body’s main blood highway: branches fan out directly into the kidneys, liver, stomach, intestines, and femoral arteries of the legs.',
    projection:
      'Runs deeply straight down the posterior midline of the torso; the bifurcation into common iliac vessels sits just below the navel (L4 level).',
    woundNote:
      'The deepest and most critical abdominal target: deep penetrating midline wounds near the navel or groin risk severing the aorta, vena cava, or iliac vessels.',
  },
  org_kidneys: {
    shortTitle: 'Kidneys & Ureters (Posterior Lumbar)',
    title: 'Step 3: Kidneys & Ureters (Retroperitoneal Space)',
    attachment:
      'Positioned HIGH in the back against the lumbar muscles flanking the spine, partially shielded by the lower 11th–12th ribs. The RIGHT kidney sits slightly LOWER than the left because the liver presses down on it.',
    functionDesc:
      'Filter blood continuously and carry urine downward through two thin ureter tubes into the pelvic bladder.',
    projection:
      'Do not look for kidneys on the front belly — their landmark is on the back, in the soft lumbar angles just beneath the lowest ribs on either side of the spine.',
    woundNote:
      'A flank or lower-back stab just below the 12th rib strikes the kidneys first (rather than the intestines!).',
  },
  org_bladder: {
    shortTitle: 'Bladder (Behind Pubic Bone)',
    title: 'Step 4: Urinary Bladder & Pelvic Cavity',
    attachment:
      'Tucked directly behind the pubic symphysis (the lowest front bridge of the pelvis) resting on the pelvic floor.',
    functionDesc:
      'Collects urine draining from both ureters and stores it sheltered inside the bony pelvic ring.',
    projection:
      'When empty, it stays almost completely hidden behind the pubic bone; when full, it rises slightly into the lowest midline of the abdomen.',
    woundNote:
      'Shielded by the anterior pelvic bone; immediately behind it, pressed against the sacrum, sits the rectum.',
  },
  org_trachea: {
    shortTitle: 'Trachea & Bronchi (Airway Tree)',
    title: 'Step 5: Trachea & Main Bronchi',
    attachment:
      'The cartilaginous trachea descends along the midline of the neck directly behind the jugular notch and splits into the right and left main bronchi behind the upper sternum.',
    functionDesc:
      'Conducts air from the throat into both lungs, forming a semi-rigid central airway scaffold inside the thorax.',
    projection:
      'The upper trachea is palpable and visible as a faint vertical column at the front center of the neck above the clavicles (below the Adam’s apple).',
    woundNote:
      'Runs directly in front of the esophagus — anterior midline neck trauma hits the trachea first.',
  },
  org_heart: {
    shortTitle: 'Heart & Great Vessels',
    title: 'Step 6: Heart (Between Lungs, Tilted Left)',
    attachment:
      'Suspended by the great vessels (aortic arch, vena cava, pulmonary trunk) directly behind the body of the sternum, resting its bottom surface on the diaphragm.',
    functionDesc:
      'A fist-sized four-chamber pump; roughly two-thirds of its mass lies to the LEFT of the midline, with the apex pointing downward and left toward the 5th intercostal space.',
    projection:
      'Common movie myth: the heart is NOT high up near the left shoulder — it sits nearly central behind the sternum, shifted only modestly left around mid-pectoral level.',
    woundNote:
      'Protected anteriorly by the flat sternum and the costal cartilages of ribs 3–6.',
  },
  org_lungs: {
    shortTitle: 'Lungs (Right 3 Lobes, Left 2 Lobes)',
    title: 'Step 7: Lungs (Filling the Thoracic Cavity)',
    attachment:
      'Hung from the bronchi on either side of the heart; their apices actually rise ABOVE the clavicles into the base of the neck, while their concave bases rest on the diaphragm dome.',
    functionDesc:
      'The left lung is slightly narrower due to the cardiac notch yielding room to the heart. Inferiorly, the lungs do NOT reach the bottom costal margin.',
    projection:
      'Extends from just above the clavicles down to roughly the 6th rib in front and 10th rib in back. Beneath the lower ribs sit the liver and stomach instead.',
    woundNote:
      'Deep penetrating trauma between ribs (or even just above the clavicle!) pierces the pleura and collapses or punctures the lung.',
  },
  org_pancreas_spleen: {
    shortTitle: 'Pancreas & Spleen (Behind Stomach)',
    title: 'Step 8: Pancreas & Spleen',
    attachment:
      'The pancreas lies horizontally across the spine (its head tucked right inside the C-loop of the duodenum, tail reaching left to the spleen). The spleen hugs ribs 9–11 on the FAR LEFT flank.',
    functionDesc:
      'The pancreas secretes digestive enzymes and insulin; the spleen is a dense, dark-purple blood-filtering organ tucked under the left lower ribs.',
    projection:
      'Pancreas: across the upper belly halfway between sternum and navel (hidden behind the stomach). Spleen: beneath the left 9th–11th ribs laterally.',
    woundNote:
      'Heavy impact or trauma to the lower left ribcage (ribs 9–11) very frequently ruptures the spleen, which bleeds heavily.',
  },
  org_stomach: {
    shortTitle: 'Esophagus, Stomach & Duodenum',
    title: 'Step 9: Esophagus, Stomach & Duodenum',
    attachment:
      'The esophagus runs behind the trachea in front of the spine, pierces the diaphragm, and opens into the J-shaped stomach (under the left diaphragm, tucked beneath the left costal arch and liver edge). On the right it curves into the C-shaped duodenum wrapping the pancreas head.',
    functionDesc:
      'Churns food mechanically and with acid before releasing it in portions into the small intestine.',
    projection:
      'Sits HIGHER than most people assume — tucked right under the left costal margin (the epigastric hollow), NOT down near the belly button!',
    woundNote:
      'A strike or stab to the upper central/left abdomen just under the ribs hits the stomach and left lobe of the liver.',
  },
  org_liver: {
    shortTitle: 'Liver & Gallbladder (Under Right Ribs)',
    title: 'Step 10: Liver & Gallbladder',
    attachment:
      'A massive dense wedge suspended directly under the right diaphragm dome (mostly hidden under the right ribs!), with its sharp left tip crossing the midline over part of the stomach. Beneath its underside hangs the green gallbladder.',
    functionDesc:
      'The largest internal gland (~1.5 kg): filters nutrient-rich blood arriving from the gut via the portal vein and produces bile.',
    projection:
      'Fills the entire upper right quadrant under the ribs (from the 5th rib down to the lower right costal margin, plus across the epigastric notch).',
    woundNote:
      'One of the heaviest and most vascular organs: a blow under the right ribs or an oblique upper-right abdominal cut almost always strikes the liver.',
  },
  org_small_intestine: {
    shortTitle: 'Small Intestine (From Duodenum, Mid-Belly)',
    title: 'Step 11: Small Intestine — Jejunum & Ileum',
    attachment:
      'Continues directly from the duodenum: long coiled loops tethered posteriorly to the spine by the mesentery, packed centrally right behind the abdominal wall before joining the colon in the lower right.',
    functionDesc:
      'The main digestion and absorption engine (~5–6 m in life): the jejunum occupies mostly the upper-left/mid coils and the ileum the lower-right coils.',
    projection:
      'Fills the entire soft central abdomen around the navel and downward toward the pubic region.',
    woundNote:
      'The first visceral mass immediately behind the anterior abdominal muscles around and below the navel: deep central belly wounds encounter small-bowel loops first.',
  },
  org_colon: {
    shortTitle: 'Colon & Appendix (Outer Frame)',
    title: 'Step 12: Large Intestine, Appendix & Rectum',
    attachment:
      'Receives flow from the ileum in the RIGHT iliac fossa (where the appendix hangs below) and frames the entire small intestine in an inverted-U arch: up to the liver, across under the stomach to the spleen, and down the left flank into the pelvic rectum.',
    functionDesc:
      'Absorbs water and compacts waste; longitudinal muscle bands (taeniae) gather the wall into characteristic segmented pouches (haustra).',
    projection:
      'Frames the abdomen along both flanks and just above the navel. Lower-right flank holds the cecum and appendix; lower-left holds the sigmoid colon.',
    woundNote:
      'A lateral penetrating wound to the soft flank above the iliac crest (left or right) almost always compromises the ascending or descending colon.',
  },
};

export function getOrganPartTitle(meshName: string, lang: Lang): string {
  if (lang === 'en') {
    return ORGAN_PARTS_EN[meshName] ?? meshName;
  }
  const info: OrganPartInfo | undefined = ORGAN_PART_INFO[meshName];
  return info?.titleRu ?? meshName;
}

export function getLocalizedOrganStep(
  step: OrganBuildStep,
  lang: Lang,
): OrganBuildStep & { title: string } {
  if (lang === 'ru') {
    return { ...step, title: step.titleRu };
  }
  const en = ORGAN_STEPS_EN[step.id];
  if (!en) {
    return { ...step, title: step.titleRu };
  }
  return {
    ...step,
    shortTitle: en.shortTitle,
    title: en.title,
    titleRu: en.title,
    attachment: en.attachment,
    functionDesc: en.functionDesc,
    projection: en.projection,
    woundNote: en.woundNote,
  };
}
