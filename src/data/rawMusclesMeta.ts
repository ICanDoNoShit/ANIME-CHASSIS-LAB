export interface RawAnatomyItem {
  id: string;
  name: string;
  group: string;
  subgroup?: string;
}

export const muscleMetaById: Record<string, RawAnatomyItem> = {
  "frontalis": {
    "id": "frontalis",
    "name": "Frontalis",
    "group": "Face and scalp"
  },
  "occipitalis": {
    "id": "occipitalis",
    "name": "Occipitalis",
    "group": "Face and scalp"
  },
  "epicranial-aponeurosis": {
    "id": "epicranial-aponeurosis",
    "name": "Epicranial aponeurosis",
    "group": "Face and scalp"
  },
  "temporoparietalis": {
    "id": "temporoparietalis",
    "name": "Temporoparietalis",
    "group": "Face and scalp"
  },
  "orbicularis-oculi": {
    "id": "orbicularis-oculi",
    "name": "Orbicularis oculi",
    "group": "Face and scalp"
  },
  "corrugator-supercilii": {
    "id": "corrugator-supercilii",
    "name": "Corrugator supercilii",
    "group": "Face and scalp"
  },
  "procerus": {
    "id": "procerus",
    "name": "Procerus",
    "group": "Face and scalp"
  },
  "nasalis": {
    "id": "nasalis",
    "name": "Nasalis",
    "group": "Face and scalp"
  },
  "depressor-septi-nasi": {
    "id": "depressor-septi-nasi",
    "name": "Depressor septi nasi",
    "group": "Face and scalp"
  },
  "levator-labii-superioris-alaeque-nasi": {
    "id": "levator-labii-superioris-alaeque-nasi",
    "name": "Levator labii superioris alaeque nasi",
    "group": "Face and scalp"
  },
  "levator-labii-superioris": {
    "id": "levator-labii-superioris",
    "name": "Levator labii superioris",
    "group": "Face and scalp"
  },
  "zygomaticus-minor": {
    "id": "zygomaticus-minor",
    "name": "Zygomaticus minor",
    "group": "Face and scalp"
  },
  "zygomaticus-major": {
    "id": "zygomaticus-major",
    "name": "Zygomaticus major",
    "group": "Face and scalp"
  },
  "levator-anguli-oris": {
    "id": "levator-anguli-oris",
    "name": "Levator anguli oris",
    "group": "Face and scalp"
  },
  "risorius": {
    "id": "risorius",
    "name": "Risorius",
    "group": "Face and scalp"
  },
  "orbicularis-oris": {
    "id": "orbicularis-oris",
    "name": "Orbicularis oris",
    "group": "Face and scalp"
  },
  "buccinator": {
    "id": "buccinator",
    "name": "Buccinator",
    "group": "Face and scalp"
  },
  "depressor-anguli-oris": {
    "id": "depressor-anguli-oris",
    "name": "Depressor anguli oris",
    "group": "Face and scalp"
  },
  "depressor-labii-inferioris": {
    "id": "depressor-labii-inferioris",
    "name": "Depressor labii inferioris",
    "group": "Face and scalp"
  },
  "mentalis": {
    "id": "mentalis",
    "name": "Mentalis",
    "group": "Face and scalp"
  },
  "masseter": {
    "id": "masseter",
    "name": "Masseter",
    "group": "Chewing"
  },
  "temporalis": {
    "id": "temporalis",
    "name": "Temporalis",
    "group": "Chewing"
  },
  "medial-pterygoid": {
    "id": "medial-pterygoid",
    "name": "Medial pterygoid",
    "group": "Chewing"
  },
  "lateral-pterygoid": {
    "id": "lateral-pterygoid",
    "name": "Lateral pterygoid",
    "group": "Chewing"
  },
  "platysma": {
    "id": "platysma",
    "name": "Platysma",
    "group": "Neck"
  },
  "sternocleidomastoid": {
    "id": "sternocleidomastoid",
    "name": "Sternocleidomastoid",
    "group": "Neck"
  },
  "digastric": {
    "id": "digastric",
    "name": "Digastric",
    "group": "Neck"
  },
  "stylohyoid": {
    "id": "stylohyoid",
    "name": "Stylohyoid",
    "group": "Neck"
  },
  "mylohyoid": {
    "id": "mylohyoid",
    "name": "Mylohyoid",
    "group": "Neck"
  },
  "geniohyoid": {
    "id": "geniohyoid",
    "name": "Geniohyoid",
    "group": "Neck"
  },
  "sternohyoid": {
    "id": "sternohyoid",
    "name": "Sternohyoid",
    "group": "Neck"
  },
  "omohyoid": {
    "id": "omohyoid",
    "name": "Omohyoid",
    "group": "Neck"
  },
  "sternothyroid": {
    "id": "sternothyroid",
    "name": "Sternothyroid",
    "group": "Neck"
  },
  "thyrohyoid": {
    "id": "thyrohyoid",
    "name": "Thyrohyoid",
    "group": "Neck"
  },
  "scalenus-anterior": {
    "id": "scalenus-anterior",
    "name": "Scalenus anterior",
    "group": "Neck"
  },
  "scalenus-medius": {
    "id": "scalenus-medius",
    "name": "Scalenus medius",
    "group": "Neck"
  },
  "scalenus-posterior": {
    "id": "scalenus-posterior",
    "name": "Scalenus posterior",
    "group": "Neck"
  },
  "longus-colli": {
    "id": "longus-colli",
    "name": "Longus colli",
    "group": "Neck"
  },
  "longus-capitis": {
    "id": "longus-capitis",
    "name": "Longus capitis",
    "group": "Neck"
  },
  "rectus-capitis-anterior": {
    "id": "rectus-capitis-anterior",
    "name": "Rectus capitis anterior",
    "group": "Neck"
  },
  "rectus-capitis-lateralis": {
    "id": "rectus-capitis-lateralis",
    "name": "Rectus capitis lateralis",
    "group": "Neck"
  },
  "trapezius": {
    "id": "trapezius",
    "name": "Trapezius",
    "group": "Back"
  },
  "latissimus-dorsi": {
    "id": "latissimus-dorsi",
    "name": "Latissimus dorsi",
    "group": "Back"
  },
  "levator-scapulae": {
    "id": "levator-scapulae",
    "name": "Levator scapulae",
    "group": "Back"
  },
  "rhomboid-major": {
    "id": "rhomboid-major",
    "name": "Rhomboid major",
    "group": "Back"
  },
  "rhomboid-minor": {
    "id": "rhomboid-minor",
    "name": "Rhomboid minor",
    "group": "Back"
  },
  "serratus-posterior-superior": {
    "id": "serratus-posterior-superior",
    "name": "Serratus posterior superior",
    "group": "Back"
  },
  "serratus-posterior-inferior": {
    "id": "serratus-posterior-inferior",
    "name": "Serratus posterior inferior",
    "group": "Back"
  },
  "splenius-capitis": {
    "id": "splenius-capitis",
    "name": "Splenius capitis",
    "group": "Back"
  },
  "splenius-cervicis": {
    "id": "splenius-cervicis",
    "name": "Splenius cervicis",
    "group": "Back"
  },
  "iliocostalis": {
    "id": "iliocostalis",
    "name": "Iliocostalis",
    "group": "Back"
  },
  "longissimus": {
    "id": "longissimus",
    "name": "Longissimus",
    "group": "Back"
  },
  "spinalis": {
    "id": "spinalis",
    "name": "Spinalis",
    "group": "Back"
  },
  "semispinalis": {
    "id": "semispinalis",
    "name": "Semispinalis",
    "group": "Back"
  },
  "multifidus": {
    "id": "multifidus",
    "name": "Multifidus",
    "group": "Back"
  },
  "rotatores": {
    "id": "rotatores",
    "name": "Rotatores",
    "group": "Back"
  },
  "interspinales": {
    "id": "interspinales",
    "name": "Interspinales",
    "group": "Back"
  },
  "intertransversarii": {
    "id": "intertransversarii",
    "name": "Intertransversarii",
    "group": "Back"
  },
  "levatores-costarum": {
    "id": "levatores-costarum",
    "name": "Levatores costarum",
    "group": "Back"
  },
  "rectus-capitis-posterior-major": {
    "id": "rectus-capitis-posterior-major",
    "name": "Rectus capitis posterior major",
    "group": "Back"
  },
  "rectus-capitis-posterior-minor": {
    "id": "rectus-capitis-posterior-minor",
    "name": "Rectus capitis posterior minor",
    "group": "Back"
  },
  "obliquus-capitis-superior": {
    "id": "obliquus-capitis-superior",
    "name": "Obliquus capitis superior",
    "group": "Back"
  },
  "obliquus-capitis-inferior": {
    "id": "obliquus-capitis-inferior",
    "name": "Obliquus capitis inferior",
    "group": "Back"
  },
  "pectoralis-major": {
    "id": "pectoralis-major",
    "name": "Pectoralis major",
    "group": "Chest"
  },
  "pectoralis-minor": {
    "id": "pectoralis-minor",
    "name": "Pectoralis minor",
    "group": "Chest"
  },
  "subclavius": {
    "id": "subclavius",
    "name": "Subclavius",
    "group": "Chest"
  },
  "serratus-anterior": {
    "id": "serratus-anterior",
    "name": "Serratus anterior",
    "group": "Chest"
  },
  "external-intercostals": {
    "id": "external-intercostals",
    "name": "External intercostals",
    "group": "Chest"
  },
  "internal-intercostals": {
    "id": "internal-intercostals",
    "name": "Internal intercostals",
    "group": "Chest"
  },
  "innermost-intercostals": {
    "id": "innermost-intercostals",
    "name": "Innermost intercostals",
    "group": "Chest"
  },
  "transversus-thoracis": {
    "id": "transversus-thoracis",
    "name": "Transversus thoracis",
    "group": "Chest"
  },
  "diaphragm": {
    "id": "diaphragm",
    "name": "Diaphragm",
    "group": "Chest"
  },
  "rectus-abdominis": {
    "id": "rectus-abdominis",
    "name": "Rectus abdominis",
    "group": "Abdomen"
  },
  "pyramidalis": {
    "id": "pyramidalis",
    "name": "Pyramidalis",
    "group": "Abdomen"
  },
  "linea-alba": {
    "id": "linea-alba",
    "name": "Linea alba",
    "group": "Abdomen"
  },
  "external-oblique": {
    "id": "external-oblique",
    "name": "External oblique",
    "group": "Abdomen"
  },
  "internal-oblique": {
    "id": "internal-oblique",
    "name": "Internal oblique",
    "group": "Abdomen"
  },
  "transversus-abdominis": {
    "id": "transversus-abdominis",
    "name": "Transversus abdominis",
    "group": "Abdomen"
  },
  "quadratus-lumborum": {
    "id": "quadratus-lumborum",
    "name": "Quadratus lumborum",
    "group": "Abdomen"
  },
  "pubococcygeus": {
    "id": "pubococcygeus",
    "name": "Pubococcygeus",
    "group": "Pelvic floor"
  },
  "puborectalis": {
    "id": "puborectalis",
    "name": "Puborectalis",
    "group": "Pelvic floor"
  },
  "iliococcygeus": {
    "id": "iliococcygeus",
    "name": "Iliococcygeus",
    "group": "Pelvic floor"
  },
  "coccygeus": {
    "id": "coccygeus",
    "name": "Coccygeus",
    "group": "Pelvic floor"
  },
  "external-anal-sphincter": {
    "id": "external-anal-sphincter",
    "name": "External anal sphincter",
    "group": "Pelvic floor"
  },
  "deltoid": {
    "id": "deltoid",
    "name": "Deltoid",
    "group": "Shoulder"
  },
  "supraspinatus": {
    "id": "supraspinatus",
    "name": "Supraspinatus",
    "group": "Shoulder"
  },
  "infraspinatus": {
    "id": "infraspinatus",
    "name": "Infraspinatus",
    "group": "Shoulder"
  },
  "teres-minor": {
    "id": "teres-minor",
    "name": "Teres minor",
    "group": "Shoulder"
  },
  "teres-major": {
    "id": "teres-major",
    "name": "Teres major",
    "group": "Shoulder"
  },
  "subscapularis": {
    "id": "subscapularis",
    "name": "Subscapularis",
    "group": "Shoulder"
  },
  "biceps-brachii": {
    "id": "biceps-brachii",
    "name": "Biceps brachii",
    "group": "Upper arm"
  },
  "brachialis": {
    "id": "brachialis",
    "name": "Brachialis",
    "group": "Upper arm"
  },
  "coracobrachialis": {
    "id": "coracobrachialis",
    "name": "Coracobrachialis",
    "group": "Upper arm"
  },
  "triceps-brachii": {
    "id": "triceps-brachii",
    "name": "Triceps brachii",
    "group": "Upper arm"
  },
  "anconeus": {
    "id": "anconeus",
    "name": "Anconeus",
    "group": "Upper arm"
  },
  "brachioradialis": {
    "id": "brachioradialis",
    "name": "Brachioradialis",
    "group": "Forearm"
  },
  "pronator-teres": {
    "id": "pronator-teres",
    "name": "Pronator teres",
    "group": "Forearm"
  },
  "flexor-carpi-radialis": {
    "id": "flexor-carpi-radialis",
    "name": "Flexor carpi radialis",
    "group": "Forearm"
  },
  "palmaris-longus": {
    "id": "palmaris-longus",
    "name": "Palmaris longus",
    "group": "Forearm"
  },
  "flexor-carpi-ulnaris": {
    "id": "flexor-carpi-ulnaris",
    "name": "Flexor carpi ulnaris",
    "group": "Forearm"
  },
  "flexor-digitorum-superficialis": {
    "id": "flexor-digitorum-superficialis",
    "name": "Flexor digitorum superficialis",
    "group": "Forearm"
  },
  "flexor-digitorum-profundus": {
    "id": "flexor-digitorum-profundus",
    "name": "Flexor digitorum profundus",
    "group": "Forearm"
  },
  "flexor-pollicis-longus": {
    "id": "flexor-pollicis-longus",
    "name": "Flexor pollicis longus",
    "group": "Forearm"
  },
  "pronator-quadratus": {
    "id": "pronator-quadratus",
    "name": "Pronator quadratus",
    "group": "Forearm"
  },
  "supinator": {
    "id": "supinator",
    "name": "Supinator",
    "group": "Forearm"
  },
  "extensor-carpi-radialis-longus": {
    "id": "extensor-carpi-radialis-longus",
    "name": "Extensor carpi radialis longus",
    "group": "Forearm"
  },
  "extensor-carpi-radialis-brevis": {
    "id": "extensor-carpi-radialis-brevis",
    "name": "Extensor carpi radialis brevis",
    "group": "Forearm"
  },
  "extensor-digitorum": {
    "id": "extensor-digitorum",
    "name": "Extensor digitorum",
    "group": "Forearm"
  },
  "extensor-digiti-minimi": {
    "id": "extensor-digiti-minimi",
    "name": "Extensor digiti minimi",
    "group": "Forearm"
  },
  "extensor-carpi-ulnaris": {
    "id": "extensor-carpi-ulnaris",
    "name": "Extensor carpi ulnaris",
    "group": "Forearm"
  },
  "abductor-pollicis-longus": {
    "id": "abductor-pollicis-longus",
    "name": "Abductor pollicis longus",
    "group": "Forearm"
  },
  "extensor-pollicis-brevis": {
    "id": "extensor-pollicis-brevis",
    "name": "Extensor pollicis brevis",
    "group": "Forearm"
  },
  "extensor-pollicis-longus": {
    "id": "extensor-pollicis-longus",
    "name": "Extensor pollicis longus",
    "group": "Forearm"
  },
  "extensor-indicis": {
    "id": "extensor-indicis",
    "name": "Extensor indicis",
    "group": "Forearm"
  },
  "abductor-pollicis-brevis": {
    "id": "abductor-pollicis-brevis",
    "name": "Abductor pollicis brevis",
    "group": "Hand"
  },
  "flexor-pollicis-brevis": {
    "id": "flexor-pollicis-brevis",
    "name": "Flexor pollicis brevis",
    "group": "Hand"
  },
  "opponens-pollicis": {
    "id": "opponens-pollicis",
    "name": "Opponens pollicis",
    "group": "Hand"
  },
  "adductor-pollicis": {
    "id": "adductor-pollicis",
    "name": "Adductor pollicis",
    "group": "Hand"
  },
  "abductor-digiti-minimi-hand": {
    "id": "abductor-digiti-minimi-hand",
    "name": "Abductor digiti minimi (hand)",
    "group": "Hand"
  },
  "flexor-digiti-minimi-brevis-hand": {
    "id": "flexor-digiti-minimi-brevis-hand",
    "name": "Flexor digiti minimi brevis (hand)",
    "group": "Hand"
  },
  "opponens-digiti-minimi-hand": {
    "id": "opponens-digiti-minimi-hand",
    "name": "Opponens digiti minimi (hand)",
    "group": "Hand"
  },
  "lumbricals-hand": {
    "id": "lumbricals-hand",
    "name": "Lumbricals (hand)",
    "group": "Hand"
  },
  "palmar-interossei": {
    "id": "palmar-interossei",
    "name": "Palmar interossei",
    "group": "Hand"
  },
  "dorsal-interossei-hand": {
    "id": "dorsal-interossei-hand",
    "name": "Dorsal interossei (hand)",
    "group": "Hand"
  },
  "iliacus": {
    "id": "iliacus",
    "name": "Iliacus",
    "group": "Hip"
  },
  "psoas-major": {
    "id": "psoas-major",
    "name": "Psoas major",
    "group": "Hip"
  },
  "gluteus-maximus": {
    "id": "gluteus-maximus",
    "name": "Gluteus maximus",
    "group": "Hip"
  },
  "gluteus-medius": {
    "id": "gluteus-medius",
    "name": "Gluteus medius",
    "group": "Hip"
  },
  "gluteus-minimus": {
    "id": "gluteus-minimus",
    "name": "Gluteus minimus",
    "group": "Hip"
  },
  "tensor-fasciae-latae": {
    "id": "tensor-fasciae-latae",
    "name": "Tensor fasciae latae",
    "group": "Hip"
  },
  "piriformis": {
    "id": "piriformis",
    "name": "Piriformis",
    "group": "Hip"
  },
  "gemellus-superior": {
    "id": "gemellus-superior",
    "name": "Gemellus superior",
    "group": "Hip"
  },
  "obturator-internus": {
    "id": "obturator-internus",
    "name": "Obturator internus",
    "group": "Hip"
  },
  "gemellus-inferior": {
    "id": "gemellus-inferior",
    "name": "Gemellus inferior",
    "group": "Hip"
  },
  "quadratus-femoris": {
    "id": "quadratus-femoris",
    "name": "Quadratus femoris",
    "group": "Hip"
  },
  "obturator-externus": {
    "id": "obturator-externus",
    "name": "Obturator externus",
    "group": "Hip"
  },
  "sartorius": {
    "id": "sartorius",
    "name": "Sartorius",
    "group": "Thigh"
  },
  "rectus-femoris": {
    "id": "rectus-femoris",
    "name": "Rectus femoris",
    "group": "Thigh"
  },
  "vastus-lateralis": {
    "id": "vastus-lateralis",
    "name": "Vastus lateralis",
    "group": "Thigh"
  },
  "vastus-medialis": {
    "id": "vastus-medialis",
    "name": "Vastus medialis",
    "group": "Thigh"
  },
  "vastus-intermedius": {
    "id": "vastus-intermedius",
    "name": "Vastus intermedius",
    "group": "Thigh"
  },
  "pectineus": {
    "id": "pectineus",
    "name": "Pectineus",
    "group": "Thigh"
  },
  "adductor-longus": {
    "id": "adductor-longus",
    "name": "Adductor longus",
    "group": "Thigh"
  },
  "adductor-brevis": {
    "id": "adductor-brevis",
    "name": "Adductor brevis",
    "group": "Thigh"
  },
  "adductor-magnus": {
    "id": "adductor-magnus",
    "name": "Adductor magnus",
    "group": "Thigh"
  },
  "adductor-minimus": {
    "id": "adductor-minimus",
    "name": "Adductor minimus",
    "group": "Thigh"
  },
  "gracilis": {
    "id": "gracilis",
    "name": "Gracilis",
    "group": "Thigh"
  },
  "biceps-femoris": {
    "id": "biceps-femoris",
    "name": "Biceps femoris",
    "group": "Thigh"
  },
  "semitendinosus": {
    "id": "semitendinosus",
    "name": "Semitendinosus",
    "group": "Thigh"
  },
  "semimembranosus": {
    "id": "semimembranosus",
    "name": "Semimembranosus",
    "group": "Thigh"
  },
  "tibialis-anterior": {
    "id": "tibialis-anterior",
    "name": "Tibialis anterior",
    "group": "Lower leg"
  },
  "extensor-hallucis-longus": {
    "id": "extensor-hallucis-longus",
    "name": "Extensor hallucis longus",
    "group": "Lower leg"
  },
  "extensor-digitorum-longus": {
    "id": "extensor-digitorum-longus",
    "name": "Extensor digitorum longus",
    "group": "Lower leg"
  },
  "fibularis-tertius": {
    "id": "fibularis-tertius",
    "name": "Fibularis tertius",
    "group": "Lower leg"
  },
  "fibularis-longus": {
    "id": "fibularis-longus",
    "name": "Fibularis longus",
    "group": "Lower leg"
  },
  "fibularis-brevis": {
    "id": "fibularis-brevis",
    "name": "Fibularis brevis",
    "group": "Lower leg"
  },
  "gastrocnemius": {
    "id": "gastrocnemius",
    "name": "Gastrocnemius",
    "group": "Lower leg"
  },
  "soleus": {
    "id": "soleus",
    "name": "Soleus",
    "group": "Lower leg"
  },
  "plantaris": {
    "id": "plantaris",
    "name": "Plantaris",
    "group": "Lower leg"
  },
  "calcaneal-tendon": {
    "id": "calcaneal-tendon",
    "name": "Calcaneal (Achilles) tendon",
    "group": "Lower leg"
  },
  "popliteus": {
    "id": "popliteus",
    "name": "Popliteus",
    "group": "Lower leg"
  },
  "flexor-digitorum-longus": {
    "id": "flexor-digitorum-longus",
    "name": "Flexor digitorum longus",
    "group": "Lower leg"
  },
  "flexor-hallucis-longus": {
    "id": "flexor-hallucis-longus",
    "name": "Flexor hallucis longus",
    "group": "Lower leg"
  },
  "tibialis-posterior": {
    "id": "tibialis-posterior",
    "name": "Tibialis posterior",
    "group": "Lower leg"
  },
  "extensor-digitorum-brevis": {
    "id": "extensor-digitorum-brevis",
    "name": "Extensor digitorum brevis",
    "group": "Foot"
  },
  "extensor-hallucis-brevis": {
    "id": "extensor-hallucis-brevis",
    "name": "Extensor hallucis brevis",
    "group": "Foot"
  },
  "abductor-hallucis": {
    "id": "abductor-hallucis",
    "name": "Abductor hallucis",
    "group": "Foot"
  },
  "flexor-digitorum-brevis": {
    "id": "flexor-digitorum-brevis",
    "name": "Flexor digitorum brevis",
    "group": "Foot"
  },
  "abductor-digiti-minimi-foot": {
    "id": "abductor-digiti-minimi-foot",
    "name": "Abductor digiti minimi (foot)",
    "group": "Foot"
  },
  "quadratus-plantae": {
    "id": "quadratus-plantae",
    "name": "Quadratus plantae",
    "group": "Foot"
  },
  "lumbricals-foot": {
    "id": "lumbricals-foot",
    "name": "Lumbricals (foot)",
    "group": "Foot"
  },
  "flexor-hallucis-brevis": {
    "id": "flexor-hallucis-brevis",
    "name": "Flexor hallucis brevis",
    "group": "Foot"
  },
  "adductor-hallucis": {
    "id": "adductor-hallucis",
    "name": "Adductor hallucis",
    "group": "Foot"
  },
  "flexor-digiti-minimi-brevis-foot": {
    "id": "flexor-digiti-minimi-brevis-foot",
    "name": "Flexor digiti minimi brevis (foot)",
    "group": "Foot"
  },
  "opponens-digiti-minimi-foot": {
    "id": "opponens-digiti-minimi-foot",
    "name": "Opponens digiti minimi (foot)",
    "group": "Foot"
  },
  "plantar-interossei": {
    "id": "plantar-interossei",
    "name": "Plantar interossei",
    "group": "Foot"
  },
  "dorsal-interossei-foot": {
    "id": "dorsal-interossei-foot",
    "name": "Dorsal interossei (foot)",
    "group": "Foot"
  }
};
