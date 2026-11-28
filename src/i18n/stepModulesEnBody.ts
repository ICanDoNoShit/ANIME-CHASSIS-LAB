import type { StepEnText } from './stepModulesEnLimbs';

export const STEP_ITEMS_EN_BODY: Record<string, StepEnText> = {
  // ======================== full_body (32 steps) ========================
  fb_skel_spine: {
    shortTitle: 'Skeleton 1: Spine & Sacrum',
    title: 'Step 1: Vertebral Column & Sacrum (Balance Axis)',
    attachment:
      'Cervical, thoracic, and lumbar curves stack like an S-spring from the skull base straight into the wedge of the sacrum.',
    functionDesc:
      'The body’s primary flexible axis: dictates tilt, twist, and weight transfer across the entire figure.',
    howToDraw:
      'Always begin a figure with a sweeping S-line of action along the spine rather than a rigid vertical flagpole.',
    watchOut: 'Drawing the back as a straight rod with zero S-curves across neck, ribcage, and lumbar waist.',
  },
  fb_skel_thorax: {
    shortTitle: 'Skeleton 2: Ribcage (Thorax)',
    title: 'Step 2: Ribcage (Ribs & Sternum)',
    attachment:
      'Twelve pairs of ribs sweep forward to lock into the flat sternum tie and the cartilaginous costal arch in front.',
    functionDesc:
      'A rigid, slightly backward-tilted "egg" forming the upper torso; governs shoulder angle and chest volume.',
    howToDraw:
      'Block a trimmed egg with a crisp sternal centerline and an inverted V costal cutout underneath.',
    watchOut: 'Drawing the ribcage as a flat vertical rectangle with no backward rib tilt.',
  },
  fb_skel_pelvis: {
    shortTitle: 'Skeleton 3: Pelvis (Support Bowl)',
    title: 'Step 3: Pelvic Bones',
    attachment:
      'Two pelvic halves fuse anteriorly at the pubis and cradle the sacrum behind, carrying deep lateral hip sockets on each side.',
    functionDesc:
      'Second major rigid block of the torso; counters the ribcage by tilting gently forward (~15°) in a standing stance.',
    howToDraw:
      'Construct the pelvis as a tilted bucket or brief wedge with beveled side walls and front ASIS corners.',
    watchOut: 'Tilting ribcage and pelvis at identical angles with no dynamic counter-tilt.',
  },
  fb_skel_skull: {
    shortTitle: 'Skeleton 4: Skull & Jaw',
    title: 'Step 4: Cranium & Mandible',
    attachment:
      'Rides atop the cervical spine: flat facial eye/cheekbone mask in front, crisp sliced temple planes on each side.',
    functionDesc: 'Sets overall figure scale ("head units") and anchors gaze direction.',
    howToDraw:
      'Loomis sphere + sliced flat temple planes + angular mandible wedge with clear jaw corners under the ears.',
    watchOut: 'Perching the skull dead over the chest center without stepping the neck forward.',
  },
  fb_skel_girdle: {
    shortTitle: 'Skeleton 5: Clavicles & Scapulae',
    title: 'Step 5: Shoulder Girdle (Clavicles & Scapulae)',
    attachment:
      'Clavicles sweep in an S-curve from the sternal notch to the acromion tips of the scapulae gliding across the rear ribs.',
    functionDesc:
      'The ONLY rigid bony anchor for the arms; pivots upward and rotates along with every arm gesture.',
    howToDraw:
      'Draw clavicles like bicycle handlebars sweeping out from the neck notch to shoulder tips — never pinned level horizontal.',
    watchOut: 'Raising arms overhead while leaving the clavicles frozen flat horizontally.',
  },
  fb_skel_arms: {
    shortTitle: 'Skeleton 6: Arms & Hands',
    title: 'Step 6: Upper Arm, Forearm & Hand Bones',
    attachment:
      'Humerus hangs down to waist level; below it attach the ulna (sharp elbow point → pinky) and radius (→ thumb).',
    functionDesc:
      'Establish key arm proportions (elbow near navel/lower ribs, wrist just past crotch, fingertips mid-thigh).',
    howToDraw:
      'Track joint width offsets and block the palm as a flat beveled wedge with fingers fanning smoothly.',
    watchOut: 'Drawing stubby arms with elbows stranded above the lower ribs or wrists stopping at waist level.',
  },
  fb_skel_legs: {
    shortTitle: 'Skeleton 7: Legs & Feet (Skeleton Complete!)',
    title: 'Step 7: Femur, Lower Leg & Foot — Complete Skeleton',
    attachment:
      'The L-shaped femoral neck juts OUT sideways to the greater trochanter before the thigh slants inward toward the knee and lower-leg foot wedge.',
    functionDesc:
      'Completes the entire skeletal scaffold: full height ~7–7.5 heads, knee at roughly 1/4 height from the floor.',
    howToDraw:
      'Check the profile S-axis of the legs and trochanter width at the outer hips — legs never sprout vertically straight out of the pubis.',
    watchOut: 'Stacking knees and ankles on boring vertical lines with zero inward thigh slant.',
  },
  fb_erectors: {
    shortTitle: 'Spinal Erectors (Deep Pillars)',
    title: 'Step 8: Erector Spinae & Quadratus Lumborum',
    attachment:
      'Thick vertical columns rise from the sacrum and iliac crest flanking the entire vertebral column beneath the upper-back layers.',
    functionDesc:
      'Extend the spine upright and balance posture; the spine sits recessed in a valley BETWEEN these twin pillars.',
    howToDraw:
      'In the lower back, draw two smooth vertical cushions flanking the central spinal furrow.',
    watchOut: 'Protruding spiky vertebrae along an upright back instead of the valley between erectors.',
  },
  fb_iliopsoas: {
    shortTitle: 'Iliopsoas (Deep Pelvis Floor)',
    title: 'Step 9: Iliacus & Psoas Major',
    attachment:
      'Originates along lumbar vertebrae and inner pelvic bowl, wrapping over the anterior pelvic brim onto the upper femur.',
    functionDesc:
      'Primary deep hip flexor linking lumbar spine internally to the legs across the front groin.',
    howToDraw:
      'Fills the deep floor of the front groin pocket before abs and quads drape over it.',
    watchOut: 'Leaving the inner pelvic bowl completely hollow.',
  },
  fb_transversus: {
    shortTitle: 'Transversus Abdominis (Deepest Corset)',
    title: 'Step 10: Transversus Abdominis',
    attachment:
      'Wraps horizontally like an internal belt from inner ribs and lumbar fascia toward the anterior midline beneath both oblique layers.',
    functionDesc:
      'Cinches the waist and establishes the side torso barrel before obliques and rectus abs attach.',
    howToDraw:
      'Shows the foundational cylindrical waist wrapping between ribcage and pelvis before surface six-pack planes.',
    watchOut: 'Treating the belly like a flat paper board with no wrapping side core.',
  },
  fb_internal_oblique: {
    shortTitle: 'Internal Oblique (2nd Flank Wall)',
    title: 'Step 11: Internal Abdominal Oblique',
    attachment:
      'Fans upward and forward from the iliac crest toward the lower ribs directly atop transversus.',
    functionDesc:
      'Twists the trunk and thickens the flank wall — hidden completely UNDER external obliques unless shown first!',
    howToDraw:
      'Reinforces the side waist fullness so torsos don’t pinch unrealistically hollow.',
    watchOut: 'Pinching male waists hourglass-thin as though zero muscle pads the sides.',
  },
  fb_serratus: {
    shortTitle: 'Serratus Anterior (Rib Fingers)',
    title: 'Step 12: Serratus Anterior',
    attachment:
      'Grips the lateral ribs with 8–9 serrated slips sweeping backward BENEATH the scapula.',
    functionDesc:
      'Anchors the shoulder blade flush to the ribcage and rotates it upward when arms lift (partially covered later by pecs & lats).',
    howToDraw:
      'Clearly reveals how its finger slips hug the side ribcage before pec major and external obliques drape over.',
    watchOut: 'Drawing serratus ribs on the soft belly instead of along the side ribs under the armpit.',
  },
  fb_pec_minor: {
    shortTitle: 'Pectoralis Minor (Under Pec Major)',
    title: 'Step 13: Pectoralis Minor (Deep Chest)',
    attachment:
      'Angles upward and outward from ribs 3–5 straight onto the coracoid hook of the scapula beneath the clavicle.',
    functionDesc:
      'Builds upper subclavicular chest thickness and pulls the scapula forward — 100% hidden UNDER pectoralis major!',
    howToDraw:
      'Clearly visible right here on the bare ribs before pectoralis major blankets across it.',
    watchOut: 'Thinking chest bulk is just a thin outer skin with no deep triangular pad beneath.',
  },
  fb_rhomboids_levator: {
    shortTitle: 'Rhomboids & Levator Scapulae',
    title: 'Step 14: Deep Upper Back (Under Trapezius)',
    attachment:
      'Slope downward from cervical and upper thoracic vertebrae to the inner edge of the scapula (completely BENEATH trapezius!).',
    functionDesc:
      'Retract shoulder blades toward the spine and elevate the inner scapular corner — shown clearly before trapezius covers them!',
    howToDraw:
      'Creates dense central upper-back padding whenever shoulders pull back.',
    watchOut: 'Carving an empty vertical canyon down to the bone between retracted shoulder blades.',
  },
  fb_rotator_cuff: {
    shortTitle: 'Scapular Cuff (Infra/Supraspinatus)',
    title: 'Step 15: Subscapularis, Supraspinatus, Infraspinatus & Teres Minor',
    attachment:
      'Clothe the anterior face, upper shelf, and lower belly of the scapula, stabilizing the shoulder head.',
    functionDesc:
      'Supraspinatus hides beneath upper traps, infraspinatus builds scapular contour, and subscapularis pads between scapula and ribs.',
    howToDraw:
      'Displays the full living muscular volume of the shoulder blade before traps and rear deltoid cover it.',
    watchOut: 'Drawing the scapula as a paper-thin bare bone triangle.',
  },
  fb_teres_major: {
    shortTitle: 'Teres Major (Armpit Roll)',
    title: 'Step 16: Teres Major',
    attachment:
      'Sweeps upward/forward from the lower corner of the scapula into the front humerus inside the armpit.',
    functionDesc:
      'Draws raised arms downward and forms a sturdy lateral roll beneath the rear deltoid along the outer back edge.',
    howToDraw:
      'Stands out crisply along the lower scapular edge before lats and deltoid wrap beside it.',
    watchOut: 'Flattening the rear armpit seam into a single smooth line.',
  },
  fb_rectus_abdominis: {
    shortTitle: 'Rectus Abdominis & Linea Alba',
    title: 'Step 17: Rectus Abdominis, Pyramidalis & Linea Alba',
    attachment:
      'Originates high inside the "^" costal cartilage notch (ribs 5–7) and drops vertically to the pubis.',
    functionDesc:
      'Builds the front abdominal wall before lower pectoral fibers and external obliques overlap its edges.',
    howToDraw:
      'Upper segments sit HIGH inside the ribcage arch "^", while the lower section beneath the navel is long and sleek.',
    watchOut: 'Dropping all abs below the ribs or outlining hard symmetrical boxes.',
  },
  fb_external_oblique: {
    shortTitle: 'External Oblique (Outer Flank + V-Line)',
    title: 'Step 18: External Abdominal Oblique',
    attachment:
      'Interlocks with serratus along the lower ribs, drapes over transversus/internal oblique, and pads atop the iliac crest down into the V-line.',
    functionDesc:
      'Signature outer side-torso contour: crisp overhang pad above the beltline (ASIS) tapering into the groin.',
    howToDraw:
      'Creates the firm pad resting atop the pelvic corner over the veiled deeper abdominal layers.',
    watchOut: 'Running straight vertical torso sides down into hips with zero iliac overhang.',
  },
  fb_lats: {
    shortTitle: 'Latissimus Dorsi (Back V-Wings)',
    title: 'Step 19: Latissimus Dorsi',
    attachment:
      'Fans from lower back and pelvis over the erectors, grazes the lower scapular tip, and twists up into the front armpit.',
    functionDesc:
      'Forms the classic V-taper of the back visible even from anterior view beneath the chest.',
    howToDraw:
      'Sweep the outer lat wing upward from mid-waist into the armpit just past teres major.',
    watchOut: 'Forgetting the forward twist of the lats into the armpit in front 3/4 views.',
  },
  fb_pec_major: {
    shortTitle: 'Pectoralis Major (Covers Pec Minor)',
    title: 'Step 20: Pectoralis Major',
    attachment:
      'Sweeps from clavicle and sternum directly OVER pectoralis minor, twisting flat UNDER the anterior deltoid onto the humerus.',
    functionDesc:
      'Sculpts the upper chest plate and front armpit wall (added BEFORE deltoid so its bony insertion stays crystal clear!).',
    howToDraw:
      'Angle the lower pectoral edge slightly straight and sweep it outward up toward the humerus.',
    watchOut: 'Stopping pec outlines inside closed ovals instead of flowing onto the arm.',
  },
  fb_trapezius: {
    shortTitle: 'Trapezius (Covers Rhomboids)',
    title: 'Step 21: Trapezius Muscle',
    attachment:
      'Blankets rhomboids and supraspinatus from skull base and thoracic spine out to scapular spines and outer clavicles.',
    functionDesc:
      'Builds the sloped neck-to-shoulder ramp from the front and the broad upper-back diamond behind.',
    howToDraw:
      'Front: gentle collar slope from neck to shoulders; Back: crisp diamond tapering down to mid-spine.',
    watchOut: 'Setting a vertical tube neck straight into flat horizontal shoulders.',
  },
  fb_neck_deep: {
    shortTitle: 'Deep Neck (Scalenes & Splenius)',
    title: 'Step 22: Scalenes & Splenius Capitis / Cervicis',
    attachment:
      'Scalenes drop from neck vertebrae onto ribs 1–2 while splenius straps angle up to the skull behind — lying DEEPER than SCM and traps.',
    functionDesc:
      'Build the solid, subtly forward-tilted core cylinder of the neck before surface V-straps wrap around it.',
    howToDraw:
      'Construct a clean forward-leaning cylinder first before adding diagonal SCM cords.',
    watchOut: 'Drawing a hollow flat neck stretched between two outside SCM lines.',
  },
  fb_neck_throat: {
    shortTitle: 'Throat & Under-Chin Floor',
    title: 'Step 23: Suprahyoid & Infrahyoid Muscles',
    attachment:
      'Span the shelf beneath the chin and drop down the front trachea inside the upcoming SCM V-notch.',
    functionDesc:
      'Establish the crisp shadow shelf under the jaw and pad the vertical throat column.',
    howToDraw:
      'Mark the under-jaw shadow plane cleanly before turning downward onto the front throat.',
    watchOut: 'Running the chin contour straight into the sternum with no under-jaw plane.',
  },
  fb_neck_scm: {
    shortTitle: 'SCM (Neck V-Straps Over Core)',
    title: 'Step 24: Sternocleidomastoid (SCM)',
    attachment:
      'Angles forward from behind the ear directly OVER scalenes and throat straps into the sternal jugular notch.',
    functionDesc: 'Rotates head and draws the unmistakable front neck V-lines.',
    howToDraw:
      'A single slender diagonal stroke from behind the ear toward clavicle center conveys neck tension cleanly.',
    watchOut: 'Anchoring SCM out at mid-clavicle instead of the central jugular notch.',
  },
  fb_head_temporalis: {
    shortTitle: 'Temporalis & Buccinator (Deep)',
    title: 'Step 25: Temporalis & Buccinator',
    attachment:
      'Temporalis fills the temple basin beneath the cheekbone arch; buccinator builds the deep cheek wall running under the masseter.',
    functionDesc:
      'Shape the flat temple plane and inner cheek wall before masseter and smile muscles layer over.',
    howToDraw:
      'Explains why light breaks crisply into shadow past the brow along the flat temple corner.',
    watchOut: 'Rounding the forehead seamlessly back into the ear with no flat temple turn.',
  },
  fb_head_masseter: {
    shortTitle: 'Masseter (Jaw Angle Mass)',
    title: 'Step 26: Masseter Muscle',
    attachment:
      'Drops squarely from cheekbone arch OVER buccinator straight onto the outer rear angle of the mandible.',
    functionDesc: 'Defines crisp jaw-corner structure and side-plane width ahead of the ear.',
    howToDraw:
      'Firm rectangular plane just ahead of the earlobe separating shadowed side jaw from front face.',
    watchOut: 'Leaving the rear jaw corner weak or overly ballooned toward the mouth.',
  },
  fb_head_eyes_mouth: {
    shortTitle: 'Eye/Mouth Rings & Chin',
    title: 'Step 27: Orbital, Mouth Ring & Chin Muscles',
    attachment:
      'Orbicularis rings pad eye rims and curve around the dental barrel along with the chin pad.',
    functionDesc:
      'Create spherical lid wrap and forward mouth-cylinder volume before cheekbone straps layer on top.',
    howToDraw:
      'Keep lips wrapping around a convex cylinder of teeth rather than flat straight slits.',
    watchOut: 'Pasting eyes and lips flat onto the head ignoring 3D barrel curvature.',
  },
  fb_head_cheeks_scalp: {
    shortTitle: 'Zygomaticus, Nose & Scalp Cap',
    title: 'Step 28: Cheek, Nasal & Frontalis/Occipitalis Group',
    attachment:
      'Zygomaticus smile ribbons anchor onto mouth corners atop buccinator while scalp sheet covers skull.',
    functionDesc: 'Lift smile corners and eyebrows, completing expressive facial anatomy.',
    howToDraw:
      'During smiles, cheeks push upward onto the cheekbones right below the lower eyelids.',
    watchOut: 'Stretching mouth corners wide while keeping cheek masses dead flat.',
  },
  fb_arm_deep_front: {
    shortTitle: 'Deep Front Arm (Brachialis!)',
    title: 'Step 29: Coracobrachialis & Brachialis (Under Biceps)',
    attachment:
      'Brachialis blankets the lower half of the humerus directly BENEATH the biceps; coracobrachialis spans into the armpit.',
    functionDesc:
      'Primary elbow flexor! Widens the outer arm above the elbow and lifts biceps outward — seen completely clearly before biceps blankets it!',
    howToDraw:
      'Shows the thick muscular pad hugging bare bone ahead of the elbow before biceps drapes over.',
    watchOut: 'Pinching the arm thin right above the elbow crease where brachialis sits.',
  },
  fb_arm_biceps: {
    shortTitle: 'Biceps Brachii (Over Brachialis)',
    title: 'Step 30: Biceps Brachii',
    attachment:
      'Twin proximal tendons drop off the scapula to blanket brachialis and dive into the elbow crease.',
    functionDesc:
      'Flexes and supinates forearm — added BEFORE deltoid so both upper scapular tendons stay visible!',
    howToDraw:
      'Elongated spindle atop the brachialis pillow; relaxed arms never form spherical balls.',
    watchOut: 'Bulging biceps high past deltoid level or shaped like a circle.',
  },
  fb_arm_triceps: {
    shortTitle: 'Triceps & Anconeus (Before Deltoid!)',
    title: 'Step 31: Triceps Brachii & Anconeus',
    attachment:
      'Long head climbs onto the scapula past teres major while lateral/medial heads hug the humerus down to a flat elbow tendon.',
    functionDesc:
      'Builds 2/3 of upper-arm bulk behind — placed BEFORE deltoid so the scapular insertion under rear shoulder reads cleanly!',
    howToDraw:
      'Upper horseshoe curve behind snapping into a clean flat tendon shelf entering the elbow tip.',
    watchOut: 'Covering shoulder immediately with deltoid before seeing where long triceps head tucks.',
  },
  fb_deltoid: {
    shortTitle: 'Deltoid (Shoulder Cap Over All)',
    title: 'Step 32: Deltoid Muscle',
    attachment:
      'Drapes from clavicle, acromion, and scapular spine OVER the pec insertion, biceps top, and upper triceps down mid-humerus.',
    functionDesc: 'Locks torso and arm seamlessly together with three interlocking heads.',
    howToDraw:
      'Sleek arrowhead cap wedging cleanly between biceps/brachialis and triceps.',
    watchOut: 'Sticking an isolated mannequin ball onto the top of a cylindrical arm.',
  },
  fb_forearm_deep_flex: {
    shortTitle: 'Forearm: Deep Flexors (Layer 3)',
    title: 'Step 33: Deep Finger Flexors & Pronator Quadratus',
    attachment:
      'Clothe the bare anterior radius & ulna directly, routing long tendons out to the fingertips.',
    functionDesc:
      'Curl fingertip joints and pad the deepest bed of the inner forearm beneath superficial layers.',
    howToDraw:
      'Note how pronator quadratus straps flatly across both forearm bones right at the wrist.',
    watchOut: 'Rounding the wrist circular instead of flat and strap-like.',
  },
  fb_forearm_mid_flex: {
    shortTitle: 'Forearm: Mid Finger Flexor (Layer 2)',
    title: 'Step 34: Flexor Digitorum Superficialis',
    attachment:
      'Blankets the deep flexors from inner humeral elbow down to the middle finger phalanges.',
    functionDesc:
      'Middle forearm bed — soon veiled by wrist flexors and palmaris longus on the next step.',
    howToDraw:
      'Adds middle-palm forearm depth before tapering to the flat wrist strap.',
    watchOut: 'Underbuilding the inner forearm thickness ahead of the wrist.',
  },
  fb_forearm_sup_flex: {
    shortTitle: 'Forearm: Outer Flexors (Layer 1)',
    title: 'Step 35: Pronator Teres, Wrist Flexors & Palmaris',
    attachment:
      'Cover all deeper flexors from the inner elbow epicondyle down to wrist/palm; pronator teres crosses obliquely at elbow.',
    functionDesc:
      'Flex the wrist and sit SLIGHTLY LOWER vertically than outer brachioradialis.',
    howToDraw:
      'Carves the front elbow V-pocket alongside brachioradialis and pops crisp central wrist cords.',
    watchOut: 'Aligning inner and outer forearm bulges at the exact same height near elbow.',
  },
  fb_forearm_deep_ext: {
    shortTitle: 'Forearm: Deep Extensors & Thumb Trio',
    title: 'Step 36: Supinator & Deep Thumb Muscles (Snuffbox)',
    attachment:
      'Supinator wraps the upper radius under brachioradialis while deep thumb muscles wrap OBLIQUELY across the lower wrist!',
    functionDesc:
      'Supinate the forearm and extend the thumb; supinator is mostly veiled once outer extensors layer over.',
    howToDraw:
      'Spot that small diagonal wrist pad stepping out onto the thumb side right above the hand.',
    watchOut: 'Drawing a dead-straight ruler edge down the thumb side of the wrist.',
  },
  fb_forearm_sup_ext: {
    shortTitle: 'Forearm: Brachioradialis & Extensors',
    title: 'Step 37: Brachioradialis & Superficial Extensors',
    attachment:
      'Brachioradialis starts HIGH on the humerus above the elbow crease to cover supinator; extensors fan down the rear forearm.',
    functionDesc:
      'Creates the dominant upper-outer forearm sweep interlocking across bent elbows.',
    howToDraw:
      'Outer peak near elbow sits HIGHER than inner flexor swell ("staggered forearm rhythm").',
    watchOut: 'Starting forearm volume only below the elbow joint line.',
  },
  fb_hand_deep: {
    shortTitle: 'Hand: Deep Interossei & Lumbricals',
    title: 'Step 38: Dorsal/Palmar Interossei & Lumbricals',
    attachment:
      'Pack the spaces between the 5 palm metacarpals; 1st dorsal builds the soft triangle web behind thumb.',
    functionDesc:
      'Spread/close fingers and pad the bony dorsal hand before palm cushions attach.',
    howToDraw:
      'Pinching thumb toward index pushes up a distinct oval pad between 1st and 2nd metacarpals.',
    watchOut: 'Leaving hollowed empty gaps between dorsal hand bones.',
  },
  fb_hand_pads: {
    shortTitle: 'Hand: Thenar & Hypothenar Pads',
    title: 'Step 39: Thenar & Hypothenar Eminences',
    attachment:
      'Layer atop the palm: stout teardrop pad at thumb base and slim longitudinal cushion down to pinky.',
    functionDesc: 'Cup the palm center and power opposable thumb grip.',
    howToDraw: 'Three palm volumes: thumb teardrop + slim pinky pad + knuckle cushion.',
    watchOut: 'Drawing flat board palms with zero center hollow.',
  },
  fb_hip_rotators: {
    shortTitle: 'Deep Glutes: Minimus & Rotators',
    title: 'Step 40: Gluteus Minimus, Piriformis & Deep Hip Rotators',
    attachment:
      'Gluteus minimus hugs the outer iliac bone down to trochanter while deep rotators span from sacrum to trochanter — 100% UNDER outer glutes!',
    functionDesc:
      'Keep femur seated firmly in the hip socket and rotate thigh outward — clearly visible only before medius & maximus cover them!',
    howToDraw:
      'Shows the sturdy deep muscular bridge tying sacrum directly to greater trochanter.',
    watchOut: 'Assuming outer buttock surface fat alone holds thigh onto pelvis.',
  },
  fb_glute_med_tfl: {
    shortTitle: 'Gluteus Medius & TFL (2nd Hip Layer)',
    title: 'Step 41: Gluteus Medius & TFL',
    attachment:
      'Medius blankets minimus down to trochanter; TFL starts at front ASIS corner and drops past trochanter onto outer thigh.',
    functionDesc:
      'Stabilize single-leg balance and sculpt the high lateral hip sweep up to belt level.',
    howToDraw:
      'Essential S-transition over the greater trochanter so thighs lock seamlessly into pelvis.',
    watchOut: 'Dropping outer leg curves below glutes and caving the hip sides inward.',
  },
  fb_glute_max: {
    shortTitle: 'Gluteus Maximus (Outer Glute)',
    title: 'Step 42: Gluteus Maximus',
    attachment:
      'Blankets rotators and rear medius from sacrum/coccyx obliquely down past the trochanter into outer thigh fascia.',
    functionDesc:
      'Extends the hip backward and shapes the beveled butterfly gluteal contour.',
    howToDraw:
      'Flat beveled upper-outer slope over medius with a fuller lower sweep flowing into outer thigh.',
    watchOut: 'Drawing two round balloon spheres pinned below a straight back.',
  },
  fb_adductors_deep: {
    shortTitle: 'Deep Adductors (Magnus & Brevis)',
    title: 'Step 43: Adductor Magnus, Minimus, Brevis & Pectineus',
    attachment:
      'Fill the broad deep inner thigh triangle from pubis/ischium down almost to the inner knee.',
    functionDesc:
      'Build deep medial thigh mass — adductor magnus stays completely behind adductor longus and gracilis!',
    howToDraw:
      'Fills the inner wedge from crotch down along the slanted femur shaft.',
    watchOut: 'Treating the inner thigh as thin air flanking a bare femur.',
  },
  fb_adductors_sup: {
    shortTitle: 'Superficial Adductors (Longus & Gracilis)',
    title: 'Step 44: Adductor Longus & Gracilis',
    attachment:
      'Adductor longus drapes anteriorly over brevis/magnus; gracilis drops like a ribbon down the inner edge past knee onto shin.',
    functionDesc:
      'Define the upper medial convex thigh curve and clean lower bevel toward the knee.',
    howToDraw:
      'Upper half of inner thigh feels convex and full, beveling neatly inward above the knee.',
    watchOut: 'Running uniform cylinder width straight down to the inner knee.',
  },
  fb_vastus_intermedius: {
    shortTitle: 'Vastus Intermedius (On Bare Femur!)',
    title: 'Step 45: Vastus Intermedius (Under Rectus Femoris)',
    attachment:
      'Blankets the anterior femur shaft directly — 100% hidden UNDER rectus femoris and side vasti!',
    functionDesc:
      'Deepest quad cushion pushing the anterior thigh silhouette forward — visible on its own right here!',
    howToDraw:
      'Explains the generous forward bow of the thigh in profile view.',
    watchOut: 'Assuming anterior thigh thickness comes only from a thin central strap.',
  },
  fb_vasti_lat_med: {
    shortTitle: 'Vastus Lateralis & Medialis (Teardrop)',
    title: 'Step 46: Vastus Lateralis & Vastus Medialis',
    attachment:
      'Flank vastus intermedius: lateralis sweeps high from trochanter while medialis hangs a low "teardrop" at the inner knee.',
    functionDesc:
      'Set outer thigh contour and the crucial staggered knee asymmetry (inner teardrop LOWER than outer!).',
    howToDraw:
      'Broad high curve outside; tight low teardrop bulging just above the inner kneecap edge.',
    watchOut: 'Placing medial and lateral thigh bulges at identical height above the knee.',
  },
  fb_rectus_femoris: {
    shortTitle: 'Rectus Femoris (Covers Intermedius)',
    title: 'Step 47: Rectus Femoris',
    attachment:
      'Runs straight from pelvis over vastus intermedius down mid-thigh, flattening into a kneecap tendon strap.',
    functionDesc:
      'Flexes hip and extends knee, leaving a clean flat tendon facet above the kneecap.',
    howToDraw:
      'Central fusiform belly tapering into a flat ribbon right above the patella.',
    watchOut: 'Bulging muscle tissue all the way into the kneecap with zero flat tendon shelf.',
  },
  fb_sartorius: {
    shortTitle: 'Sartorius (Diagonal Thigh Zipper)',
    title: 'Step 48: Sartorius Muscle',
    attachment:
      'Originates at front ASIS corner, cuts obliquely across adductors & quads, and hooks behind inner knee onto shin.',
    functionDesc:
      'Diagonal S-boundary dividing anterior quadriceps from medial adductor triangle.',
    howToDraw:
      'Subtle diagonal shadow sweep from beltline corner wrapping down behind inner knee.',
    watchOut: 'Missing the diagonal belt-to-inner-knee flow across the front thigh.',
  },
  fb_hamstrings_deep: {
    shortTitle: 'Rear Thigh 1: Semimembranosus (Deep)',
    title: 'Step 49: Semimembranosus (Under Semitendinosus)',
    attachment:
      'Drops from sitting bone down the inner-rear thigh onto the upper medial shin — deeper than semitendinosus!',
    functionDesc:
      'Wide medial posterior support visible clearly before semitendinosus rides over it.',
    howToDraw:
      'Broadens the inner rear border behind the knee crease.',
    watchOut: 'Drawing the rear inner thigh as one skinny string with empty space beneath.',
  },
  fb_hamstrings_sup: {
    shortTitle: 'Rear Thigh 2: Biceps Femoris & Semitendinosus',
    title: 'Step 50: Biceps Femoris & Semitendinosus (V-Fork)',
    attachment:
      'Semitendinosus sits directly atop semimembranosus while biceps femoris tracks out to the outer fibular head.',
    functionDesc:
      'Part behind the knee into two sharp tendons framing the back-of-knee diamond.',
    howToDraw:
      'In squats or flexed knees, both tight side cords clearly frame the hollow behind the knee.',
    watchOut: 'Blending rear thigh and calf cleanly with zero tendon stepping.',
  },
  fb_calf_deep: {
    shortTitle: 'Rear Shin: Deep Calf & Popliteus',
    title: 'Step 51: Popliteus & Deep Posterior Shin (Layer 1)',
    attachment:
      'Hug the rear tibia & fibula directly while popliteus crosses the back of knee — soon 100% covered by soleus!',
    functionDesc:
      'Popliteus unlocks the knee; deep flexors send tendons behind the inner ankle into the sole.',
    howToDraw:
      'The only step showing the deep rear-knee and bone-bed fill before bulky calves wrap over.',
    watchOut: 'Ignoring the dense tendon bundle passing right behind the inner ankle.',
  },
  fb_soleus: {
    shortTitle: 'Soleus (Layer 2: Under Calf Heart!)',
    title: 'Step 52: Soleus & Plantaris (Mid Calf Layer)',
    attachment:
      'Blankets the entire deep posterior layer below knee in a broad flat sheet descending toward the heel (before gastrocnemius covers it!).',
    functionDesc:
      'Widens the lower half of the shin, peeking out visibly along both edges below gastrocnemius.',
    howToDraw:
      'Supplies the subtle lower lateral/medial bevels just below the upper calf bellies.',
    watchOut: 'Dropping rear lower-leg width abruptly to a stick right under mid-shin.',
  },
  fb_gastrocnemius: {
    shortTitle: 'Gastrocnemius & Achilles (Layer 3)',
    title: 'Step 53: Gastrocnemius (Plugs ABOVE Knee!) & Achilles',
    attachment:
      'Twin heads anchor HIGH on femur above knee, wedging into the hamstring V-fork over soleus down the Achilles.',
    functionDesc:
      'Forms the asymmetrical calf heart behind (inner belly LOWER than outer!) and taut Achilles cord.',
    howToDraw:
      'Full rear calf curve snaps cleanly into a slim concave Achilles neck above the heel.',
    watchOut: 'Drawing calves symmetrical or starting them below the knee joint.',
  },
  fb_shin_deep: {
    shortTitle: 'Front & Side Shin: Deep Layer',
    title: 'Step 54: Long Toe Extensors & Fibularis Brevis/Tertius',
    attachment:
      'Long extensors hug anterior shin while fibularis brevis rides the lateral fibula BENEATH fibularis longus!',
    functionDesc:
      'Link front shin to toes via instep tendons and steady the outer pinky border.',
    howToDraw:
      'Shows brevis anchoring cleanly onto the 5th metatarsal base before longus blankets it.',
    watchOut: 'Leaving the instep completely slick with no extensor tendons.',
  },
  fb_shin_sup: {
    shortTitle: 'Front & Side Shin: Outer Layer',
    title: 'Step 55: Tibialis Anterior & Fibularis Longus',
    attachment:
      'Tibialis rides OUTSIDE the bare front shin ridge across to inner arch; fibularis longus covers lateral shin from knee.',
    functionDesc:
      'Pairs a smooth sweeping outer shin curve against a crisp bony inner edge.',
    howToDraw:
      'Outer shin contour sits fuller/higher, tapering smoothly down to the lower outer ankle.',
    watchOut: 'Drawing medial and lateral front shin contours mirror symmetric.',
  },
  fb_foot_deep: {
    shortTitle: 'Foot: Deep Layer & Interossei',
    title: 'Step 56: Foot Interossei, Quadratus Plantae & Deep Intrinsics',
    attachment:
      'Fill metatarsal gaps and build the deep elastic core of the sole beneath outer pads.',
    functionDesc: 'Reinforce the medial arch spring and toe push-off pads.',
    howToDraw: 'Gives solid depth to the faceted foot wedge before surface layers wrap.',
    watchOut: 'Leaving the bony arch hollow and papery.',
  },
  fb_foot_sup: {
    shortTitle: 'Foot: Instep, Arch & Sole (Finale!)',
    title: 'Step 57: Superficial Dorsal, Medial Arch & Plantar Foot',
    attachment:
      'Outer instep pad ahead of ankle, medial arch cushion to big toe, and outer pinky ground strap.',
    functionDesc:
      'Completes the 57-layer inside-out body build anchored on the 3-point foot tripod.',
    howToDraw:
      'Lift the inner arch off the floor while resting heel and pinky border flush; separate big toe from the 4-toe fan.',
    watchOut: 'Flattening the entire inner arch flat to the ground like a flipper.',
  },

  // ======================== torso_front (14 steps) ========================
  torso_spine_sternum: {
    shortTitle: 'Spine & Sternum',
    title: 'Step 1: Central Axis (Spine + Sternum)',
    attachment:
      'The flat sternum "necktie" in front and 17 thoracic/lumbar vertebrae in back set the rigid front and rear torso axes.',
    functionDesc:
      'Thoracic spine curves gently back while lumbar arches forward (S-rhythm); the jugular notch atop sternum is the primary front anchor.',
    howToDraw:
      'Always start torsos with the spine S-curve plus a short sternum centerline shifted toward the near side in 3/4 view.',
    watchOut: 'Centering the sternum vertically down the flat front chest during a 3/4 turn.',
  },
  torso_ribs_arch: {
    shortTitle: 'Ribs & Costal Arch "^"',
    title: 'Step 2: Ribs & Costal Cartilages',
    attachment:
      'Twelve rib pairs wrap around from spine to sternum while lower cartilages 7–10 fuse upward into a crisp "^" subcostal arch.',
    functionDesc:
      'Build an ovoid ribcage flattened front-to-back with an open soft abdominal window underneath.',
    howToDraw:
      'Do not count ribs one by one! Draw one solid egg tilted slightly back and carve an ~85° inverted V notch in front.',
    watchOut: 'Boxing the chest into a straight vertical rectangle without backward tilt or lower arch cutout.',
  },
  torso_frame_clavicles_pelvis: {
    shortTitle: 'Clavicles, Scapulae, Pelvis & Humerus',
    title: 'Step 3: Shoulder Hanger, Pelvis & Humerus Bones',
    attachment:
      'Clavicles link upper sternum to scapular acromion and arms; pelvis locks below L5 on the sacrum.',
    functionDesc:
      'Set shoulder span, ~15° forward pelvic tilt, and the two beltline beacons (ASIS corners).',
    howToDraw:
      'Sweep S-curved clavicles from the jugular notch and plant a trapezoidal pelvis below with clear waist breathing room.',
    watchOut: 'Jamming the pelvis up against the ribs or missing pelvic twist in 3/4.',
  },
  torso_transversus: {
    shortTitle: 'Transversus Abdominis (Deepest Corset)',
    title: 'Step 4: Transversus Abdominis',
    attachment:
      'Wraps the abdomen horizontally from the lumbar spine and lower 6 ribs straight to the linea alba beneath every abs and oblique layer.',
    functionDesc:
      'Inner cylinder corset pulling the waist inward and forming the foundational core depth between ribs and hips.',
    howToDraw:
      'Before outer layers cover it, you clearly see the true waist cylinder linking the ribcage to the pelvis.',
    watchOut: 'Leaving the waist hollow with no inner muscular cylinder support.',
  },
  torso_internal_oblique: {
    shortTitle: 'Internal Obliques (Deep Belt)',
    title: 'Step 5: Internal Abdominal Obliques',
    attachment:
      'Fan upward/forward from pelvic crest and lumbar fascia perpendicular to external obliques toward lower ribs.',
    functionDesc: 'Partner with external obliques to twist waist and fill the soft lateral torso wall.',
    howToDraw:
      'Clearly visible before rectus and external obliques drape over them, giving sturdy waist thickness.',
    watchOut: 'Pinching male waists hourglass-thin as if zero muscle bridges ribs to hips.',
  },
  torso_serratus: {
    shortTitle: 'Serratus Anterior ("Fingers")',
    title: 'Step 6: Serratus Anterior',
    attachment:
      'Grips lateral ribs 1–9 with 8–9 serrated slips wrapping backward around the egg under the scapula.',
    functionDesc: 'Hugs the scapula flat to ribs and rotates it upward when arms lift overhead.',
    howToDraw:
      'At this stage the entire serrated fan from ribs to scapula is visible before pec major and lats partly blanket it.',
    watchOut: 'Turning serratus slips into 6 sharp saw teeth on quiet relaxed poses.',
  },
  torso_pec_minor: {
    shortTitle: 'Pectoralis Minor (Underlay)',
    title: 'Step 7: Pectoralis Minor',
    attachment:
      'Runs from front ribs 3–5 obliquely up and out onto the coracoid hook beneath the clavicle.',
    functionDesc:
      'Pulls shoulder forward/down and pads the deep upper shelf underneath pectoralis major.',
    howToDraw:
      'Clearly seen before pec major drapes across it, rounding out the upper chest shelf leading into the armpit.',
    watchOut: 'Drawing upper chest walls wafer-thin with no layered mass beneath major pecs.',
  },
  torso_rectus_abdominis: {
    shortTitle: 'Abs (Rectus Abdominis)',
    title: 'Step 8: Rectus Abdominis & Linea Alba',
    attachment:
      'Starts HIGH on costal cartilages 5–7 and xiphoid, descending as a twin strap straight to the pubis.',
    functionDesc:
      'Curls torso forward and braces belly wall; three tendinous intersections divide upper segments above the navel.',
    howToDraw:
      'Run a delicate center crease down to the navel, hint outer band borders, and tuck subtle shadow inside the "^" costal arch.',
    watchOut: 'Dropping the top pair of abs below the ribs or outlining every brick boldly.',
  },
  torso_external_oblique: {
    shortTitle: 'External Obliques (Flank Pad + V-Line)',
    title: 'Step 9: External Abdominal Obliques',
    attachment:
      'Interlock with serratus over lower 8 ribs and drape cleanly over the upper pelvic rim (ASIS) down into the inguinal V-line.',
    functionDesc: 'Side-bend and rotate thorax while creating the crisp ledge right above the beltline.',
    howToDraw:
      'Build a soft firm overhang pad atop the pelvic corner and sweep a crisp oblique V-cut down toward the groin.',
    watchOut: 'Skipping the flank step over hip bones — lower belly turns flat and featureless.',
  },
  torso_pec_major: {
    shortTitle: 'Pectoralis Major',
    title: 'Step 10: Pectoralis Major ("Chest Shield")',
    attachment:
      'Fans from clavicle, sternum, and upper ribs to twist into a flat strap anchoring onto the upper HUMERUS (beneath the deltoid).',
    functionDesc:
      'Pulls arm across body; raising the arm drags the entire outer chest border diagonally up behind the shoulder.',
    howToDraw:
      'Keep lower and armpit edges crisp with a slight angular break, softening upper and central sternal borders in stylized art.',
    watchOut: 'Closing both pecs inside full O-rings — looks like stiff plastic armor plates.',
  },
  torso_lats: {
    shortTitle: 'Lats (Lateral "Wings")',
    title: 'Step 11: Latissimus Dorsi (Anterior Silhouette)',
    attachment:
      'Wraps waist from behind, fans up sides of ribcage, and dives deep inside the armpit onto the humerus.',
    functionDesc:
      'Shows from the front as triangular side wings framing below pecs and serratus — defining the classic V-taper!',
    howToDraw:
      'Add a gentle tapering sweep under each armpit down toward the waist for instant 3/4 torso depth.',
    watchOut: 'Drawing straight vertical side walls all the way from armpits to hips.',
  },
  torso_scm: {
    shortTitle: 'SCM (Neck V-Straps)',
    title: 'Step 12: Sternocleidomastoid (SCM)',
    attachment:
      'Drops from mastoid bone behind ear diagonally forward in two heads right into the jugular notch and inner clavicle.',
    functionDesc: 'Rotates head and anchors neck visually onto ribcage with a crisp V-tie.',
    howToDraw:
      'Sketch 1 taut diagonal cord on the stretched side of a turned head plus a tiny notch tick between clavicles.',
    watchOut: 'Standing the neck vertically straight off clavicles with no forward lean or V convergence.',
  },
  torso_trapezius: {
    shortTitle: 'Trapezius (Neck Ramp)',
    title: 'Step 13: Trapezius Muscle',
    attachment:
      'Hooks onto skull base, neck, and thoracic spine, draping forward onto outer clavicles and scapulae.',
    functionDesc: 'Builds the sloped ~25–35° collar ramp from ears to shoulders front and back.',
    howToDraw:
      'Slope gently (~25–35°) from neck to shoulder corners; keep it slender and clean on lean male characters.',
    watchOut: 'Dropping a vertical pipe neck onto flat horizontal plank shoulders.',
  },
  torso_deltoid: {
    shortTitle: 'Deltoid (Outer Shoulder Finale)',
    title: 'Step 14: Deltoid Muscle',
    attachment:
      'Sweeps from outer clavicle, acromion, and scapular spine onto mid-humerus over pec major and trapezius.',
    functionDesc: 'Outermost shoulder cap wrapping the joint and overlapping the pectoralis major insertion.',
    howToDraw:
      'Use an arrow-teardrop cap; let the clean seam between pec and anterior deltoid anchor the shoulder volume.',
    watchOut: 'Detaching deltoid from clavicle or gapping it away from the pectoral mass.',
  },

  // ======================== back_shoulders (16 steps) ========================
  back_bones_axial: {
    shortTitle: 'Spine, Ribs & Pelvis',
    title: 'Step 1: Spine, Ribs & Pelvis',
    attachment:
      'Spine descends centrally from skull to sacrum; sacrum wedges tightly like a triangle between both pelvic bones.',
    functionDesc:
      'Marks the two crucial bony landmarks on any back: projecting C7 vertebra bump at neck base and sacral triangle.',
    howToDraw:
      'Trace a flowing spine line. Remember: through lumbar and mid-back the spine SITS RECESSED between back muscles!',
    watchOut: 'Dotting bumpy spine beads all the way down an upright flat back.',
  },
  back_bones_scapula: {
    shortTitle: 'Scapulae, Clavicles & Humerus',
    title: 'Step 2: Scapulae ("Sliding Shields")',
    attachment:
      'Flat triangular shields resting on rear ribs, topped by a sharp horizontal bony shelf (scapular spine) leading to shoulder tip.',
    functionDesc:
      'When arms lift, scapulae rotate outward so their lower tips swing toward the armpits.',
    howToDraw:
      'Block each scapula as a triangle with a crisp top ridge shelf — every upper-back muscle anchors onto it.',
    watchOut: 'Freezing scapulae vertically upright when arms are lifted high.',
  },
  back_erectors: {
    shortTitle: 'Erectors & Quadratus Lumborum',
    title: 'Step 3: Spinal Erectors & Quadratus Lumborum',
    attachment:
      'Anchor broadly onto sacrum and rear pelvis crest as twin stout columns alongside the spine, braced by quadratus lumborum between rib 12 and iliac crest.',
    functionDesc: 'Extend the back upright, brace the lumbar flank, and carve the central vertical furrow.',
    howToDraw:
      'In the lower back, draw two smooth parallel pillars flanking the center valley rather than a blank flat board.',
    watchOut: 'Leaving lower back flat with zero center spinal furrow.',
  },
  back_levator_scapulae: {
    shortTitle: 'Levator Scapulae',
    title: 'Step 4: Levator Scapulae',
    attachment:
      'Drops diagonally outward from upper neck vertebrae onto the top inner corner of the scapula.',
    functionDesc: 'Hikes shoulders upward (shrug) and pads the upper neck-shoulder corner under trapezius.',
    howToDraw:
      'Tucked under trapezius, yet tenses into a firm lateral neck cord under strain.',
    watchOut: 'Assuming empty air separates cervical spine from top scapular edge.',
  },
  back_rhomboids: {
    shortTitle: 'Rhomboids',
    title: 'Step 5: Rhomboid Minor & Major',
    attachment:
      'Angle downward/outward from lower neck & upper back vertebrae right to the inner vertical border of each scapula.',
    functionDesc: 'Pull scapulae together behind the back (shoulder retraction).',
    howToDraw:
      'Hidden beneath mid-trapezius, yet bunch up firm thickness between shoulder blades when pulling arms back.',
    watchOut: 'Drawing a hollow empty canyon between pinched-back shoulder blades.',
  },
  back_supraspinatus: {
    shortTitle: 'Supraspinatus (Above Spine Ridge)',
    title: 'Step 6: Supraspinatus Muscle',
    attachment:
      'Fills the upper shelf hollow ABOVE the scapular spine and ducks beneath acromion onto the humeral head.',
    functionDesc: 'Initiates side arm raise and keeps shoulder head snug inside its socket.',
    howToDraw: 'Cushioned under upper traps, smoothing the shelf above the crisp scapular spine.',
    watchOut: 'Carving a deep concave pit directly above the scapular spine.',
  },
  back_infraspinatus: {
    shortTitle: 'Infraspinatus (Scapular Face)',
    title: 'Step 7: Infraspinatus Muscle',
    attachment:
      'Covers the broad lower triangular belly of the scapula BELOW its spine, tapering out to the rear humerus.',
    functionDesc:
      'Externally rotates the arm and creates the primary convex muscular contour across the scapula.',
    howToDraw:
      'Reads directly under skin as a subtle teardrop shadow below the scapular spine line.',
    watchOut: 'Leaving the scapula a bare paper-thin bone triangle with zero muscular cushion.',
  },
  back_teres_minor: {
    shortTitle: 'Teres Minor',
    title: 'Step 8: Teres Minor Muscle',
    attachment:
      'Slim band hugging the upper lateral scapular edge beside infraspinatus out to the humerus.',
    functionDesc: 'Assists external arm rotation and passes beneath the posterior deltoid.',
    howToDraw:
      'Blends tightly with infraspinatus to frame the small armpit window where long head of triceps dives through.',
    watchOut: 'Confusing it with the larger lower teres major.',
  },
  back_teres_major: {
    shortTitle: 'Teres Major (Armpit Pad)',
    title: 'Step 9: Teres Major Muscle',
    attachment:
      'Runs from the lower scapular angle forward/up right into the front humerus inside the armpit (partnering with the lats!).',
    functionDesc:
      'Pulls raised arm down and builds the stout distinct cushion tucked beneath the rear deltoid along the outer back.',
    howToDraw:
      'In raised or spread arms, spot that thick little pillow tucked cleanly between rear deltoid and lats — that’s teres major!',
    watchOut: 'Smearing the rear armpit into one smooth line with zero step between deltoid, teres major, and lats.',
  },
  back_obliques: {
    shortTitle: 'External Obliques (Under Lats)',
    title: 'Step 10: External Obliques (Posterior Flank)',
    attachment:
      'Span from lower ribs down to pelvic crest along the rear flanks, clearly visible before upper lat wings overlap them.',
    functionDesc: 'Form the beltline flank pad visible both in back view and side profile.',
    howToDraw:
      'Just below the lat wing, indicate a modest flank pad resting atop the pelvic beltline.',
    watchOut: 'Dropping lat wings all the way down to hips with zero oblique waist step.',
  },
  back_lats: {
    shortTitle: 'Latissimus Dorsi (Wings)',
    title: 'Step 11: Latissimus Dorsi',
    attachment:
      'Begins as a dense lower-back diamond tendon over erectors and obliques, sweeps over lower scapular tip, and twists into the armpit.',
    functionDesc: 'Pulls arm down/back and flares the upper back into a strong V-shape above waist.',
    howToDraw:
      'Contrast the concave flat diamond tendon at the lower spine against the fleshy flaring wings higher up.',
    watchOut: 'Stopping lats at the ribs instead of twisting their upper strap smoothly into the armpit.',
  },
  back_trapezius: {
    shortTitle: 'Trapezius Diamond',
    title: 'Step 12: Trapezius Muscle',
    attachment:
      'Spans skull base and all 12 thoracic vertebrae over rhomboids and supraspinatus, converging into scapular spines and clavicles.',
    functionDesc:
      'Forms a vast diamond hood blanketing the upper back.',
    howToDraw:
      'Keep a small flat diamond dimple around C7; run the sharp lower tip nearly down to mid-back over the lats.',
    watchOut: 'Ending trapezius way too high on the neck or drawing straight vertical outer sides.',
  },
  back_deltoid: {
    shortTitle: 'Rear Deltoid (Shoulder Wrap)',
    title: 'Step 13: Posterior Deltoid',
    attachment:
      'Anchors right along the scapular spine (mirroring trapezius) and wraps down onto humerus over teres muscles and triceps.',
    functionDesc: 'Pulls arm back and stitches scapular spine smoothly into the upper arm.',
    howToDraw:
      'Track how the lower border of rear deltoid drapes directly over the long triceps head with a crisp shadow notch.',
    watchOut: 'Disconnecting rear deltoid from the scapular spine or triceps interlock.',
  },
  back_gluteus_minimus: {
    shortTitle: 'Gluteus Minimus (Deep Side Hip)',
    title: 'Step 14: Gluteus Minimus',
    attachment:
      'Sits deep beneath gluteus medius and maximus directly against the iliac blade, inserting onto the front trochanter.',
    functionDesc: 'Stabilizes pelvic tilt during stride and provides deep lateral hip foundation.',
    howToDraw: 'Seen only before gluteus medius blankets the side hip.',
    watchOut: 'Thinking gluteal mass is a single thin sheet.',
  },
  back_gluteus_medius: {
    shortTitle: 'Gluteus Medius (Upper Hip Shelf)',
    title: 'Step 15: Gluteus Medius',
    attachment:
      'Covers gluteus minimus over the upper iliac crest (beside lumbar dimples) down onto the greater trochanter.',
    functionDesc: 'Sculpts the rounded upper side-hip shelf sitting higher than gluteus maximus.',
    howToDraw: 'Gives the clear lateral fullness above the subtle trochanter hollow.',
    watchOut: 'Dropping outer hip volume straight down to mid-buttock.',
  },
  back_gluteus_maximus: {
    shortTitle: 'Gluteus Maximus (Back Finale)',
    title: 'Step 16: Gluteus Maximus & Sacral Junction',
    attachment:
      'Fans from sacrum and coccyx across the deep rotators and lower pelvis edge toward the outer femur.',
    functionDesc: 'Completes the back-to-leg anchor through the flat sacral triangle.',
    howToDraw:
      'Place two dimple ticks at upper sacral corners + an inverted-V wedge flowing naturally into the glutes.',
    watchOut: 'Sticking two round glute spheres below the sacrum.',
  },

  // ======================== pelvis_thigh (20 steps) ========================
  hip_bones_pelvis: {
    shortTitle: 'Pelvis, Sacrum & Lumbar',
    title: 'Step 1: Pelvic Bones & Sacrum',
    attachment:
      'Two pelvic halves join anteriorly at the pubis and wrap the sacrum behind, cradling lateral hip sockets.',
    functionDesc:
      'Pelvis tilts ~15° forward. Front ASIS corners (by beltline) serve as ironclad anchors for obliques and sartorius.',
    howToDraw:
      'Construct a volumetric beveled bucket with sloped side walls — never flat paper briefs.',
    watchOut: 'Standing the pelvis straight vertical — ruins both glute shelf and groin slant.',
  },
  hip_bones_femur: {
    shortTitle: 'Femur (L-Neck + Trochanter)',
    title: 'Step 2: Femur, Greater Trochanter & Knee',
    attachment:
      'Femur head plugs into the pelvis SIDE, followed by an angled L-neck out to the GREATER TROCHANTER before angling inward toward the knee.',
    functionDesc:
      'That L-neck widens hip stance and supplies a sturdy side lever for thigh abduction.',
    howToDraw:
      'Always mark the greater trochanter on the outer hip slightly below the ASIS corner, angling the femur shaft down to knee center.',
    watchOut: 'Plugging legs straight down under the pubis — thighs snap off whenever knees lift.',
  },
  hip_iliopsoas: {
    shortTitle: 'Iliopsoas (Deep Hip Flexor)',
    title: 'Step 3: Iliopsoas Muscle',
    attachment:
      'Spills out of inner pelvis and lumbar spine across the front pelvic brim onto the inner upper femur.',
    functionDesc: 'Lifts thigh forward toward chest (walking, sitting) and fills the deep groin bed.',
    howToDraw:
      'Hidden beneath sartorius and rectus femoris, yet cushions the solid floor of the front hip fold.',
    watchOut: 'Treating the front of the hip joint as an empty sunken hollow.',
  },
  hip_deep_rotators: {
    shortTitle: 'Piriformis & Deep Trochanter Rotators',
    title: 'Step 4: Piriformis & Deep Rotators (Under Glutes)',
    attachment:
      'Fan across the rear pelvis from sacrum directly onto the greater trochanter.',
    functionDesc: 'Rotate thigh outward and hold the femoral head tight inside the hip socket.',
    howToDraw:
      'Tucked deep beneath gluteus maximus, binding rear pelvis tightly to the greater trochanter.',
    watchOut: 'Missing the deep rear linkage stabilizing the femur head inside the pelvis.',
  },
  hip_gluteus_minimus: {
    shortTitle: 'Gluteus Minimus (Deep Side Hip)',
    title: 'Step 5: Gluteus Minimus',
    attachment:
      'Rests flat on the outer iliac wing deeper than gluteus medius, anchoring onto the anterior greater trochanter.',
    functionDesc: 'Steadies pelvic level in stance and forms the deep inner layer of the side hip wall.',
    howToDraw: 'Clearly visible only before gluteus medius covers it.',
    watchOut: 'Ignoring the deep structural hip support underneath gluteus medius.',
  },
  hip_gluteus_medius: {
    shortTitle: 'Gluteus Medius (Side Hip Pad)',
    title: 'Step 6: Gluteus Medius',
    attachment:
      'Blankets gluteus minimus over the upper outer iliac wing (under the belt!) and narrows straight down onto the top of the greater trochanter.',
    functionDesc:
      'Abducts thigh and sculpts the rounded upper lateral hip pad above gluteus maximus.',
    howToDraw:
      'Gives the full upper lateral hip curve above the subtle trochanter dimple.',
    watchOut: 'Sinking the upper hip side inward and cutting volume off down at glute level.',
  },
  hip_tfl: {
    shortTitle: 'TFL — Tensor Fasciae Latae',
    title: 'Step 7: TFL (Anterior Lateral Lock)',
    attachment:
      'Starts right on the front pelvic corner (ASIS), sweeps backward/down OVER the trochanter, and feeds into the long flat IT band to the shin.',
    functionDesc:
      'Helps flex/abduct thigh and carves the crisp lateral bulge right where belly transitions into leg.',
    howToDraw:
      'Compact teardrop ahead of the trochanter: pops crisply below the ASIS corner when flexing the hip.',
    watchOut: 'Sweeping outer hip contour in one plain half-circle with zero TFL step.',
  },
  hip_gluteus_maximus: {
    shortTitle: 'Gluteus Maximus',
    title: 'Step 8: Gluteus Maximus',
    attachment:
      'Sweeps diagonally down/out from sacrum across the deep rotators and trochanter into the IT band and upper femur.',
    functionDesc: 'Extends hip backward; shaped like a beveled square/butterfly rather than a sphere!',
    howToDraw:
      'Keep the lower fold horizontal near center sloping gently outward; bevel the upper outer side flat toward the trochanter.',
    watchOut: 'Drawing two perfect round balls or ringing glutes off from thighs.',
  },
  hip_adductors_deep: {
    shortTitle: 'Adductor Magnus & Minimus (Deep Shield)',
    title: 'Step 9: Adductor Magnus & Minimus',
    attachment:
      'Huge deep inner-thigh fan spanning from ischium/pubis along the rear-medial femur nearly down to the knee.',
    functionDesc: 'Creates the primary deep inner-thigh foundation beneath anterior adductors and gracilis.',
    howToDraw: 'Without this deep sheet, the inner thigh would look hollow behind the front adductors.',
    watchOut: 'Assuming inner-thigh thickness sits only in front.',
  },
  hip_adductor_brevis: {
    shortTitle: 'Adductor Brevis (Middle Layer)',
    title: 'Step 10: Adductor Brevis',
    attachment:
      'Sits between adductor magnus behind and pectineus/adductor longus in front right below the groin.',
    functionDesc: 'Builds middle-layer upper-groin fullness before anterior adductors cover it.',
    howToDraw: 'Visible clearly in layered assembly prior to pectineus and adductor longus.',
    watchOut: 'Flattening the layered groin wedge into a single strap.',
  },
  hip_adductors: {
    shortTitle: 'Pectineus & Adductor Longus (Front Groin)',
    title: 'Step 11: Pectineus & Adductor Longus',
    attachment:
      'Run from the pubic arch onto the upper/mid-femur over deeper adductors to form the front-medial groin slope.',
    functionDesc: 'Pull legs together and sculpt the prominent upper medial fullness tapering above knee.',
    howToDraw:
      'Full medial curve in the upper thigh sloping neatly inward below mid-thigh to reveal the inner quad teardrop.',
    watchOut: 'Leaving a straight arch gap up at pelvis or carrying pipe thickness to knee.',
  },
  hip_gracilis: {
    shortTitle: 'Gracilis (Inner Ribbon)',
    title: 'Step 12: Gracilis Muscle',
    attachment:
      'Runs straight down the innermost wall of the thigh over the adductors to tuck behind the inner knee.',
    functionDesc: 'Assists adduction and knee flexion while creating a clean flat inner thigh border.',
    howToDraw:
      'Keeps the inner thigh contour sleek and clean down into the knee.',
    watchOut: 'Breaking the inner thigh contour with unnecessary lumpy bumps.',
  },
  hip_vastus_intermedius: {
    shortTitle: 'Vastus Intermedius (Deep Quad)',
    title: 'Step 13: Vastus Intermedius',
    attachment: 'Sheathes the anterior femur shaft directly underneath rectus femoris down into the kneecap base.',
    functionDesc: 'Deepest quad pillow lifting rectus femoris off the slender bone core.',
    howToDraw: 'Invisible outside, yet generates true forward thigh thickness over the thin femur.',
    watchOut: 'Assuming front thigh thickness comes purely from the narrow surface rectus strap.',
  },
  hip_vastus_lateralis: {
    shortTitle: 'Vastus Lateralis (Outer Thigh Arc)',
    title: 'Step 14: Vastus Lateralis',
    attachment:
      'Begins high beneath the greater trochanter and sweeps down a long outer arc to the kneecap.',
    functionDesc: 'Drives the long dominant lateral thigh curve in front and side views.',
    howToDraw:
      'Sweep the outer curve generously with peak fullness high/mid-thigh tapering gracefully toward outer knee.',
    watchOut: 'Making outer thigh peak sit equally low as the inner knee teardrop.',
  },
  hip_vastus_medialis: {
    shortTitle: 'Vastus Medialis (Knee Teardrop)',
    title: 'Step 15: Vastus Medialis',
    attachment:
      'Wraps the lower inner femur to bulge low right above the medial rim of the kneecap.',
    functionDesc: 'Stabilizes patella at lockout and anchors the lower partner of thigh rhythm.',
    howToDraw:
      'Classic inner knee "teardrop": ALWAYS sits noticeably LOWER than the outer vastus lateralis.',
    watchOut: 'Aligning medial and lateral thigh contours symmetrically above the kneecap.',
  },
  hip_rectus_femoris: {
    shortTitle: 'Rectus Femoris (Central Column)',
    title: 'Step 16: Rectus Femoris',
    attachment:
      'Originates ABOVE the hip joint (on pelvic AIIS below ASIS) and drops over vastus intermedius onto the kneecap tendon.',
    functionDesc:
      'Flexes hip and extends knee; flattens cleanly into a broad tendon shelf over the lower quarter.',
    howToDraw:
      'Forms the central thigh fullness; leave a flat tendon plane right above kneecap.',
    watchOut: 'Bulging muscle belly straight into the kneecap with zero flat tendon shelf.',
  },
  hip_sartorius: {
    shortTitle: 'Sartorius (Belt-to-Knee Strap)',
    title: 'Step 17: Sartorius (Key Lock)',
    attachment:
      'Starts right on the front pelvic corner (ASIS by belt), crosses obliquely over quads & adductors, and tucks BEHIND inner knee.',
    functionDesc:
      'Externally rotates thigh and serves artists as the diagonal zipper tying ASIS corner to inner knee.',
    howToDraw:
      'Trace a smooth S-line down-inward from ASIS — shadows between quads and adductors follow it naturally.',
    watchOut: 'Failing to connect the front pelvic corner rhythmically to the inner knee.',
  },
  hip_semimembranosus: {
    shortTitle: 'Semimembranosus (Deep Inner Hamstring)',
    title: 'Step 18: Semimembranosus (Deep Layer)',
    attachment:
      'Descends as a broad flat sheet beneath semitendinosus down the inner-rear thigh onto the upper medial tibia.',
    functionDesc: 'Flexes the knee and forms the deep inner-rear thigh bed underneath semitendinosus.',
    howToDraw: 'Visible broadly before the slim superficial semitendinosus drapes across it.',
    watchOut: 'Lumping both inner hamstrings into a single cord.',
  },
  hip_semitendinosus: {
    shortTitle: 'Semitendinosus (Inner Knee Cord)',
    title: 'Step 19: Semitendinosus Muscle',
    attachment:
      'Rides atop semimembranosus as an elongated belly tapering into a crisp round cord behind the inner knee.',
    functionDesc: 'Builds the taut inner hamstring tendon framing the back-of-knee hollow.',
    howToDraw: 'Clean slim inner cord wrapping behind the medial knee joint.',
    watchOut: 'Losing the crisp inner tendon behind the knee.',
  },
  hip_biceps_femoris: {
    shortTitle: 'Biceps Femoris (Outer Rear Finale)',
    title: 'Step 20: Biceps Femoris',
    attachment:
      'Drops out from under the glute off the ischial tuberosity down to the outer fibular head below the knee.',
    functionDesc: 'Bends the knee and narrows into a sharp taut outer tendon framing the back knee pit.',
    howToDraw:
      'In rear 3/4 and profile, separates front quads (IT band) from rear thigh; leaves the diamond knee hollow between it and semitendinosus.',
    watchOut: 'Rounding the back knee transition softly with zero tendon crispness.',
  },
};
