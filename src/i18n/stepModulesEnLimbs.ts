export interface StepEnText {
  shortTitle: string;
  title: string;
  attachment: string;
  functionDesc: string;
  howToDraw: string;
  watchOut: string;
}

export const STEP_ITEMS_EN_LIMBS: Record<string, StepEnText> = {
  // ======================== full_leg_single (22 steps) ========================
  fullleg_bones_pelvis: {
    shortTitle: 'Half-Pelvis & Sacrum (Base)',
    title: 'Step 1: Pelvic Bone & Sacrum',
    attachment:
      'One half of the pelvic ring with the front ASIS corner (anchor for sartorius & TFL), iliac crest, and deep lateral hip socket (acetabulum).',
    functionDesc:
      'Sets groin tilt (~15°) and shifts the hip joint laterally outward away from the torso centerline.',
    howToDraw:
      'Mark two beacons immediately: the top-front ASIS corner (where sartorius starts) and the lateral socket on the side.',
    watchOut: 'Placing the hip socket directly underneath the sacrum instead of on the outer side wall.',
  },
  fullleg_bones_femur: {
    shortTitle: 'Femur (L-Neck + Trochanter) & Knee',
    title: 'Step 2: Femur Bone & Patella',
    attachment:
      'From the ball head inside the pelvis, an angled L-neck juts outward to the Greater Trochanter before the shaft angles INWARD toward the knee hinge and kneecap.',
    functionDesc:
      'That inward thigh slant pairs with a near-vertical lower leg to give a standing leg its natural rhythmic curve.',
    howToDraw:
      'Run a slight inward diagonal from the outer trochanter down to the kneecap, which sits just above the joint cleft.',
    watchOut: 'Drawing the femur straight vertical without the L-shaped lateral trochanter offset.',
  },
  fullleg_bones_shin_foot: {
    shortTitle: 'Lower Leg & Foot (Combined Axis)',
    title: 'Step 3: Lower Leg & Foot Skeleton',
    attachment:
      'The tibia catches the femur at the knee and steps slightly back/down into the higher inner ankle; the fibula runs posterolaterally to the lower outer ankle.',
    functionDesc:
      'In side profile, thigh → lower leg creates the classic S-rhythm: thigh curves forward, calf sweeps back, foot arch steps forward.',
    howToDraw:
      'Connect upper hip, knee, and ankle with a subtle S-curve — never align leg bones on a stiff vertical ruler!',
    watchOut: 'Bending the knee like a dead straight pipe hinge with zero side-view offset.',
  },
  fullleg_iliopsoas: {
    shortTitle: 'Iliopsoas (Anterior Hip Strap)',
    title: 'Step 4: Iliopsoas Muscle',
    attachment:
      'Emerges from inside the pelvic bowl over the front rim of the pelvis and inserts medially onto the upper femur (lesser trochanter).',
    functionDesc:
      'Lifts the thigh forward toward the chest and fills the deep bed beneath the front groin crease.',
    howToDraw:
      'Provides firm floor volume inside the fold between belly and upper front thigh when the knee lifts.',
    watchOut: 'Leaving an empty hollow right inside the front hip crease.',
  },
  fullleg_glutes: {
    shortTitle: 'Gluteus Medius & Maximus',
    title: 'Step 5: Gluteal Bridge Over Hip & Trochanter',
    attachment:
      'Gluteus medius wraps the upper iliac wing down to the trochanter; maximus sweeps obliquely from sacrum across the trochanter into the outer thigh fascia.',
    functionDesc:
      'Prevent the pelvis from dropping sideways and carve the upper-rear silhouette where buttock flows into leg.',
    howToDraw:
      'Sweep the lower curve of gluteus maximus obliquely up/out into the outer thigh — it merges into the leg rather than ending as a circle.',
    watchOut: 'Slicing the glute off from the rear thigh with a closed circular outline.',
  },
  fullleg_tfl: {
    shortTitle: 'TFL (Lateral Bridge Across Knee)',
    title: 'Step 6: Tensor Fasciae Latae & IT Band',
    attachment:
      'Starts at the front pelvic corner (ASIS), rides past the trochanter, and feeds into the long flat IT band anchoring just BELOW the outer knee onto the tibia!',
    functionDesc:
      'Tensions the entire outer thigh and spans a mechanical bridge across the outer knee joint directly onto the shin bone.',
    howToDraw:
      'Draw the small TFL teardrop right under the ASIS corner trailing down as a clean flat strap past the outer kneecap.',
    watchOut: 'Forgetting the flat fascia bridge tying the outer thigh down onto the lower leg.',
  },
  fullleg_adductors: {
    shortTitle: 'Adductors (Inner Thigh Wedge)',
    title: 'Step 7: Pectineus & Adductor Group',
    attachment:
      'Fan outward from the pubic/ischial pelvic arch along the medial femur down to its lower third.',
    functionDesc:
      'Create the upper medial fullness of the thigh that bevels inward cleanly above the knee.',
    howToDraw:
      'Place peak inner-thigh fullness in the upper third; bevel inward in the lower third just above the medial quad teardrop.',
    watchOut: 'Carrying full groin thickness straight down to the knee like a pipe.',
  },
  fullleg_vastus_lat_int: {
    shortTitle: 'Vastus Intermedius & Lateralis',
    title: 'Step 8: Massive Outer Quad Sweep',
    attachment:
      'Wrap the front and outer femur from the greater trochanter all the way down to the kneecap tendon.',
    functionDesc:
      'Build the long, smooth convex outer curve of the thigh whose peak sits above mid-thigh.',
    howToDraw:
      'Keep the outer thigh sweep broad and high, tapering gracefully inward toward the outer knee.',
    watchOut: 'Matching the outer thigh bulge at identical height to the low inner teardrop.',
  },
  fullleg_vastus_medialis: {
    shortTitle: 'Vastus Medialis (Inner Knee Teardrop)',
    title: 'Step 9: Vastus Medialis',
    attachment:
      'Wraps the lower medial femur to overhang the inner upper edge of the kneecap as a low teardrop mass.',
    functionDesc:
      'Locks the kneecap medially during terminal extension and creates the low-sitting partner of the quad’s staggered rhythm.',
    howToDraw:
      'Always sit the inner "teardrop" lower than the outer vastus lateralis sweep — the key landmark of an anterior knee.',
    watchOut: 'Aligning medial and lateral thigh bulges at the exact same height above the knee.',
  },
  fullleg_rectus_femoris: {
    shortTitle: 'Rectus Femoris (Front Bridge Across Knee)',
    title: 'Step 10: Rectus Femoris & Patellar Ligament',
    attachment:
      'Starts on the pelvis down the center of the thigh, flattens over the kneecap, and locks onto the tibial tuberosity of the SHIN via a stout ligament!',
    functionDesc:
      'The primary anterior bridge tying thigh to shin; pulls the patella upward to straighten the knee.',
    howToDraw:
      'Below the kneecap, always indicate the short tight ligament strap tying into the upper front shin bump.',
    watchOut: 'Ending the anterior thigh cleanly above the knee with no link into the shin.',
  },
  fullleg_sartorius: {
    shortTitle: 'Sartorius (Diagonal Bridge Across Knee!)',
    title: 'Step 11: Sartorius Muscle',
    attachment:
      'Twists diagonally from the front ASIS pelvic corner across the thigh, WRAPS behind the inner knee, and anchors onto the upper inner SHIN!',
    functionDesc:
      'First of the three inner "pes anserinus" straps locking the pelvis directly to the top of the tibia.',
    howToDraw:
      'Track its lower sweep curving behind the inner knee and hooking forward onto the upper shin below the kneecap.',
    watchOut: 'Stopping the sartorius halfway down the thigh or right at knee level.',
  },
  fullleg_gracilis: {
    shortTitle: 'Gracilis (Inner Bridge to Shin)',
    title: 'Step 12: Gracilis Muscle',
    attachment:
      'Drops vertically down the inner wall of the thigh from the pubis and crosses behind the inner knee joint onto the upper medial shin!',
    functionDesc:
      'Second strap of the inner knee bridge; keeps the medial knee profile taut and structured.',
    howToDraw:
      'When the knee flexes, notice the tight cord bundle right behind the inner knee — gracilis + sartorius + semitendinosus.',
    watchOut: 'Drawing the inner knee side like a smooth featureless log.',
  },
  fullleg_biceps_femoris: {
    shortTitle: 'Biceps Femoris (Outer Rear Bridge to Shin)',
    title: 'Step 13: Biceps Femoris',
    attachment:
      'Descends posterolaterally from the sitting bone, narrows into a sharp tendon, crosses the outer knee, and plugs straight into the FIBULAR HEAD on the lower leg!',
    functionDesc:
      'Forms the crisp outer wall behind a bent knee and reaches well below the joint line onto the outer calf.',
    howToDraw:
      'In profile and rear 3/4, run its taut cord cleanly past the knee down onto the upper-outer shin bump.',
    watchOut: 'Cutting off the biceps femoris above the knee and losing its fibular attachment.',
  },
  fullleg_semis: {
    shortTitle: 'Semitendinosus & Semimembranosus (Inner Bridge)',
    title: 'Step 14: Medial Hamstrings (Knee Fork!)',
    attachment:
      'Emerge from under the glute down the inner-rear thigh, stepping over the inner knee to insert onto the upper medial tibia.',
    functionDesc:
      'Together with biceps femoris they form an inverted V-fork behind the knee INTO WHICH the calf heads plug upward!',
    howToDraw:
      'Above the back of the knee, spot the two sharp border cords with a triangular window waiting for the upper calf heads.',
    watchOut: 'Missing the interlock: thigh cords split wide down onto the shin while the calf wedges UP between them.',
  },
  fullleg_deep_posterior: {
    shortTitle: 'Popliteus & Deep Posterior Shin',
    title: 'Step 15: Popliteus & Deep Calf Layer',
    attachment:
      'Short popliteus crosses obliquely from the outer FEMUR onto the rear upper tibia; deeper toe/foot flexors ride underneath.',
    functionDesc:
      'Popliteus "unlocks" a locked straight knee at gait start; deep tendons route behind the inner ankle bone.',
    howToDraw:
      'Builds deep structural depth behind the knee before the superficial calf blankets the back of the leg.',
    watchOut: 'Leaving zero deep volume bridge behind the knee.',
  },
  fullleg_soleus: {
    shortTitle: 'Soleus (Wide Shin Foundation)',
    title: 'Step 16: Soleus Muscle',
    attachment:
      'Originates strictly on the lower-leg bones below the knee as a broad flat sheet tapering into the Achilles tendon.',
    functionDesc:
      'Peeks out visibly along both lower edges beneath the narrower gastrocnemius in the middle/lower calf.',
    howToDraw:
      'Gives the gentle lower-calf bevel down toward the ankle underneath the upper calf heart.',
    watchOut: 'Abruptly chopping off rear calf mass right below mid-shin.',
  },
  fullleg_gastrocnemius: {
    shortTitle: 'Gastrocnemius (Plugs ABOVE Knee!)',
    title: 'Step 17: Gastrocnemius — The Knee-to-Calf Lock!',
    attachment:
      'CRITICAL: both massive calf heads originate ON THE FEMUR ABOVE the knee joint, wedging UP into the rear V-fork between biceps femoris and medial hamstrings!',
    functionDesc:
      'The true rear leg lock: hamstrings send two cords DOWN onto the shin while gastrocnemius wedges two heads UP between them onto the femur!',
    howToDraw:
      'When the knee bends, watch the top of the calf tuck inside the hamstring cords. The inner head hangs LOWER than the outer!',
    watchOut: 'Starting the calf BELOW the knee crease — that breaks the leg into two disconnected tubes!',
  },
  fullleg_achilles: {
    shortTitle: 'Achilles Tendon (Down to Heel)',
    title: 'Step 18: Achilles (Calcaneal) Tendon',
    attachment:
      'Gathers the pull of gastrocnemius and soleus into a flat rigid cord anchoring onto the back of the heel bone.',
    functionDesc:
      'Carves the taut vertical rear ankle line and crisp side hollows in front of the malleoli.',
    howToDraw:
      'Sharply separate the curved calf bellies from the slim straight tendon strap leading into the heel.',
    watchOut: 'Drooping soft calf curves all the way down to the heel.',
  },
  fullleg_tibialis_anterior: {
    shortTitle: 'Tibialis Anterior (Front Shin Crest)',
    title: 'Step 19: Tibialis Anterior',
    attachment:
      'Starts just off the outer upper tibia below the knee (neighboring the IT band!), runs down beside the shin ridge, and crosses medially onto the inner foot arch!',
    functionDesc:
      'Extends the anterior thigh-to-knee rhythm smoothly down the outer shin and links into the arch.',
    howToDraw:
      'Place a sleek belly on the upper-outer shin and guide its tendon obliquely inward across the front ankle.',
    watchOut: 'Leaving the front shin totally flat or symmetrically bulged on both sides.',
  },
  fullleg_extensors_long: {
    shortTitle: 'Long Toe Extensors (Fan Across Instep)',
    title: 'Step 20: Long Digital & Hallucis Extensors',
    attachment:
      'Descend beside tibialis anterior onto the top arch of the foot and split into slender tendons toward all 5 toes.',
    functionDesc:
      'Connect the front of the lower leg directly onto the toes across the ankle hinge.',
    howToDraw:
      'Hint the taut tendon string heading to the big toe and a light central fan across the instep.',
    watchOut: 'Breaking the instep cleanly away from the shin with no connecting flow.',
  },
  fullleg_fibularis: {
    shortTitle: 'Fibularis Group (Lateral Seam Under Biceps)',
    title: 'Step 21: Fibularis Longus, Brevis & Tertius',
    attachment:
      'Longus begins directly on the fibular head (meeting biceps femoris & IT band!) and runs down the lateral edge behind the outer ankle.',
    functionDesc:
      'Completes the unbroken lateral zipper down the whole leg: TFL/IT band → fibular head → fibularis strap → outer ankle!',
    howToDraw:
      'In side view, trace that continuous lateral seam running mid-thigh, past the knee, and straight down mid-shin!',
    watchOut: 'Losing alignment between the lateral thigh plane and lateral shin plane in side view.',
  },
  fullleg_foot_finish: {
    shortTitle: 'Foot (Instep, Arch, Sole — Finale)',
    title: 'Step 22: Dorsal, Arch & Plantar Foot Muscles',
    attachment:
      'Pad the outer instep ahead of the ankle, cushion the high medial arch to the big toe, and pad the plantar sole.',
    functionDesc:
      'Complete the unified mechanical column from pelvic crest (ASIS) down to the toe pads.',
    howToDraw:
      'Plant the foot on its tripod points (heel, big-toe ball, outer pinky edge) so the leg carries believable weight.',
    watchOut: 'Drawing the foot as a stiff flat wedge bolted onto the ankle without an arch.',
  },

  // ======================== arm_single (19 steps) ========================
  arm_bones_upper: {
    shortTitle: 'Clavicle, Scapula & Humerus',
    title: 'Step 1: Clavicle, Scapula & Humerus',
    attachment:
      'The humeral head rests inside the shallow scapular socket directly beneath the overhanging acromion and clavicle.',
    functionDesc:
      'Mobile shoulder complex: raising the arm past 45° forces both clavicle and scapula to pivot upward with it.',
    howToDraw:
      'In a relaxed hanging arm, the flattened elbow end of the humerus aligns cleanly with the lower ribs / waist.',
    watchOut: 'Freezing the clavicle dead horizontal when the arm is raised high.',
  },
  arm_bones_forearm: {
    shortTitle: 'Ulna & Radius',
    title: 'Step 2: Forearm Bones (X-Crossover)',
    attachment:
      'The ulna forms the sharp elbow point and runs straight down to the pinky side; the radius starts slim at the elbow, widens at the wrist, and tracks to the thumb.',
    functionDesc:
      'Turning the palm downward (pronation) swings the radius right ACROSS (X) the stationary ulna!',
    howToDraw:
      'The rear ulnar ridge stays right beneath the skin from elbow tip to the bony pinky-wrist bump — a crisp skeletal ruler.',
    watchOut: 'Losing the sharp bony elbow point when the arm bends.',
  },
  arm_bones_hand: {
    shortTitle: 'Hand Skeleton (Wrist & Fingers)',
    title: 'Step 3: Carpals, Metacarpals & Phalanges',
    attachment:
      'Eight compact wrist bones build an arched hinge fanning out into 5 metacarpal palm rays and 3 phalanges per finger (2 on the thumb).',
    functionDesc:
      'Forms the rigid palm wedge whose knuckle line arcs gracefully — highest at the middle finger, stepping down toward pinky and index.',
    howToDraw:
      'Block the hand first as a curved mitt (wrist hinge + trapezoidal palm + thumb wedge), then seat fingers along the knuckle arc.',
    watchOut: 'Lining up all four knuckles on a flat straight ruler with equal finger lengths.',
  },
  arm_coracobrachialis: {
    shortTitle: 'Coracobrachialis (Armpit Strap)',
    title: 'Step 4: Coracobrachialis',
    attachment:
      'Drops from the coracoid process of the scapula (under the clavicle) down to the inner mid-shaft of the humerus.',
    functionDesc:
      'Draws the arm forward and inward; visibly pops as a sleek cord inside the armpit whenever the arm raises!',
    howToDraw:
      'In raised-arm poses, show a subtle sleek strap tucked between biceps and armpit hollow.',
    watchOut: 'Leaving a flat empty triangle inside a raised armpit.',
  },
  arm_brachialis: {
    shortTitle: 'Brachialis (Under Biceps)',
    title: 'Step 5: Brachialis Muscle',
    attachment:
      'Wraps the anterior lower half of the humerus directly beneath the biceps, anchoring onto the ulna just below the elbow crease.',
    functionDesc:
      'Primary workhorse elbow flexor! Pushes the biceps outward and fills the outer lower upper-arm width right above the elbow.',
    howToDraw:
      'Check the outer side of the lower upper arm between biceps and triceps — a firm wedge of brachialis peeks out there.',
    watchOut: 'Squishing biceps and triceps straight together with no brachialis spacer on the outer profile.',
  },
  arm_biceps: {
    shortTitle: 'Biceps Brachii',
    title: 'Step 6: Biceps Brachii',
    attachment:
      'Both heads originate high on the scapula and dive distally as one tendon onto the RADIUS just below the elbow bend.',
    functionDesc: 'Flexes the elbow and supinates the palm upward.',
    howToDraw:
      'Draw an elongated spindle: tucks cleanly up between pec and deltoid, and feeds via a flat tendon into the forearm crease.',
    watchOut: 'Drawing a round ball sitting awkwardly mid-humerus.',
  },
  arm_triceps: {
    shortTitle: 'Triceps Brachii (Rear Upper Arm)',
    title: 'Step 7: Triceps Brachii',
    attachment:
      'Long head drops from the scapula (slipping beneath the rear deltoid), lateral and medial heads arise from the humerus; all converge onto a flat tendon at the elbow tip.',
    functionDesc: 'Extends the elbow and accounts for ~2/3 of upper-arm thickness.',
    howToDraw:
      'Horseshoe fullness high up on the back of the arm snapping into a flat straight tendon plane leading into the crisp elbow.',
    watchOut: 'Bulging soft rounded muscle right into the bony elbow point.',
  },
  arm_anconeus: {
    shortTitle: 'Anconeus (Elbow Wedge)',
    title: 'Step 8: Anconeus Muscle',
    attachment:
      'A small triangular wedge bridging from the outer humeral epicondyle directly onto the upper rear ulna.',
    functionDesc:
      'Assists final elbow extension and softens the outer elbow seam between triceps and forearm extensors.',
    howToDraw:
      'Supplies the subtle triangular bevel beside the elbow on the pinky side.',
    watchOut: 'Notching a harsh empty cleft between triceps and forearm at the outer elbow.',
  },
  arm_deltoid: {
    shortTitle: 'Deltoid (Shoulder Cap)',
    title: 'Step 9: Deltoid Muscle',
    attachment:
      'Originates along the outer clavicle, acromion, and scapular spine, tapering down into a crisp wedge between biceps and triceps!',
    functionDesc:
      'Lifts the arm in all directions and interlocks shoulder cleanly into upper arm.',
    howToDraw:
      'Drop the lower tip of the deltoid nearly halfway down the humerus, wedging right between biceps and brachialis.',
    watchOut: 'Drawing a spherical shoulder pad cut off horizontally across the arm.',
  },
  arm_brachioradialis: {
    shortTitle: 'Brachioradialis (Bridge Over Elbow)',
    title: 'Step 10: Brachioradialis Muscle',
    attachment:
      'Starts HIGH on the humerus (between brachialis and triceps!), crosses the elbow bend, and tracks all the way down the radius toward the thumb!',
    functionDesc:
      'The ultimate cure for "noodle arms": creates the strong muscular interlock flowing from mid-upper arm into the upper forearm.',
    howToDraw:
      'Its outer forearm swell starts ABOVE the elbow crease and laps visibly over the bend whenever the elbow flexes.',
    watchOut: 'Pinching the elbow crease thin like two linked sausages.',
  },
  arm_extensors_radial: {
    shortTitle: 'Radial Wrist Extensors',
    title: 'Step 11: Extensor Carpi Radialis Longus & Brevis',
    attachment:
      'Originate immediately below brachioradialis on the outer humerus and descend onto the dorsal bases of index and middle metacarpals.',
    functionDesc:
      'Tilt the hand back toward the thumb and partner with brachioradialis to build the main outer forearm curve!',
    howToDraw:
      'Group these two together with brachioradialis into one sleek bottle-like sweep off the outer elbow.',
    watchOut: 'Keeping the upper forearm as slim as the wrist.',
  },
  arm_extensors_digits: {
    shortTitle: 'Finger Extensors (Back of Forearm)',
    title: 'Step 12: Extensor Digitorum & Digiti Minimi',
    attachment:
      'Run from the outer humeral epicondyle down the center-back of the forearm, splitting into 4 taut tendons across the back of the hand.',
    functionDesc:
      'Straighten the fingers; their dorsal hand cords stand out crisply whenever fingers spread or extend.',
    howToDraw:
      'Flesh out the upper-rear forearm below the elbow, then fan 3–4 light tendon strokes across the back of the hand toward knuckles.',
    watchOut: 'Drawing dorsal hand tendons parallel — they fan outward from the narrow wrist toward the wider knuckles.',
  },
  arm_ecu: {
    shortTitle: 'Extensor Carpi Ulnaris (Beside Bone)',
    title: 'Step 13: Extensor Carpi Ulnaris',
    attachment:
      'Runs straight from the outer elbow along the ULNA ridge down to the metacarpal base of the pinky.',
    functionDesc:
      'Extends/adducts the wrist toward the pinky and hugs the bare ulnar bone edge, carving the thin ulnar furrow.',
    howToDraw:
      'In rear 3/4 view, spot that crisp shallow groove running elbow-to-pinky — this extensor borders its thumb/outer edge while flexors border its inner side!',
    watchOut: 'Losing that crisp ulnar furrow along the pinky edge of the forearm.',
  },
  arm_thumb_forearm_ext: {
    shortTitle: 'Deep Thumb Trio & Supinator',
    title: 'Step 14: Crossing Thumb Muscles (Snuffbox)',
    attachment:
      'Emerge from deep beneath the finger extensors in the lower third of the forearm and wrap OBLIQUELY across the radius directly onto the thumb!',
    functionDesc:
      'Abduct and extend the thumb while creating that subtle oblique cushion just above the wrist and the two taut "anatomical snuffbox" cords.',
    howToDraw:
      'That small diagonal swell just above the thumb side of the wrist keeps the forearm edge from looking like a dead ruler!',
    watchOut: 'Skipping this diagonal wrist overlap — one subtle tick here immediately makes wrists look real.',
  },
  arm_pronator_teres: {
    shortTitle: 'Pronator Teres (Oblique Anterior)',
    title: 'Step 15: Pronator Teres',
    attachment:
      'Sweeps OBLIQUELY from the inner humeral epicondyle across the upper front forearm to mid-radius (tucking under brachioradialis!).',
    functionDesc:
      'Rotates the palm face-down and partners with brachioradialis to carve the front V-pocket (cubital fossa) of the elbow!',
    howToDraw:
      'Never draw the front elbow crease as a flat horizontal cut — build the V-pocket where the biceps tendon dives in!',
    watchOut: 'Drawing a straight horizontal crease line across the inner elbow.',
  },
  arm_flexors_superficial: {
    shortTitle: 'Superficial Wrist Flexors',
    title: 'Step 16: Wrist Flexors & Palmaris Longus',
    attachment:
      'Originate from the inner humeral epicondyle down the medial/anterior forearm to the wrist and palm (click chips on the right to isolate each!).',
    functionDesc:
      'Curl the wrist forward; clenching a fist pops their central tendons crisply at the anterior wrist.',
    howToDraw:
      'Notice the staggered rhythm: this inner flexor bulge sits SLIGHTLY LOWER than the outer brachioradialis peak!',
    watchOut: 'Placing inner flexor and outer brachioradialis peaks level with each other.',
  },
  arm_flexors_deep: {
    shortTitle: 'Deep Finger Flexors',
    title: 'Step 17: Superficial & Deep Finger Flexors',
    attachment:
      'Form second and third muscular beds down the anterior radius/ulna, sending long tendons under the wrist strap into every finger.',
    functionDesc:
      'Curl the fingers into a fist and fill out the rounded inner-forearm thickness.',
    howToDraw:
      'Together with superficial flexors they taper smoothly from full oval forearm into a FLAT rectangular wrist.',
    watchOut: 'Drawing the wrist round in cross-section instead of broad and flat like a belt strap.',
  },
  arm_hand_thenar: {
    shortTitle: 'Hand: Thumb Pad (Thenar)',
    title: 'Step 18: Thenar Eminence (Thumb Pad)',
    attachment:
      'Clothe the 1st metacarpal from wrist to thumb base and span a broad adductor web across toward the index finger.',
    functionDesc:
      'Power grip and thumb opposition, sculpting the large plump teardrop pad at the base of the thumb on the palm.',
    howToDraw:
      'Draw the biggest lush teardrop on the palm; from the back of the hand, squeezing thumb to index pops an oval triangle web pad.',
    watchOut: 'Sticking a thin stick thumb directly off a flat palm plank without a thick thenar base.',
  },
  arm_hand_hypothenar: {
    shortTitle: 'Hand: Pinky Pad (Hypothenar) & Finale',
    title: 'Step 19: Hypothenar Edge & Interossei',
    attachment:
      'Run as a slim cushion along the pinky palm border from wrist to pinky base; interossei pad the spaces between metacarpal shafts.',
    functionDesc:
      'Cushion the karate-chop edge of the hand and cup the palm hollow between thenar and hypothenar pads.',
    howToDraw:
      'Slim outer hypothenar cushion + lush thumb thenar + knuckle shelf curve the entire palm naturally like a shallow bowl.',
    watchOut: 'Drawing the palm as a stiff flat board with zero center hollow.',
  },

  // ======================== hand_single (9 steps) ========================
  hand_bones_palm: {
    shortTitle: 'Forearm, Wrist & Metacarpals',
    title: 'Step 1: Forearm (Radius/Ulna), Carpals & Metacarpals',
    attachment:
      'Radius (thumb side) and ulna (pinky side) meet eight compact carpal bones fanning into 5 metacarpal shafts (with the thumb’s 1st metacarpal hinged far lower and freer).',
    functionDesc:
      'Establishes the cupped palm wedge and curved knuckle arch peaking at the middle finger.',
    howToDraw:
      'Block the palm as a slight beveled trapezoid rather than a flat square; trace the curved knuckle arc and taper to wrist.',
    watchOut: 'Aligning all four finger knuckles on a dead straight horizontal line.',
  },
  hand_bones_fingers: {
    shortTitle: 'Phalanges & Opposable Thumb',
    title: 'Step 2: Finger Phalanges (Fan & 3 Joints)',
    attachment:
      'Three phalanges per long finger and 2 sturdy segments on the thumb (seated lower and rotated ~90° facing the palm!).',
    functionDesc:
      'When curling shut, fingers converge radially toward a common wrist focal point rather than folding strictly parallel.',
    howToDraw:
      'Use clean proportions: middle finger ≈ palm length; each phalanx steps shorter distally (~1 : 0.6 : 0.4).',
    watchOut: 'Drawing uniform sausage thickness or curling fingers strictly parallel.',
  },
  hand_forearm_deep_flexors: {
    shortTitle: 'Forearm: Deep Flexors into Palm',
    title: 'Step 3: Deep Finger Flexors & Pronator Quadratus',
    attachment:
      'Lie along the anterior radius and ulna and thread long tendons straight through the carpal tunnel into the palm and fingertips.',
    functionDesc:
      'Curl all finger joints into a fist; muscle bellies taper sharply into tight tendon cords across the flat wrist.',
    howToDraw:
      'Show the forearm mass narrowing abruptly into a flat wrist while tendons pull into the center of the palm.',
    watchOut: 'Detaching the hand as if fingers curled solely from intrinsic palm muscles.',
  },
  hand_forearm_sup_flexors: {
    shortTitle: 'Forearm: Superficial Wrist Flexors',
    title: 'Step 4: Wrist Flexors & Palmaris Longus',
    attachment:
      'Blanket the anterior forearm and anchor directly onto the carpal bones and central palmar fascia.',
    functionDesc:
      'Flex and tilt the entire wrist; sharp longitudinal tendon cords pop out cleanly along the inner wrist center.',
    howToDraw:
      'Indicate 1–2 crisp central wrist tendons crossing directly into the heel of the palm.',
    watchOut: 'Drawing the inner wrist transition as a smooth featureless pipe.',
  },
  hand_forearm_thumb_ext: {
    shortTitle: 'Forearm: Oblique Thumb Tendons',
    title: 'Step 5: Deep Thumb Extensors (Snuffbox)',
    attachment:
      'Emerge from the lower third of the forearm and step diagonally across the radius straight onto the thumb base and phalanges.',
    functionDesc:
      'Bridge the outer forearm ridge directly to the thumb, forming an angled bump above the wrist and the anatomical snuffbox tendons.',
    howToDraw:
      'Always bridge the oblique tendon band from forearm onto the back of the thumb to tie forearm and hand together.',
    watchOut: 'Skipping this diagonal forearm-to-thumb crossover.',
  },
  hand_forearm_extensors: {
    shortTitle: 'Forearm: Dorsal Extensors to Knuckles',
    title: 'Step 6: Dorsal Wrist & Finger Extensors',
    attachment:
      'Run down the outer/back forearm, pass beneath the wrist retinaculum, and fan across the back of the hand to the knuckles.',
    functionDesc:
      'Extend wrist and fingers; appear across the back of the hand as radiating tendon cords heading to knuckles 2–5.',
    howToDraw:
      'Trace radiating extensor tendons fanning from mid-wrist across the back of the hand to each knuckle.',
    watchOut: 'Treating the back of the hand as a smooth pad disconnected from forearm muscles.',
  },
  hand_interossei: {
    shortTitle: 'Interossei & Thumb Web',
    title: 'Step 7: Dorsal Interossei & First Web Cushion',
    attachment:
      'Fill all gaps between the 5 metacarpals; the 1st dorsal interosseous builds a fleshy triangle between thumb and index metacarpals.',
    functionDesc:
      'Spread and close the fingers, softening the bony back of the hand and puffing the thumb web pad.',
    howToDraw:
      'Pinching thumb to index immediately pushes up a neat oval pad on the back of the hand in the thumb-index web!',
    watchOut: 'Leaving a deep hollowed skeletal pit between thumb and index shafts.',
  },
  hand_thenar: {
    shortTitle: 'Thumb Teardrop Pad (Thenar)',
    title: 'Step 8: Thenar Eminence',
    attachment:
      'Blanket the 1st metacarpal with a broad teardrop cushion from wrist center to thumb base, bridged by adductor pollicis.',
    functionDesc: 'Provides clamping strength and forms the dominant curved mass of the anterior palm.',
    howToDraw:
      'Give the thenar generous teardrop fullness spanning nearly half the palm width and projecting forward in profile.',
    watchOut: 'Attaching the thumb directly off a thin plank edge without a lush thenar base.',
  },
  hand_hypothenar: {
    shortTitle: 'Pinky Edge (Hypothenar — Finale)',
    title: 'Step 9: Hypothenar Eminence',
    attachment:
      'Stretches as a sleek longitudinal pad from the pisiform wrist bone along the outer pinky palm border to the 5th knuckle.',
    functionDesc:
      'Softens the pinky edge of the hand and cups the center palm opposite the thenar pad.',
    howToDraw:
      'Curve the outer pinky border gently convex from wrist up to the 5th knuckle, tapering right before the pinky.',
    watchOut: 'Making the outer pinky border a rigid straight plank.',
  },

  // ======================== lower_leg_single (13 steps) ========================
  leg_bones_knee: {
    shortTitle: 'Knee, Tibia & Fibula',
    title: 'Step 1: Knee Hinge & Two Shin Bones',
    attachment:
      'The tibia rides subcutaneously down its sharp anterior shin crest into the HIGHER inner ankle; the fibula anchors posterolaterally and drops LOWER into the outer ankle!',
    functionDesc:
      'In profile the knee steps slightly back; the ankle bones ALWAYS slant obliquely: inner higher, outer lower.',
    howToDraw:
      'Sweep a gentle S-curve down the anterior tibia ridge. Suggest the knee as an angular bevel — never a round circle!',
    watchOut: 'Drawing inner and outer ankle bumps level horizontally.',
  },
  leg_bones_foot: {
    shortTitle: 'Foot Skeleton (Heel, Arch, Toes)',
    title: 'Step 2: Foot Bones',
    attachment:
      'The calcaneus levers backward as the heel; the metatarsal arch lifts high on the big-toe side and slopes flush down on the pinky edge.',
    functionDesc: 'Creates the springy medial arch and beveled wedge of the instep.',
    howToDraw:
      'Construct the foot as an angled wedge with a clear heel block behind and big toe separated cleanly from the 4-toe fan.',
    watchOut: 'Drawing a symmetrical flat shoe-sole wedge with zero inner arch lift.',
  },
  leg_deep_posterior: {
    shortTitle: 'Popliteus & Deep Calf Layer',
    title: 'Step 3: Deep Posterior Lower Leg',
    attachment:
      'Fill the deep rear bed between tibia and fibula, routing their tendons cleanly behind the inner ankle bone into the sole.',
    functionDesc:
      'Curl the toes, support the foot arch, and unlock the knee (popliteus).',
    howToDraw:
      'Though tucked under soleus and gastrocnemius, they fill the lower medial hollow right behind the inner ankle.',
    watchOut: 'Leaving an empty void immediately behind the inner ankle bone.',
  },
  leg_soleus: {
    shortTitle: 'Soleus (Under Calf Heart)',
    title: 'Step 4: Soleus Muscle',
    attachment:
      'Attaches to both lower-leg bones below the knee as a broad flat sheet feeding directly into the Achilles tendon.',
    functionDesc:
      'Peeks out visibly along both sides in the lower half of the shin below the gastrocnemius bellies!',
    howToDraw:
      'Provides the clean lower bevel tapering toward the ankle so the calf doesn’t end like an abrupt balloon.',
    watchOut: 'Drawing a high bulbous calf ball sitting on top of a matchstick lower shin.',
  },
  leg_gastrocnemius: {
    shortTitle: 'Gastrocnemius (Calf Heart)',
    title: 'Step 5: Gastrocnemius & Plantaris',
    attachment:
      'Two stout heads originate ABOVE the knee on the femur and bridge down across the back of the knee joint.',
    functionDesc:
      'Raises the heel! Its INNER (medial) head hangs LOWER and fuller than the higher outer head!',
    howToDraw:
      'From behind, form an asymmetrical inverted heart: outer peak higher, inner belly lower. In side view, bow backward cleanly to balance the forward thigh arc.',
    watchOut: 'Drawing left and right calf bellies symmetrical at identical height.',
  },
  leg_achilles: {
    shortTitle: 'Achilles Tendon',
    title: 'Step 6: Achilles (Calcaneal) Tendon',
    attachment:
      'Unites gastrocnemius and soleus into a flat cord anchoring solidly into the back projection of the heel bone.',
    functionDesc:
      'Transmits push-off power to the foot and carves a straight taut rear silhouette above the heel.',
    howToDraw:
      'From the upper rear calf bulge, sweep a crisp concave/straight cord line down to the heel with clean hollows flanking it before each ankle.',
    watchOut: 'Dragging fleshy calf thickness straight down to the heel without a slim tendon neck.',
  },
  leg_tibialis_anterior: {
    shortTitle: 'Tibialis Anterior (Beside Shin Crest)',
    title: 'Step 7: Tibialis Anterior',
    attachment:
      'Rides along the OUTER face of the bare shin ridge, then crosses obliquely forward at the ankle onto the inner edge of the foot!',
    functionDesc:
      'Lifts the foot upward and cushions the outer shin wall while keeping the inner bony tibia ridge crisp under skin.',
    howToDraw:
      'Remember front-view asymmetry: bony/straighter on the inside (with low calf peek below), gently curved high on the outside, crossing via an oblique instep tendon.',
    watchOut: 'Bulging the anterior muscle symmetrically on both sides of the shin crest.',
  },
  leg_extensors_long: {
    shortTitle: 'Long Toe Extensors',
    title: 'Step 8: Long Digital & Big-Toe Extensors',
    attachment:
      'Descend laterally alongside tibialis anterior, splitting into an instep fan of tendons to every toe.',
    functionDesc: 'Pull the toes upward; lifting the big toe pops its crisp central tendon along the arch.',
    howToDraw:
      'Place 1–2 taut tendon ticks heading to the big toe and mid-instep to bring the foot top to life.',
    watchOut: 'Drawing a totally slick pillowy instep with zero ankle-to-toe tendon flow.',
  },
  leg_fibularis_longus: {
    shortTitle: 'Fibularis Longus (Outer Mid-Shin)',
    title: 'Step 9: Fibularis Longus',
    attachment:
      'Starts at the fibular head just below the outer knee, runs straight down the lateral seam, and hooks behind the outer ankle.',
    functionDesc:
      'Steadies the foot arch and forms a crisp vertical strap dividing the outer side profile of the shin!',
    howToDraw:
      'In profile, it cleanly splits anterior shin curve (front), fibular strap (center), and calf/soleus (back).',
    watchOut: 'Drawing the lateral lower leg as a featureless round pipe.',
  },
  leg_fibularis_brevis: {
    shortTitle: 'Fibularis Brevis & Tertius',
    title: 'Step 10: Fibularis Brevis & Tertius',
    attachment:
      'Brevis tucks under longus to anchor on the pinky base bump; tertius runs down front to the 5th metatarsal base.',
    functionDesc: 'Prevent ankle roll and create the crisp step at the outer base of the pinky toe.',
    howToDraw:
      'Add the subtle bony/tendinous step just forward and below the outer ankle along the outer foot border.',
    watchOut: 'Drawing the outer foot edge as a flat ruler with zero pinky-base flare.',
  },
  leg_foot_dorsal: {
    shortTitle: 'Instep Pad (Short Extensors)',
    title: 'Step 11: Soft Dorsal Foot Cushion',
    attachment:
      'A compact flat pad sitting on the outer instep right ahead of the outer ankle fanning toward toes 1–4.',
    functionDesc: 'Pads the outer hollow forward of the lateral malleolus on the bony foot wedge.',
    howToDraw:
      'In side and 3/4 views, include that gentle pillow just ahead of the outer ankle bone on the upper instep.',
    watchOut: 'Carving an empty skeletal pit directly in front of the outer ankle.',
  },
  leg_foot_medial: {
    shortTitle: 'Medial Arch & Big Toe',
    title: 'Step 12: Inner Arch & Big-Toe Pad',
    attachment:
      'Runs along the entire medial border from heel to big-toe base, padding underneath the bony arch.',
    functionDesc: 'Cushions the high inner arch and feeds the broad ball under the big toe.',
    howToDraw:
      'Always keep the medial foot edge lifted into a clear smooth wave from heel into the big-toe ball.',
    watchOut: 'Flattening the entire inner foot edge onto the ground like a flipper.',
  },
  leg_foot_plantar: {
    shortTitle: 'Sole & Pinky Border (Leg Finale)',
    title: 'Step 13: Lateral Ground Border, Sole & Toes',
    attachment:
      'The outer abductor strip runs flat along the floor from heel to pinky toe while plantar muscles pad the sole weight points.',
    functionDesc: 'Anchor the full outer edge firmly on the floor and flex toes during push-off.',
    howToDraw:
      'Plant weight on 3 points: heel, big-toe ball, and full pinky edge. Group toes as 1 big toe + stepped 4-toe fan.',
    watchOut: 'Drawing 5 identical straight fingers instead of a tapered stepped toe cascade.',
  },

  // ======================== foot_single (9 steps) ========================
  foot_bones_arch: {
    shortTitle: 'Shin, Heel, Talus & Metatarsals',
    title: 'Step 1: Shin (Tibia/Fibula), Tarsals & Metatarsals',
    attachment:
      'Tibia and fibula clasp the talus in the ankle mortise, the heel projects backward as a lever, and 5 metatarsals slope forward into a faceted wedge.',
    functionDesc:
      'Forms a high medial arch from heel to big toe contrasted against a low flat slope along the pinky edge.',
    howToDraw:
      'Think of the foot core as a faceted wedge: tall arched ridge inside, low flat bevel sloping down outside.',
    watchOut: 'Drawing both medial and lateral sides of the foot at identical height.',
  },
  foot_bones_toes: {
    shortTitle: 'Toe Phalanges (1 Big + 4 Fan)',
    title: 'Step 2: Toe Phalanges',
    attachment:
      'A stout 2-joint big toe points straight ahead while the 4 smaller toes step diagonally back with slight downward curl.',
    functionDesc: 'Broaden anterior contact and act as push-off springs.',
    howToDraw:
      'Separate the big straight hallux clearly from the unified stepped fan of the 4 lesser toes.',
    watchOut: 'Drawing 5 long finger-like toes splayed out symmetrically.',
  },
  foot_shin_deep_flexors: {
    shortTitle: 'Shin: Deep Flexors under Arch',
    title: 'Step 3: Deep Posterior Shin & Toe Flexors',
    attachment:
      'Rest deep along the posterior tibia and fibula and hook behind the INNER ankle bone straight beneath the arch and toes.',
    functionDesc:
      'Suspend the foot arch from below like a sling and curl toes downward during push-off.',
    howToDraw:
      'Show the soft tendon bridge wrapping cleanly behind the inner ankle malleolus into the arch hollow.',
    watchOut: 'Leaving an empty skeletal gap directly beneath the inner ankle.',
  },
  foot_shin_calf_achilles: {
    shortTitle: 'Shin: Calf & Achilles into Heel',
    title: 'Step 4: Soleus, Gastrocnemius & Achilles Tendon',
    attachment:
      'Lower-leg calf muscles funnel down into the thick Achilles tendon and anchor directly onto the back of the heel bone.',
    functionDesc:
      'Main plantarflexion lever; forms a crisp vertical silhouette line behind the ankle above the heel.',
    howToDraw:
      'Taper the calf down into the tight Achilles cord landing cleanly onto the heel, carving hollows behind both ankles.',
    watchOut: 'Dropping bulky calf bellies straight onto the heel without a tendon stalk.',
  },
  foot_shin_anterior: {
    shortTitle: 'Shin: Anterior Tendons onto Instep',
    title: 'Step 5: Tibialis Anterior & Long Toe Extensors',
    attachment:
      'Run down the front shin beside the tibia crest, bend sharply across the front ankle fold onto the inner arch and all 5 toes.',
    functionDesc:
      'Pull the toes and foot upward; sharp tendons bowstring cleanly across the front of the ankle and instep.',
    howToDraw:
      'Draw crisp ~90° tendon cords crossing the front ankle crease toward the big toe and 2–5 toes.',
    watchOut: 'Merging the front shin and dorsal foot without an ankle crease tendon turn.',
  },
  foot_shin_fibularis: {
    shortTitle: 'Shin: Fibularis behind Outer Ankle',
    title: 'Step 6: Fibularis Longus, Brevis & Tertius',
    attachment:
      'Descend along the lateral fibula, hook behind the OUTER ankle malleolus, and anchor onto the 5th metatarsal base and sole.',
    functionDesc:
      'Lock lateral balance and tie the outer lower leg contour smoothly around the outer ankle into the foot’s outer rim.',
    howToDraw:
      'Connect the lateral shin contour behind the outer ankle bone toward the stepped flare at the 5th metatarsal base.',
    watchOut: 'Floating the outer ankle bone as a detached marble with no lateral tendon link.',
  },
  foot_dorsal: {
    shortTitle: 'Instep Pad (Short Extensors)',
    title: 'Step 7: Soft Dorsal Foot Cushion',
    attachment:
      'Rests on the outer dorsal arch right in front of the outer ankle, sending fine tendons to toes 1–4.',
    functionDesc: 'Softens the step from ankle onto the outer instep in side and top views.',
    howToDraw:
      'Always add a modest soft pad immediately ahead of the outer ankle malleolus.',
    watchOut: 'Leaving a sunken concave pit ahead of the outer ankle.',
  },
  foot_medial: {
    shortTitle: 'Inner Arch & Big Toe',
    title: 'Step 8: Medial Arch & Hallux Muscles',
    attachment:
      'Runs as a fleshy cushion all along the inner border from heel into the big-toe ball.',
    functionDesc: 'Shapes the lifted inner arch and thick pad beneath the first metatarsal head.',
    howToDraw:
      'In medial view, trace two crisp curves: the lifted arch hollow mid-foot and the firm pad behind the big toe.',
    watchOut: 'Dropping the entire medial arch flat onto the ground line.',
  },
  foot_plantar: {
    shortTitle: 'Outer Edge & Sole (Finale)',
    title: 'Step 9: Lateral Support & Plantar Sole',
    attachment:
      'Outer abductor pads the pinky edge from heel to 5th toe while plantar muscles cushion the sole beneath.',
    functionDesc: 'Rest the entire outer edge flush on the floor in contrast to the lifted inner arch.',
    howToDraw:
      'Draw full floor contact from heel to pinky edge with a slight flare at the 5th metatarsal base.',
    watchOut: 'Drawing the bottom sole as a flat uniform oval with no medial arch cutout.',
  },

  // ======================== head_neck (13 steps) ========================
  head_cranium: {
    shortTitle: 'Cranium & Cheekbones',
    title: 'Step 1: Braincase & Upper Facial Mask',
    attachment:
      'A spherical vault sliced flat along both temples, fitted with deep boxy eye sockets and projecting zygomatic cheekbones.',
    functionDesc:
      'Defines 3D head orientation: flat temporal side planes, strong brow shelf, and crisp cheekbone ledge.',
    howToDraw:
      'A Loomis ball with sliced flat temple planes matches real skull geometry directly; keep brows overhanging sockets.',
    watchOut: 'Drawing the skull as a flat oval egg with no flat side planes at the temples.',
  },
  head_mandible: {
    shortTitle: 'Mandible (Jaw Horseshoe)',
    title: 'Step 2: Mandible & Hyoid Bone',
    attachment:
      'The U-shaped lower jaw hinges right in front of the ear canal, drops to a crisp jaw corner, and swings forward into a faceted chin.',
    functionDesc: 'Opens the mouth and builds the entire lower facial silhouette in profile and 3/4.',
    howToDraw:
      'Anchor a clear jaw angle directly beneath the ear plus a squared/tapered chin — jaw sharpness sets character age & style.',
    watchOut: 'Smearing the jawline into one rubbery loop from ear to chin with no jaw corner.',
  },
  head_bones_neck: {
    shortTitle: 'Cervical Spine, Clavicles & Sternum',
    title: 'Step 3: Cervical Vertebrae & Clavicle Base',
    attachment:
      'Seven cervical vertebrae sweep forward in a subtle arc from upper back to skull base; the 1st rib and sternum slant forward/down like a shirt collar.',
    functionDesc: 'Cantilevers the head naturally forward — a neck almost never sits vertically at 90°!',
    howToDraw:
      'Always tilt the neck axis gently forward; the back hairline sits noticeably HIGHER than the chin base.',
    watchOut: 'Planting the head on a stiff vertical pipe or setting front & back neck bases level.',
  },
  head_scalenes_splenius: {
    shortTitle: 'Scalenes & Splenius (Neck Core)',
    title: 'Step 4: Deep Neck Cylinder (Scalenes & Splenius)',
    attachment:
      'Scalenes drop from neck vertebrae onto ribs 1–2 while splenius straps sweep upward to the occiput behind.',
    functionDesc: 'Form the sturdy tilted inner cylinder of the neck and extend the head backward.',
    howToDraw:
      'First build a clean tilted cylinder, then wrap the diagonal SCM straps and trapezius hood around it.',
    watchOut: 'Sketching the neck as two flat floating outlines without an underlying cylinder.',
  },
  head_hyoid_throat: {
    shortTitle: 'Chin Floor & Throat Column',
    title: 'Step 5: Submental Floor & Hyoid Straps',
    attachment:
      'Mylohyoid stretches a flat shelf from inside the chin back to the throat; infrahyoid straps descend in front over the windpipe down to sternum and scapula.',
    functionDesc:
      'Carve the crisp under-jaw shadow shelf and enclose the trachea / Adam’s apple down the front throat.',
    howToDraw:
      'Always keep a distinct triangular shadow plane underneath the mandible separating chin from vertical throat.',
    watchOut: 'Connecting chin tip straight down the front contour of the neck with no under-chin plane.',
  },
  head_scm: {
    shortTitle: 'Neck Straps (SCM)',
    title: 'Step 6: Sternocleidomastoid (SCM)',
    attachment:
      'Descends from the mastoid bump BEHIND the ear diagonally forward in two heads right into the jugular notch at clavicle center!',
    functionDesc: 'Rotates the head to the opposite side; the stretched strap pulls tight visually on head turn.',
    howToDraw:
      'In anime, one delicate diagonal stroke from behind the ear toward the jugular notch on the stretched side does the trick.',
    watchOut: 'Anchoring the neck strap to the jaw angle or cheeks instead of behind the ear.',
  },
  head_traps: {
    shortTitle: 'Trapezius (Neck-to-Shoulder Slope)',
    title: 'Step 7: Upper Trapezius on Neck',
    attachment:
      'Hooks high onto the occiput, hugs the posterolateral neck, and sweeps down onto the outer clavicles.',
    functionDesc: 'Links the back of the neck cleanly into the shoulders with a sloped collar silhouette.',
    howToDraw:
      'In side and 3/4 views, drop the trapezius slope behind the SCM, creating the small hollow triangle above the clavicle.',
    watchOut: 'Sticking a vertical cylinder neck straight into flat shoulders at a 90° corner.',
  },
  head_temporalis: {
    shortTitle: 'Temporalis Muscle',
    title: 'Step 8: Temporalis Muscle',
    attachment:
      'Fans across the broad lateral temple basin and dives beneath the zygomatic arch onto the lower jaw.',
    functionDesc: 'Closes the jaw forcefully and fills the flat side plane behind the eyes.',
    howToDraw:
      'Explains why the temple turns sharply into shadow just past the brow tail — light breaks cleanly along the temporal ridge!',
    watchOut: 'Wrapping forehead straight round to back of skull with no flat temporal corner.',
  },
  head_masseter: {
    shortTitle: 'Masseter (Jaw Angle Muscle)',
    title: 'Step 9: Masseter Muscle',
    attachment:
      'Drops as a dense rectangular pad from the zygomatic arch straight onto the outer angle of the jaw ahead of the ear.',
    functionDesc: 'Delivers bite power and builds the crisp, strong back-jaw plane.',
    howToDraw:
      'Separates the shadowed side jaw/cheek plane cleanly from the front-facing plane around the mouth.',
    watchOut: 'Puffing low cheek fullness all the way to the mouth or leaving the jaw corner empty.',
  },
  head_orbicularis_oculi: {
    shortTitle: 'Orbicularis Oculi & Brow',
    title: 'Step 10: Orbital & Glabella Region',
    attachment:
      'Blankets the bony eye rim as a broad flat ring while corrugator draws inner brows together.',
    functionDesc: 'Closes eyelids, squints, and knits vertical brow creases when frowning.',
    howToDraw:
      'Remember the eye socket is recessed and the upper eyelid wraps around a real SPHERICAL eyeball!',
    watchOut: 'Drawing anime eyes like flat decals pasted onto a wall with no lid wrap or brow ridge.',
  },
  head_mouth_chin: {
    shortTitle: 'Mouth Cylinder & Chin Pad',
    title: 'Step 11: Orbicularis Oris & Chin',
    attachment:
      'The ring muscle of the mouth wraps around the curved dental barrel while mentalis and lip depressors bridge down into the chin pad.',
    functionDesc: 'Shape lips, pout, and form the characteristic dimple/step below the lower lip.',
    howToDraw:
      'Crucial 3D secret: the mouth sits on a CONVEX curved dental barrel! In 3/4 view, the near half of the lips spans wider while the far corner foreshortens sharply around the cylinder.',
    watchOut: 'Drawing lips as a flat straight slit on a flat face board.',
  },
  head_cheeks_nose: {
    shortTitle: 'Cheeks, Smile & Nose Wings',
    title: 'Step 12: Zygomaticus, Buccinator & Nasal Group',
    attachment:
      'Zygomaticus straps pull upward from cheekbones into lip corners; buccinator forms the cheek wall back to the masseter.',
    functionDesc: 'Lift mouth corners in a smile, puff cheeks up under the lower eyelids, and flare nostrils.',
    howToDraw:
      'During a broad smile, the cheeks bunch upward onto the cheekbones and gently push up the lower eyelids!',
    watchOut: 'Pulling mouth corners wide while leaving cheeks and lower lids stiff and unmoved.',
  },
  head_frontalis_final: {
    shortTitle: 'Frontalis & Scalp (Head Finale)',
    title: 'Step 13: Frontalis, Occipitalis & Galea',
    attachment:
      'The frontalis forehead sheet rises from the eyebrows into the broad fibrous scalp cap stretching back to the occiput.',
    functionDesc: 'Raises eyebrows in surprise and creates horizontal forehead creases.',
    howToDraw:
      'Completes the unified skull volume, reminding you the upper forehead closely follows solid cranial bone.',
    watchOut: 'Leaving eyebrows frozen flat during strong surprise or fear expressions.',
  },
};
