export interface RawAnatomyItem {
  id: string;
  name: string;
  group: string;
  subgroup?: string;
}

export const skeletonMetaById: Record<string, RawAnatomyItem> = {
  "frontal-bone": {
    "id": "frontal-bone",
    "name": "Frontal bone",
    "group": "Skull",
    "subgroup": "Cranial bones"
  },
  "right-parietal-bone": {
    "id": "right-parietal-bone",
    "name": "Right parietal bone",
    "group": "Skull",
    "subgroup": "Cranial bones"
  },
  "left-parietal-bone": {
    "id": "left-parietal-bone",
    "name": "Left parietal bone",
    "group": "Skull",
    "subgroup": "Cranial bones"
  },
  "occipital-bone": {
    "id": "occipital-bone",
    "name": "Occipital bone",
    "group": "Skull",
    "subgroup": "Cranial bones"
  },
  "right-temporal-bone": {
    "id": "right-temporal-bone",
    "name": "Right temporal bone",
    "group": "Skull",
    "subgroup": "Cranial bones"
  },
  "left-temporal-bone": {
    "id": "left-temporal-bone",
    "name": "Left temporal bone",
    "group": "Skull",
    "subgroup": "Cranial bones"
  },
  "sphenoid-bone": {
    "id": "sphenoid-bone",
    "name": "Sphenoid bone",
    "group": "Skull",
    "subgroup": "Cranial bones"
  },
  "ethmoid-bone": {
    "id": "ethmoid-bone",
    "name": "Ethmoid bone",
    "group": "Skull",
    "subgroup": "Cranial bones"
  },
  "right-nasal-bone": {
    "id": "right-nasal-bone",
    "name": "Right nasal bone",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "right-lacrimal-bone": {
    "id": "right-lacrimal-bone",
    "name": "Right lacrimal bone",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "right-zygomatic-bone": {
    "id": "right-zygomatic-bone",
    "name": "Right zygomatic bone",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "right-maxilla": {
    "id": "right-maxilla",
    "name": "Right maxilla",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "right-palatine-bone": {
    "id": "right-palatine-bone",
    "name": "Right palatine bone",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "right-inferior-nasal-concha": {
    "id": "right-inferior-nasal-concha",
    "name": "Right inferior nasal concha",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "left-nasal-bone": {
    "id": "left-nasal-bone",
    "name": "Left nasal bone",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "left-lacrimal-bone": {
    "id": "left-lacrimal-bone",
    "name": "Left lacrimal bone",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "left-zygomatic-bone": {
    "id": "left-zygomatic-bone",
    "name": "Left zygomatic bone",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "left-maxilla": {
    "id": "left-maxilla",
    "name": "Left maxilla",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "left-palatine-bone": {
    "id": "left-palatine-bone",
    "name": "Left palatine bone",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "left-inferior-nasal-concha": {
    "id": "left-inferior-nasal-concha",
    "name": "Left inferior nasal concha",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "vomer": {
    "id": "vomer",
    "name": "Vomer",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "mandible": {
    "id": "mandible",
    "name": "Mandible",
    "group": "Skull",
    "subgroup": "Facial bones"
  },
  "hyoid-bone": {
    "id": "hyoid-bone",
    "name": "Hyoid bone",
    "group": "Skull"
  },
  "atlas-c1": {
    "id": "atlas-c1",
    "name": "Atlas (C1)",
    "group": "Vertebral column",
    "subgroup": "Cervical vertebrae"
  },
  "axis-c2": {
    "id": "axis-c2",
    "name": "Axis (C2)",
    "group": "Vertebral column",
    "subgroup": "Cervical vertebrae"
  },
  "third-cervical-vertebra-c3": {
    "id": "third-cervical-vertebra-c3",
    "name": "Third cervical vertebra (C3)",
    "group": "Vertebral column",
    "subgroup": "Cervical vertebrae"
  },
  "fourth-cervical-vertebra-c4": {
    "id": "fourth-cervical-vertebra-c4",
    "name": "Fourth cervical vertebra (C4)",
    "group": "Vertebral column",
    "subgroup": "Cervical vertebrae"
  },
  "fifth-cervical-vertebra-c5": {
    "id": "fifth-cervical-vertebra-c5",
    "name": "Fifth cervical vertebra (C5)",
    "group": "Vertebral column",
    "subgroup": "Cervical vertebrae"
  },
  "sixth-cervical-vertebra-c6": {
    "id": "sixth-cervical-vertebra-c6",
    "name": "Sixth cervical vertebra (C6)",
    "group": "Vertebral column",
    "subgroup": "Cervical vertebrae"
  },
  "seventh-cervical-vertebra-c7": {
    "id": "seventh-cervical-vertebra-c7",
    "name": "Seventh cervical vertebra (C7)",
    "group": "Vertebral column",
    "subgroup": "Cervical vertebrae"
  },
  "first-thoracic-vertebra-t1": {
    "id": "first-thoracic-vertebra-t1",
    "name": "First thoracic vertebra (T1)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "second-thoracic-vertebra-t2": {
    "id": "second-thoracic-vertebra-t2",
    "name": "Second thoracic vertebra (T2)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "third-thoracic-vertebra-t3": {
    "id": "third-thoracic-vertebra-t3",
    "name": "Third thoracic vertebra (T3)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "fourth-thoracic-vertebra-t4": {
    "id": "fourth-thoracic-vertebra-t4",
    "name": "Fourth thoracic vertebra (T4)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "fifth-thoracic-vertebra-t5": {
    "id": "fifth-thoracic-vertebra-t5",
    "name": "Fifth thoracic vertebra (T5)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "sixth-thoracic-vertebra-t6": {
    "id": "sixth-thoracic-vertebra-t6",
    "name": "Sixth thoracic vertebra (T6)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "seventh-thoracic-vertebra-t7": {
    "id": "seventh-thoracic-vertebra-t7",
    "name": "Seventh thoracic vertebra (T7)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "eighth-thoracic-vertebra-t8": {
    "id": "eighth-thoracic-vertebra-t8",
    "name": "Eighth thoracic vertebra (T8)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "ninth-thoracic-vertebra-t9": {
    "id": "ninth-thoracic-vertebra-t9",
    "name": "Ninth thoracic vertebra (T9)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "tenth-thoracic-vertebra-t10": {
    "id": "tenth-thoracic-vertebra-t10",
    "name": "Tenth thoracic vertebra (T10)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "eleventh-thoracic-vertebra-t11": {
    "id": "eleventh-thoracic-vertebra-t11",
    "name": "Eleventh thoracic vertebra (T11)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "twelfth-thoracic-vertebra-t12": {
    "id": "twelfth-thoracic-vertebra-t12",
    "name": "Twelfth thoracic vertebra (T12)",
    "group": "Vertebral column",
    "subgroup": "Thoracic vertebrae"
  },
  "first-lumbar-vertebra-l1": {
    "id": "first-lumbar-vertebra-l1",
    "name": "First lumbar vertebra (L1)",
    "group": "Vertebral column",
    "subgroup": "Lumbar vertebrae"
  },
  "second-lumbar-vertebra-l2": {
    "id": "second-lumbar-vertebra-l2",
    "name": "Second lumbar vertebra (L2)",
    "group": "Vertebral column",
    "subgroup": "Lumbar vertebrae"
  },
  "third-lumbar-vertebra-l3": {
    "id": "third-lumbar-vertebra-l3",
    "name": "Third lumbar vertebra (L3)",
    "group": "Vertebral column",
    "subgroup": "Lumbar vertebrae"
  },
  "fourth-lumbar-vertebra-l4": {
    "id": "fourth-lumbar-vertebra-l4",
    "name": "Fourth lumbar vertebra (L4)",
    "group": "Vertebral column",
    "subgroup": "Lumbar vertebrae"
  },
  "fifth-lumbar-vertebra-l5": {
    "id": "fifth-lumbar-vertebra-l5",
    "name": "Fifth lumbar vertebra (L5)",
    "group": "Vertebral column",
    "subgroup": "Lumbar vertebrae"
  },
  "sacrum": {
    "id": "sacrum",
    "name": "Sacrum",
    "group": "Vertebral column"
  },
  "intervertebral-disc-c2-c3": {
    "id": "intervertebral-disc-c2-c3",
    "name": "Intervertebral disc C2–C3",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-c3-c4": {
    "id": "intervertebral-disc-c3-c4",
    "name": "Intervertebral disc C3–C4",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-c4-c5": {
    "id": "intervertebral-disc-c4-c5",
    "name": "Intervertebral disc C4–C5",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-c5-c6": {
    "id": "intervertebral-disc-c5-c6",
    "name": "Intervertebral disc C5–C6",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-c6-c7": {
    "id": "intervertebral-disc-c6-c7",
    "name": "Intervertebral disc C6–C7",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-c7-t1": {
    "id": "intervertebral-disc-c7-t1",
    "name": "Intervertebral disc C7–T1",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t1-t2": {
    "id": "intervertebral-disc-t1-t2",
    "name": "Intervertebral disc T1–T2",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t2-t3": {
    "id": "intervertebral-disc-t2-t3",
    "name": "Intervertebral disc T2–T3",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t3-t4": {
    "id": "intervertebral-disc-t3-t4",
    "name": "Intervertebral disc T3–T4",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t4-t5": {
    "id": "intervertebral-disc-t4-t5",
    "name": "Intervertebral disc T4–T5",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t5-t6": {
    "id": "intervertebral-disc-t5-t6",
    "name": "Intervertebral disc T5–T6",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t6-t7": {
    "id": "intervertebral-disc-t6-t7",
    "name": "Intervertebral disc T6–T7",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t7-t8": {
    "id": "intervertebral-disc-t7-t8",
    "name": "Intervertebral disc T7–T8",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t8-t9": {
    "id": "intervertebral-disc-t8-t9",
    "name": "Intervertebral disc T8–T9",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t9-t10": {
    "id": "intervertebral-disc-t9-t10",
    "name": "Intervertebral disc T9–T10",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t10-t11": {
    "id": "intervertebral-disc-t10-t11",
    "name": "Intervertebral disc T10–T11",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t11-t12": {
    "id": "intervertebral-disc-t11-t12",
    "name": "Intervertebral disc T11–T12",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-t12-l1": {
    "id": "intervertebral-disc-t12-l1",
    "name": "Intervertebral disc T12–L1",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-l1-l2": {
    "id": "intervertebral-disc-l1-l2",
    "name": "Intervertebral disc L1–L2",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-l2-l3": {
    "id": "intervertebral-disc-l2-l3",
    "name": "Intervertebral disc L2–L3",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-l3-l4": {
    "id": "intervertebral-disc-l3-l4",
    "name": "Intervertebral disc L3–L4",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-l4-l5": {
    "id": "intervertebral-disc-l4-l5",
    "name": "Intervertebral disc L4–L5",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "intervertebral-disc-l5-s1": {
    "id": "intervertebral-disc-l5-s1",
    "name": "Intervertebral disc L5–S1",
    "group": "Vertebral column",
    "subgroup": "Intervertebral discs"
  },
  "manubrium-of-sternum": {
    "id": "manubrium-of-sternum",
    "name": "Manubrium of sternum",
    "group": "Thorax",
    "subgroup": "Sternum"
  },
  "body-of-sternum": {
    "id": "body-of-sternum",
    "name": "Body of sternum",
    "group": "Thorax",
    "subgroup": "Sternum"
  },
  "xiphoid-process": {
    "id": "xiphoid-process",
    "name": "Xiphoid process",
    "group": "Thorax",
    "subgroup": "Sternum"
  },
  "right-first-rib": {
    "id": "right-first-rib",
    "name": "Right first rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-second-rib": {
    "id": "right-second-rib",
    "name": "Right second rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-third-rib": {
    "id": "right-third-rib",
    "name": "Right third rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-fourth-rib": {
    "id": "right-fourth-rib",
    "name": "Right fourth rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-fifth-rib": {
    "id": "right-fifth-rib",
    "name": "Right fifth rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-sixth-rib": {
    "id": "right-sixth-rib",
    "name": "Right sixth rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-seventh-rib": {
    "id": "right-seventh-rib",
    "name": "Right seventh rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-eighth-rib": {
    "id": "right-eighth-rib",
    "name": "Right eighth rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-ninth-rib": {
    "id": "right-ninth-rib",
    "name": "Right ninth rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-tenth-rib": {
    "id": "right-tenth-rib",
    "name": "Right tenth rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-eleventh-rib": {
    "id": "right-eleventh-rib",
    "name": "Right eleventh rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "right-twelfth-rib": {
    "id": "right-twelfth-rib",
    "name": "Right twelfth rib",
    "group": "Thorax",
    "subgroup": "Right ribs"
  },
  "left-first-rib": {
    "id": "left-first-rib",
    "name": "Left first rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-second-rib": {
    "id": "left-second-rib",
    "name": "Left second rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-third-rib": {
    "id": "left-third-rib",
    "name": "Left third rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-fourth-rib": {
    "id": "left-fourth-rib",
    "name": "Left fourth rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-fifth-rib": {
    "id": "left-fifth-rib",
    "name": "Left fifth rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-sixth-rib": {
    "id": "left-sixth-rib",
    "name": "Left sixth rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-seventh-rib": {
    "id": "left-seventh-rib",
    "name": "Left seventh rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-eighth-rib": {
    "id": "left-eighth-rib",
    "name": "Left eighth rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-ninth-rib": {
    "id": "left-ninth-rib",
    "name": "Left ninth rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-tenth-rib": {
    "id": "left-tenth-rib",
    "name": "Left tenth rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-eleventh-rib": {
    "id": "left-eleventh-rib",
    "name": "Left eleventh rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "left-twelfth-rib": {
    "id": "left-twelfth-rib",
    "name": "Left twelfth rib",
    "group": "Thorax",
    "subgroup": "Left ribs"
  },
  "right-first-costal-cartilage": {
    "id": "right-first-costal-cartilage",
    "name": "Right first costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "right-second-costal-cartilage": {
    "id": "right-second-costal-cartilage",
    "name": "Right second costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "right-third-costal-cartilage": {
    "id": "right-third-costal-cartilage",
    "name": "Right third costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "right-fourth-costal-cartilage": {
    "id": "right-fourth-costal-cartilage",
    "name": "Right fourth costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "right-fifth-costal-cartilage": {
    "id": "right-fifth-costal-cartilage",
    "name": "Right fifth costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "right-sixth-costal-cartilage": {
    "id": "right-sixth-costal-cartilage",
    "name": "Right sixth costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "right-seventh-costal-cartilage": {
    "id": "right-seventh-costal-cartilage",
    "name": "Right seventh costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "right-lower-costal-cartilages": {
    "id": "right-lower-costal-cartilages",
    "name": "Right lower costal cartilages",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "left-first-costal-cartilage": {
    "id": "left-first-costal-cartilage",
    "name": "Left first costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "left-second-costal-cartilage": {
    "id": "left-second-costal-cartilage",
    "name": "Left second costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "left-third-costal-cartilage": {
    "id": "left-third-costal-cartilage",
    "name": "Left third costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "left-fourth-costal-cartilage": {
    "id": "left-fourth-costal-cartilage",
    "name": "Left fourth costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "left-fifth-costal-cartilage": {
    "id": "left-fifth-costal-cartilage",
    "name": "Left fifth costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "left-sixth-costal-cartilage": {
    "id": "left-sixth-costal-cartilage",
    "name": "Left sixth costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "left-seventh-costal-cartilage": {
    "id": "left-seventh-costal-cartilage",
    "name": "Left seventh costal cartilage",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "left-lower-costal-cartilages": {
    "id": "left-lower-costal-cartilages",
    "name": "Left lower costal cartilages",
    "group": "Thorax",
    "subgroup": "Costal cartilages"
  },
  "right-clavicle": {
    "id": "right-clavicle",
    "name": "Right clavicle",
    "group": "Right upper limb",
    "subgroup": "Shoulder girdle"
  },
  "right-scapula": {
    "id": "right-scapula",
    "name": "Right scapula",
    "group": "Right upper limb",
    "subgroup": "Shoulder girdle"
  },
  "right-humerus": {
    "id": "right-humerus",
    "name": "Right humerus",
    "group": "Right upper limb",
    "subgroup": "Arm and forearm"
  },
  "right-radius": {
    "id": "right-radius",
    "name": "Right radius",
    "group": "Right upper limb",
    "subgroup": "Arm and forearm"
  },
  "right-ulna": {
    "id": "right-ulna",
    "name": "Right ulna",
    "group": "Right upper limb",
    "subgroup": "Arm and forearm"
  },
  "right-scaphoid": {
    "id": "right-scaphoid",
    "name": "Right scaphoid",
    "group": "Right upper limb",
    "subgroup": "Carpal bones"
  },
  "right-lunate": {
    "id": "right-lunate",
    "name": "Right lunate",
    "group": "Right upper limb",
    "subgroup": "Carpal bones"
  },
  "right-triquetral": {
    "id": "right-triquetral",
    "name": "Right triquetral",
    "group": "Right upper limb",
    "subgroup": "Carpal bones"
  },
  "right-pisiform": {
    "id": "right-pisiform",
    "name": "Right pisiform",
    "group": "Right upper limb",
    "subgroup": "Carpal bones"
  },
  "right-trapezium": {
    "id": "right-trapezium",
    "name": "Right trapezium",
    "group": "Right upper limb",
    "subgroup": "Carpal bones"
  },
  "right-trapezoid": {
    "id": "right-trapezoid",
    "name": "Right trapezoid",
    "group": "Right upper limb",
    "subgroup": "Carpal bones"
  },
  "right-capitate": {
    "id": "right-capitate",
    "name": "Right capitate",
    "group": "Right upper limb",
    "subgroup": "Carpal bones"
  },
  "right-hamate": {
    "id": "right-hamate",
    "name": "Right hamate",
    "group": "Right upper limb",
    "subgroup": "Carpal bones"
  },
  "right-first-metacarpal-bone": {
    "id": "right-first-metacarpal-bone",
    "name": "Right first metacarpal bone",
    "group": "Right upper limb",
    "subgroup": "Metacarpal bones"
  },
  "right-second-metacarpal-bone": {
    "id": "right-second-metacarpal-bone",
    "name": "Right second metacarpal bone",
    "group": "Right upper limb",
    "subgroup": "Metacarpal bones"
  },
  "right-third-metacarpal-bone": {
    "id": "right-third-metacarpal-bone",
    "name": "Right third metacarpal bone",
    "group": "Right upper limb",
    "subgroup": "Metacarpal bones"
  },
  "right-fourth-metacarpal-bone": {
    "id": "right-fourth-metacarpal-bone",
    "name": "Right fourth metacarpal bone",
    "group": "Right upper limb",
    "subgroup": "Metacarpal bones"
  },
  "right-fifth-metacarpal-bone": {
    "id": "right-fifth-metacarpal-bone",
    "name": "Right fifth metacarpal bone",
    "group": "Right upper limb",
    "subgroup": "Metacarpal bones"
  },
  "right-thumb-proximal-phalanx": {
    "id": "right-thumb-proximal-phalanx",
    "name": "Right thumb, proximal phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-index-finger-proximal-phalanx": {
    "id": "right-index-finger-proximal-phalanx",
    "name": "Right index finger, proximal phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-middle-finger-proximal-phalanx": {
    "id": "right-middle-finger-proximal-phalanx",
    "name": "Right middle finger, proximal phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-ring-finger-proximal-phalanx": {
    "id": "right-ring-finger-proximal-phalanx",
    "name": "Right ring finger, proximal phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-little-finger-proximal-phalanx": {
    "id": "right-little-finger-proximal-phalanx",
    "name": "Right little finger, proximal phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-index-finger-middle-phalanx": {
    "id": "right-index-finger-middle-phalanx",
    "name": "Right index finger, middle phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-middle-finger-middle-phalanx": {
    "id": "right-middle-finger-middle-phalanx",
    "name": "Right middle finger, middle phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-ring-finger-middle-phalanx": {
    "id": "right-ring-finger-middle-phalanx",
    "name": "Right ring finger, middle phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-little-finger-middle-phalanx": {
    "id": "right-little-finger-middle-phalanx",
    "name": "Right little finger, middle phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-thumb-distal-phalanx": {
    "id": "right-thumb-distal-phalanx",
    "name": "Right thumb, distal phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-index-finger-distal-phalanx": {
    "id": "right-index-finger-distal-phalanx",
    "name": "Right index finger, distal phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-middle-finger-distal-phalanx": {
    "id": "right-middle-finger-distal-phalanx",
    "name": "Right middle finger, distal phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-ring-finger-distal-phalanx": {
    "id": "right-ring-finger-distal-phalanx",
    "name": "Right ring finger, distal phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-little-finger-distal-phalanx": {
    "id": "right-little-finger-distal-phalanx",
    "name": "Right little finger, distal phalanx",
    "group": "Right upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-clavicle": {
    "id": "left-clavicle",
    "name": "Left clavicle",
    "group": "Left upper limb",
    "subgroup": "Shoulder girdle"
  },
  "left-scapula": {
    "id": "left-scapula",
    "name": "Left scapula",
    "group": "Left upper limb",
    "subgroup": "Shoulder girdle"
  },
  "left-humerus": {
    "id": "left-humerus",
    "name": "Left humerus",
    "group": "Left upper limb",
    "subgroup": "Arm and forearm"
  },
  "left-radius": {
    "id": "left-radius",
    "name": "Left radius",
    "group": "Left upper limb",
    "subgroup": "Arm and forearm"
  },
  "left-ulna": {
    "id": "left-ulna",
    "name": "Left ulna",
    "group": "Left upper limb",
    "subgroup": "Arm and forearm"
  },
  "left-scaphoid": {
    "id": "left-scaphoid",
    "name": "Left scaphoid",
    "group": "Left upper limb",
    "subgroup": "Carpal bones"
  },
  "left-lunate": {
    "id": "left-lunate",
    "name": "Left lunate",
    "group": "Left upper limb",
    "subgroup": "Carpal bones"
  },
  "left-triquetral": {
    "id": "left-triquetral",
    "name": "Left triquetral",
    "group": "Left upper limb",
    "subgroup": "Carpal bones"
  },
  "left-pisiform": {
    "id": "left-pisiform",
    "name": "Left pisiform",
    "group": "Left upper limb",
    "subgroup": "Carpal bones"
  },
  "left-trapezium": {
    "id": "left-trapezium",
    "name": "Left trapezium",
    "group": "Left upper limb",
    "subgroup": "Carpal bones"
  },
  "left-trapezoid": {
    "id": "left-trapezoid",
    "name": "Left trapezoid",
    "group": "Left upper limb",
    "subgroup": "Carpal bones"
  },
  "left-capitate": {
    "id": "left-capitate",
    "name": "Left capitate",
    "group": "Left upper limb",
    "subgroup": "Carpal bones"
  },
  "left-hamate": {
    "id": "left-hamate",
    "name": "Left hamate",
    "group": "Left upper limb",
    "subgroup": "Carpal bones"
  },
  "left-first-metacarpal-bone": {
    "id": "left-first-metacarpal-bone",
    "name": "Left first metacarpal bone",
    "group": "Left upper limb",
    "subgroup": "Metacarpal bones"
  },
  "left-second-metacarpal-bone": {
    "id": "left-second-metacarpal-bone",
    "name": "Left second metacarpal bone",
    "group": "Left upper limb",
    "subgroup": "Metacarpal bones"
  },
  "left-third-metacarpal-bone": {
    "id": "left-third-metacarpal-bone",
    "name": "Left third metacarpal bone",
    "group": "Left upper limb",
    "subgroup": "Metacarpal bones"
  },
  "left-fourth-metacarpal-bone": {
    "id": "left-fourth-metacarpal-bone",
    "name": "Left fourth metacarpal bone",
    "group": "Left upper limb",
    "subgroup": "Metacarpal bones"
  },
  "left-fifth-metacarpal-bone": {
    "id": "left-fifth-metacarpal-bone",
    "name": "Left fifth metacarpal bone",
    "group": "Left upper limb",
    "subgroup": "Metacarpal bones"
  },
  "left-thumb-proximal-phalanx": {
    "id": "left-thumb-proximal-phalanx",
    "name": "Left thumb, proximal phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-index-finger-proximal-phalanx": {
    "id": "left-index-finger-proximal-phalanx",
    "name": "Left index finger, proximal phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-middle-finger-proximal-phalanx": {
    "id": "left-middle-finger-proximal-phalanx",
    "name": "Left middle finger, proximal phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-ring-finger-proximal-phalanx": {
    "id": "left-ring-finger-proximal-phalanx",
    "name": "Left ring finger, proximal phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-little-finger-proximal-phalanx": {
    "id": "left-little-finger-proximal-phalanx",
    "name": "Left little finger, proximal phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-index-finger-middle-phalanx": {
    "id": "left-index-finger-middle-phalanx",
    "name": "Left index finger, middle phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-middle-finger-middle-phalanx": {
    "id": "left-middle-finger-middle-phalanx",
    "name": "Left middle finger, middle phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-ring-finger-middle-phalanx": {
    "id": "left-ring-finger-middle-phalanx",
    "name": "Left ring finger, middle phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-little-finger-middle-phalanx": {
    "id": "left-little-finger-middle-phalanx",
    "name": "Left little finger, middle phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-thumb-distal-phalanx": {
    "id": "left-thumb-distal-phalanx",
    "name": "Left thumb, distal phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-index-finger-distal-phalanx": {
    "id": "left-index-finger-distal-phalanx",
    "name": "Left index finger, distal phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-middle-finger-distal-phalanx": {
    "id": "left-middle-finger-distal-phalanx",
    "name": "Left middle finger, distal phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-ring-finger-distal-phalanx": {
    "id": "left-ring-finger-distal-phalanx",
    "name": "Left ring finger, distal phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "left-little-finger-distal-phalanx": {
    "id": "left-little-finger-distal-phalanx",
    "name": "Left little finger, distal phalanx",
    "group": "Left upper limb",
    "subgroup": "Phalanges of the hand"
  },
  "right-hip-bone": {
    "id": "right-hip-bone",
    "name": "Right hip bone",
    "group": "Pelvis"
  },
  "left-hip-bone": {
    "id": "left-hip-bone",
    "name": "Left hip bone",
    "group": "Pelvis"
  },
  "right-femur": {
    "id": "right-femur",
    "name": "Right femur",
    "group": "Right lower limb",
    "subgroup": "Thigh and leg"
  },
  "right-patella": {
    "id": "right-patella",
    "name": "Right patella",
    "group": "Right lower limb",
    "subgroup": "Thigh and leg"
  },
  "right-tibia": {
    "id": "right-tibia",
    "name": "Right tibia",
    "group": "Right lower limb",
    "subgroup": "Thigh and leg"
  },
  "right-fibula": {
    "id": "right-fibula",
    "name": "Right fibula",
    "group": "Right lower limb",
    "subgroup": "Thigh and leg"
  },
  "right-talus": {
    "id": "right-talus",
    "name": "Right talus",
    "group": "Right lower limb",
    "subgroup": "Tarsal bones"
  },
  "right-calcaneus": {
    "id": "right-calcaneus",
    "name": "Right calcaneus",
    "group": "Right lower limb",
    "subgroup": "Tarsal bones"
  },
  "right-navicular": {
    "id": "right-navicular",
    "name": "Right navicular",
    "group": "Right lower limb",
    "subgroup": "Tarsal bones"
  },
  "right-cuboid": {
    "id": "right-cuboid",
    "name": "Right cuboid",
    "group": "Right lower limb",
    "subgroup": "Tarsal bones"
  },
  "right-medial-cuneiform": {
    "id": "right-medial-cuneiform",
    "name": "Right medial cuneiform",
    "group": "Right lower limb",
    "subgroup": "Tarsal bones"
  },
  "right-intermediate-cuneiform": {
    "id": "right-intermediate-cuneiform",
    "name": "Right intermediate cuneiform",
    "group": "Right lower limb",
    "subgroup": "Tarsal bones"
  },
  "right-lateral-cuneiform": {
    "id": "right-lateral-cuneiform",
    "name": "Right lateral cuneiform",
    "group": "Right lower limb",
    "subgroup": "Tarsal bones"
  },
  "right-first-metatarsal-bone": {
    "id": "right-first-metatarsal-bone",
    "name": "Right first metatarsal bone",
    "group": "Right lower limb",
    "subgroup": "Metatarsal bones"
  },
  "right-second-metatarsal-bone": {
    "id": "right-second-metatarsal-bone",
    "name": "Right second metatarsal bone",
    "group": "Right lower limb",
    "subgroup": "Metatarsal bones"
  },
  "right-third-metatarsal-bone": {
    "id": "right-third-metatarsal-bone",
    "name": "Right third metatarsal bone",
    "group": "Right lower limb",
    "subgroup": "Metatarsal bones"
  },
  "right-fourth-metatarsal-bone": {
    "id": "right-fourth-metatarsal-bone",
    "name": "Right fourth metatarsal bone",
    "group": "Right lower limb",
    "subgroup": "Metatarsal bones"
  },
  "right-fifth-metatarsal-bone": {
    "id": "right-fifth-metatarsal-bone",
    "name": "Right fifth metatarsal bone",
    "group": "Right lower limb",
    "subgroup": "Metatarsal bones"
  },
  "right-big-toe-proximal-phalanx": {
    "id": "right-big-toe-proximal-phalanx",
    "name": "Right big toe, proximal phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-second-toe-proximal-phalanx": {
    "id": "right-second-toe-proximal-phalanx",
    "name": "Right second toe, proximal phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-third-toe-proximal-phalanx": {
    "id": "right-third-toe-proximal-phalanx",
    "name": "Right third toe, proximal phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-fourth-toe-proximal-phalanx": {
    "id": "right-fourth-toe-proximal-phalanx",
    "name": "Right fourth toe, proximal phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-little-toe-proximal-phalanx": {
    "id": "right-little-toe-proximal-phalanx",
    "name": "Right little toe, proximal phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-second-toe-middle-phalanx": {
    "id": "right-second-toe-middle-phalanx",
    "name": "Right second toe, middle phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-third-toe-middle-phalanx": {
    "id": "right-third-toe-middle-phalanx",
    "name": "Right third toe, middle phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-fourth-toe-middle-phalanx": {
    "id": "right-fourth-toe-middle-phalanx",
    "name": "Right fourth toe, middle phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-little-toe-middle-phalanx": {
    "id": "right-little-toe-middle-phalanx",
    "name": "Right little toe, middle phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-big-toe-distal-phalanx": {
    "id": "right-big-toe-distal-phalanx",
    "name": "Right big toe, distal phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-second-toe-distal-phalanx": {
    "id": "right-second-toe-distal-phalanx",
    "name": "Right second toe, distal phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-third-toe-distal-phalanx": {
    "id": "right-third-toe-distal-phalanx",
    "name": "Right third toe, distal phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-fourth-toe-distal-phalanx": {
    "id": "right-fourth-toe-distal-phalanx",
    "name": "Right fourth toe, distal phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-little-toe-distal-phalanx": {
    "id": "right-little-toe-distal-phalanx",
    "name": "Right little toe, distal phalanx",
    "group": "Right lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "right-sesamoid-bones-of-the-foot": {
    "id": "right-sesamoid-bones-of-the-foot",
    "name": "Right sesamoid bones of the foot",
    "group": "Right lower limb"
  },
  "left-femur": {
    "id": "left-femur",
    "name": "Left femur",
    "group": "Left lower limb",
    "subgroup": "Thigh and leg"
  },
  "left-patella": {
    "id": "left-patella",
    "name": "Left patella",
    "group": "Left lower limb",
    "subgroup": "Thigh and leg"
  },
  "left-tibia": {
    "id": "left-tibia",
    "name": "Left tibia",
    "group": "Left lower limb",
    "subgroup": "Thigh and leg"
  },
  "left-fibula": {
    "id": "left-fibula",
    "name": "Left fibula",
    "group": "Left lower limb",
    "subgroup": "Thigh and leg"
  },
  "left-talus": {
    "id": "left-talus",
    "name": "Left talus",
    "group": "Left lower limb",
    "subgroup": "Tarsal bones"
  },
  "left-calcaneus": {
    "id": "left-calcaneus",
    "name": "Left calcaneus",
    "group": "Left lower limb",
    "subgroup": "Tarsal bones"
  },
  "left-navicular": {
    "id": "left-navicular",
    "name": "Left navicular",
    "group": "Left lower limb",
    "subgroup": "Tarsal bones"
  },
  "left-cuboid": {
    "id": "left-cuboid",
    "name": "Left cuboid",
    "group": "Left lower limb",
    "subgroup": "Tarsal bones"
  },
  "left-medial-cuneiform": {
    "id": "left-medial-cuneiform",
    "name": "Left medial cuneiform",
    "group": "Left lower limb",
    "subgroup": "Tarsal bones"
  },
  "left-intermediate-cuneiform": {
    "id": "left-intermediate-cuneiform",
    "name": "Left intermediate cuneiform",
    "group": "Left lower limb",
    "subgroup": "Tarsal bones"
  },
  "left-lateral-cuneiform": {
    "id": "left-lateral-cuneiform",
    "name": "Left lateral cuneiform",
    "group": "Left lower limb",
    "subgroup": "Tarsal bones"
  },
  "left-first-metatarsal-bone": {
    "id": "left-first-metatarsal-bone",
    "name": "Left first metatarsal bone",
    "group": "Left lower limb",
    "subgroup": "Metatarsal bones"
  },
  "left-second-metatarsal-bone": {
    "id": "left-second-metatarsal-bone",
    "name": "Left second metatarsal bone",
    "group": "Left lower limb",
    "subgroup": "Metatarsal bones"
  },
  "left-third-metatarsal-bone": {
    "id": "left-third-metatarsal-bone",
    "name": "Left third metatarsal bone",
    "group": "Left lower limb",
    "subgroup": "Metatarsal bones"
  },
  "left-fourth-metatarsal-bone": {
    "id": "left-fourth-metatarsal-bone",
    "name": "Left fourth metatarsal bone",
    "group": "Left lower limb",
    "subgroup": "Metatarsal bones"
  },
  "left-fifth-metatarsal-bone": {
    "id": "left-fifth-metatarsal-bone",
    "name": "Left fifth metatarsal bone",
    "group": "Left lower limb",
    "subgroup": "Metatarsal bones"
  },
  "left-big-toe-proximal-phalanx": {
    "id": "left-big-toe-proximal-phalanx",
    "name": "Left big toe, proximal phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-second-toe-proximal-phalanx": {
    "id": "left-second-toe-proximal-phalanx",
    "name": "Left second toe, proximal phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-third-toe-proximal-phalanx": {
    "id": "left-third-toe-proximal-phalanx",
    "name": "Left third toe, proximal phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-fourth-toe-proximal-phalanx": {
    "id": "left-fourth-toe-proximal-phalanx",
    "name": "Left fourth toe, proximal phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-little-toe-proximal-phalanx": {
    "id": "left-little-toe-proximal-phalanx",
    "name": "Left little toe, proximal phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-second-toe-middle-phalanx": {
    "id": "left-second-toe-middle-phalanx",
    "name": "Left second toe, middle phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-third-toe-middle-phalanx": {
    "id": "left-third-toe-middle-phalanx",
    "name": "Left third toe, middle phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-fourth-toe-middle-phalanx": {
    "id": "left-fourth-toe-middle-phalanx",
    "name": "Left fourth toe, middle phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-little-toe-middle-phalanx": {
    "id": "left-little-toe-middle-phalanx",
    "name": "Left little toe, middle phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-big-toe-distal-phalanx": {
    "id": "left-big-toe-distal-phalanx",
    "name": "Left big toe, distal phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-second-toe-distal-phalanx": {
    "id": "left-second-toe-distal-phalanx",
    "name": "Left second toe, distal phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-third-toe-distal-phalanx": {
    "id": "left-third-toe-distal-phalanx",
    "name": "Left third toe, distal phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-fourth-toe-distal-phalanx": {
    "id": "left-fourth-toe-distal-phalanx",
    "name": "Left fourth toe, distal phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-little-toe-distal-phalanx": {
    "id": "left-little-toe-distal-phalanx",
    "name": "Left little toe, distal phalanx",
    "group": "Left lower limb",
    "subgroup": "Phalanges of the foot"
  },
  "left-sesamoid-bones-of-the-foot": {
    "id": "left-sesamoid-bones-of-the-foot",
    "name": "Left sesamoid bones of the foot",
    "group": "Left lower limb"
  }
};
