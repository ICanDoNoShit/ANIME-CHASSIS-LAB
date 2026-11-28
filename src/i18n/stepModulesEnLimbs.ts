export interface StepEnText {
  shortTitle: string;
  title: string;
  attachment: string;
  functionDesc: string;
  howToDraw: string;
  watchOut: string;
}

export const STEP_ITEMS_EN_LIMBS: Record<string, StepEnText> = {
  // ======================== full_leg_single (31 steps) ========================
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
  fullleg_deep_rotators: {
    shortTitle: 'Piriformis & Deep Trochanter Rotators',
    title: 'Step 5: Deep External Hip Rotators',
    attachment:
      'Fan across the rear pelvis from sacrum straight onto the greater trochanter beneath gluteus maximus.',
    functionDesc: 'Rotate the femur outward and lock the ball head firmly inside the pelvic socket.',
    howToDraw: 'Clearly visible before gluteal layers blanket the rear hip.',
    watchOut: 'Forgetting the deep rear pelvic linkage anchoring the trochanter.',
  },
  fullleg_gluteus_minimus: {
    shortTitle: 'Gluteus Minimus (Deep Side Hip)',
    title: 'Step 6: Gluteus Minimus',
    attachment: 'Sits directly against the outer iliac blade underneath gluteus medius down to the trochanter.',
    functionDesc: 'Steadies pelvic tilt mid-stride and establishes deep side-hip thickness.',
    howToDraw: 'Visible prior to gluteus medius wrapping the iliac wing.',
    watchOut: 'Skipping the deep lateral hip foundation underneath gluteus medius.',
  },
  fullleg_gluteus_medius: {
    shortTitle: 'Gluteus Medius (Upper Hip Shelf)',
    title: 'Step 7: Gluteus Medius',
    attachment:
      'Blankets gluteus minimus over the upper iliac crest down onto the top of the greater trochanter.',
    functionDesc: 'Forms the rounded upper-lateral hip silhouette above gluteus maximus.',
    howToDraw: 'Gives the rounded upper hip pad right above the trochanter.',
    watchOut: 'Sinking the upper lateral hip wall inward.',
  },
  fullleg_tfl: {
    shortTitle: 'TFL (Lateral Bridge Across Knee)',
    title: 'Step 8: Tensor Fasciae Latae & IT Band',
    attachment:
      'Starts at the front pelvic corner (ASIS), rides past the trochanter, and feeds into the long flat IT band anchoring just BELOW the outer knee onto the tibia.',
    functionDesc:
      'Tensions the entire outer thigh and spans a mechanical bridge across the outer knee joint directly onto the shin bone.',
    howToDraw:
      'Draw the small TFL teardrop right under the ASIS corner trailing down as a clean flat strap past the outer kneecap.',
    watchOut: 'Forgetting the flat fascia bridge tying the outer thigh down onto the lower leg.',
  },
  fullleg_gluteus_maximus: {
    shortTitle: 'Gluteus Maximus (Over Rotators)',
    title: 'Step 9: Gluteus Maximus',
    attachment:
      'Sweeps obliquely from sacrum across deep rotators and trochanter into the outer thigh fascia.',
    functionDesc: 'Drives powerful hip extension backward and ties torso seamlessly to thigh.',
    howToDraw:
      'Sweep its lower curve obliquely up/out into the outer thigh rather than circling a sphere.',
    watchOut: 'Slicing the glute off from the rear thigh with a closed circular outline.',
  },
  fullleg_adductors_deep: {
    shortTitle: 'Deep Adductors (Magnus, Minimus & Brevis)',
    title: 'Step 10: Deep Adductor Thigh Wedge',
    attachment: 'Blanket the deep inner femur shaft from ischium/pubis almost down to the knee.',
    functionDesc: 'Provide the foundational deep inner-thigh shield underneath pectineus, longus & gracilis.',
    howToDraw: 'Full length is clearly visible before superficial adductors drape over the upper third.',
    watchOut: 'Thinking inner-thigh bulk only exists near the top groin.',
  },
  fullleg_adductors: {
    shortTitle: 'Pectineus & Adductor Longus (Front)',
    title: 'Step 11: Anterior Groin Adductors',
    attachment:
      'Overlay the deep adductors anteriorly/medially from pubis toward mid-femur.',
    functionDesc:
      'Build the primary upper medial curve of the thigh tapering smoothly above the knee.',
    howToDraw:
      'Place peak inner-thigh fullness in the upper third ahead of the medial quad teardrop.',
    watchOut: 'Carrying full groin thickness straight down to the knee like a pipe.',
  },
  fullleg_gracilis: {
    shortTitle: 'Gracilis (Inner Bridge to Shin)',
    title: 'Step 12: Gracilis Muscle',
    attachment:
      'Drops vertically down the inner wall of the thigh from the pubis and crosses behind the inner knee joint onto the upper medial shin.',
    functionDesc: 'Keeps the medial knee transition taut and clean.',
    howToDraw:
      'Spot the tight cord bundle right behind the flexed inner knee.',
    watchOut: 'Drawing the inner knee side like a smooth featureless log.',
  },
  fullleg_vastus_intermedius: {
    shortTitle: 'Vastus Intermedius (On Bone)',
    title: 'Step 13: Vastus Intermedius',
    attachment: 'Sheathes the anterior femur shaft cleanly underneath rectus femoris.',
    functionDesc: 'Establishes core anterior thigh fullness right atop the bone.',
    howToDraw: 'Clearly seen wrapping the bone before outer quad heads layer over it.',
    watchOut: 'Ignoring the deep anterior cushion on the femur.',
  },
  fullleg_vastus_lateralis: {
    shortTitle: 'Vastus Lateralis (Outer Quad Arc)',
    title: 'Step 14: Vastus Lateralis',
    attachment: 'Sweeps down from beneath the greater trochanter along a broad outer arc to the kneecap.',
    functionDesc: 'Builds the long convex lateral thigh curve peaking above mid-thigh.',
    howToDraw: 'Keep the outer thigh sweep broad and high, tapering gracefully toward the outer knee.',
    watchOut: 'Matching outer thigh peak height identically to the low inner teardrop.',
  },
  fullleg_vastus_medialis: {
    shortTitle: 'Vastus Medialis (Inner Knee Teardrop)',
    title: 'Step 15: Vastus Medialis',
    attachment:
      'Wraps the lower medial femur to overhang the inner upper edge of the kneecap as a low teardrop mass.',
    functionDesc:
      'Locks the kneecap medially and sits noticeably LOWER than the outer vastus lateralis.',
    howToDraw:
      'Always sit the inner "teardrop" lower than the outer vastus lateralis sweep.',
    watchOut: 'Aligning medial and lateral thigh bulges at identical heights above the knee.',
  },
  fullleg_rectus_femoris: {
    shortTitle: 'Rectus Femoris (Front Bridge Across Knee)',
    title: 'Step 16: Rectus Femoris & Patellar Ligament',
    attachment:
      'Drops from pelvis over vastus intermedius, flattens across the kneecap, and locks onto the tibial tuberosity of the SHIN.',
    functionDesc: 'Primary anterior bridge tying thigh directly to shin.',
    howToDraw:
      'Below the kneecap, indicate the short tight ligament strap tying into the upper front shin bump.',
    watchOut: 'Ending the anterior thigh cleanly above the knee with no link into the shin.',
  },
  fullleg_sartorius: {
    shortTitle: 'Sartorius (Diagonal Bridge Across Knee)',
    title: 'Step 17: Sartorius Muscle',
    attachment:
      'Twists diagonally from the front ASIS corner over quads & adductors, WRAPS behind the inner knee, and anchors onto the upper inner SHIN.',
    functionDesc: 'Physically stitches the front pelvis directly to the top of the tibia.',
    howToDraw:
      'Track its lower sweep curving behind the inner knee onto the upper shin below the kneecap.',
    watchOut: 'Stopping the sartorius halfway down the thigh or right at knee level.',
  },
  fullleg_semimembranosus: {
    shortTitle: 'Semimembranosus (Deep Inner Hamstring)',
    title: 'Step 18: Semimembranosus (Deep Layer)',
    attachment: 'Runs as a wide flat bed under semitendinosus behind the inner knee onto the medial tibia.',
    functionDesc: 'Forms the deep medial foundation behind the knee.',
    howToDraw: 'Seen clearly before slim semitendinosus overlays it.',
    watchOut: 'Flattening the rear medial thigh.',
  },
  fullleg_semitendinosus: {
    shortTitle: 'Semitendinosus (Inner Knee Cord)',
    title: 'Step 19: Semitendinosus Muscle',
    attachment: 'Rides over semimembranosus into a sharp cord anchoring onto the upper medial shin.',
    functionDesc: 'Forms the crisp medial wall of the rear knee V-fork.',
    howToDraw: 'Sharp inner tendon framing the back of the knee.',
    watchOut: 'Missing the inner rear knee tendon cord.',
  },
  fullleg_biceps_femoris: {
    shortTitle: 'Biceps Femoris (Outer Rear Bridge to Shin)',
    title: 'Step 20: Biceps Femoris',
    attachment:
      'Descends posterolaterally from sitting bone into a sharp tendon plugging straight into the FIBULAR HEAD on the lower leg.',
    functionDesc:
      'Partners with semitendinosus to build the rear knee V-fork into which the calf heads plug upward.',
    howToDraw:
      'In profile and rear 3/4, run its taut cord past the knee onto the upper-outer shin bump.',
    watchOut: 'Cutting off biceps femoris above the knee and losing its fibular attachment.',
  },
  fullleg_deep_posterior: {
    shortTitle: 'Popliteus & Deep Posterior Shin',
    title: 'Step 21: Popliteus & Deep Calf Layer',
    attachment:
      'Short popliteus crosses behind the knee from outer femur onto rear tibia; deeper toe/foot flexors route behind the inner ankle.',
    functionDesc: 'Unlocks the knee and braces the foot arch cleanly before soleus and gastrocnemius cover it.',
    howToDraw: 'Builds deep structural depth behind the knee before superficial calf muscles drape over.',
    watchOut: 'Leaving zero deep volume bridge behind the knee.',
  },
  fullleg_soleus: {
    shortTitle: 'Soleus (Wide Shin Foundation)',
    title: 'Step 22: Soleus Muscle',
    attachment:
      'Attaches to lower-leg bones over the deep layer as a broad sheet tapering into the Achilles tendon.',
    functionDesc: 'Peeks out visibly along both lower edges beneath the narrower gastrocnemius.',
    howToDraw: 'Gives the smooth lower-calf bevel down toward the ankle underneath the calf heart.',
    watchOut: 'Abruptly chopping off rear calf mass right below mid-shin.',
  },
  fullleg_gastrocnemius: {
    shortTitle: 'Gastrocnemius (Plugs ABOVE Knee)',
    title: 'Step 23: Gastrocnemius — The Knee-to-Calf Lock',
    attachment:
      'Both massive calf heads originate ON THE FEMUR ABOVE the knee joint, wedging UP into the V-fork between biceps femoris and semitendinosus.',
    functionDesc: 'Inner head hangs LOWER than the outer; blankets soleus superiorly.',
    howToDraw: 'Watch the top of the calf tuck inside the hamstring cords on knee bend.',
    watchOut: 'Starting the calf BELOW the knee crease — breaks the leg into two disconnected tubes.',
  },
  fullleg_achilles: {
    shortTitle: 'Achilles Tendon (Down to Heel)',
    title: 'Step 24: Achilles (Calcaneal) Tendon',
    attachment: 'Gathers calf pull into a flat rigid cord anchoring onto the back of the heel bone.',
    functionDesc: 'Carves the taut vertical rear ankle line and crisp side hollows before malleoli.',
    howToDraw: 'Sharply separate curved calf bellies from the slim straight tendon strap into the heel.',
    watchOut: 'Drooping soft calf curves all the way down to the heel.',
  },
  fullleg_tibialis_anterior: {
    shortTitle: 'Tibialis Anterior (Front Shin Crest)',
    title: 'Step 25: Tibialis Anterior',
    attachment:
      'Starts off outer upper tibia (neighboring IT band), hugs the shin ridge, and crosses medially onto the inner foot arch.',
    functionDesc: 'Extends anterior leg rhythm smoothly down the outer shin into the arch.',
    howToDraw: 'Sleek belly on upper-outer shin guiding an oblique tendon across the front ankle.',
    watchOut: 'Leaving the front shin totally flat or symmetrically bulged on both sides.',
  },
  fullleg_extensors_long: {
    shortTitle: 'Long Toe Extensors (Fan Across Instep)',
    title: 'Step 26: Long Digital & Hallucis Extensors',
    attachment: 'Descend beside tibialis anterior onto top foot arch, splitting into slender tendons toward all 5 toes.',
    functionDesc: 'Connect the front lower leg directly onto the toes across the ankle hinge.',
    howToDraw: 'Hint the taut big-toe tendon string and light central fan across the instep.',
    watchOut: 'Breaking the instep cleanly away from the shin with no connecting flow.',
  },
  fullleg_fibularis_deep: {
    shortTitle: 'Deep Fibularis (Brevis & Tertius)',
    title: 'Step 27: Fibularis Brevis & Tertius',
    attachment:
      'Lie directly on the lower fibula beneath fibularis longus, wrapping the outer ankle onto the pinky-toe base.',
    functionDesc: 'Brace the lateral ankle and clearly appear before fibularis longus blankets them.',
    howToDraw: 'Forms the subtle step right below/forward of the outer ankle to the 5th metatarsal base.',
    watchOut: 'Ignoring the deeper lateral muscle tucked underneath fibularis longus.',
  },
  fullleg_fibularis: {
    shortTitle: 'Fibularis Longus (Outer Seam)',
    title: 'Step 28: Fibularis Longus',
    attachment:
      'Starts on the fibular head (meeting biceps femoris & IT band) over brevis and runs down behind the outer ankle into the sole.',
    functionDesc: 'Completes the unbroken lateral zipper from ASIS/TFL down the entire leg.',
    howToDraw: 'Trace that continuous lateral seam running mid-thigh, past the knee, down mid-shin.',
    watchOut: 'Losing alignment between lateral thigh plane and lateral shin plane in side view.',
  },
  fullleg_foot_deep: {
    shortTitle: 'Foot: Interossei & Deep Sole',
    title: 'Step 29: Deep Foot Interossei & Quadratus Plantae',
    attachment: 'Pack spaces between metatarsals and form the deep inner arch sling underneath the sole.',
    functionDesc: 'Support transverse/longitudinal arches before dorsal and superficial sole pads cover them.',
    howToDraw: 'Fill out deep foot density directly between the slender metatarsal shafts.',
    watchOut: 'Treating the sole as one flat slab.',
  },
  fullleg_foot_dorsal: {
    shortTitle: 'Foot: Soft Instep Pad',
    title: 'Step 30: Dorsal Foot Extensors',
    attachment: 'Pad the outer dorsal arch immediately in front of the lateral ankle bone.',
    functionDesc: 'Softens the transition from ankle onto outer instep.',
    howToDraw: 'Add a modest soft pad immediately ahead of the outer ankle malleolus.',
    watchOut: 'Leaving an empty skeletal pit ahead of the outer ankle.',
  },
  fullleg_foot_finish: {
    shortTitle: 'Foot: Arch, Sole & Pinky Border (Finale)',
    title: 'Step 31: Inner Arch & Plantar Sole',
    attachment: 'Blanket the high medial arch to big toe, outer pinky rim, and weight-bearing sole.',
    functionDesc: 'Complete the unified mechanical column from pelvic crest (ASIS) down to toe pads.',
    howToDraw: 'Plant foot weight on tripod points (heel, big-toe ball, pinky edge).',
    watchOut: 'Drawing the foot as a stiff flat wedge bolted onto the ankle without an arch.',
  },

  // ======================== arm_single (24 steps) ========================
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
      'Drops from the coracoid process of the scapula down to the inner mid-shaft of the humerus.',
    functionDesc:
      'Draws the arm forward and inward; visibly pops inside the armpit when the arm raises.',
    howToDraw: 'Show a subtle sleek strap tucked between biceps and armpit hollow.',
    watchOut: 'Leaving a flat empty triangle inside a raised armpit.',
  },
  arm_brachialis: {
    shortTitle: 'Brachialis (Under Biceps)',
    title: 'Step 5: Brachialis Muscle',
    attachment:
      'Wraps the anterior lower half of the humerus directly beneath the biceps, anchoring onto the ulna below the elbow crease.',
    functionDesc:
      'Primary workhorse elbow flexor; pushes biceps forward and fills outer upper-arm width right above elbow.',
    howToDraw: 'Check the outer lower upper arm between biceps and triceps — a firm wedge peeks out there.',
    watchOut: 'Squishing biceps and triceps together with no brachialis spacer on the outer profile.',
  },
  arm_biceps: {
    shortTitle: 'Biceps Brachii',
    title: 'Step 6: Biceps Brachii',
    attachment:
      'Both heads originate high on the scapula and dive distally as one tendon onto the RADIUS just below the elbow bend.',
    functionDesc: 'Flexes the elbow and supinates the palm upward.',
    howToDraw: 'Draw an elongated spindle tucking between pec and deltoid, tapering into the forearm crease.',
    watchOut: 'Drawing a round ball sitting awkwardly mid-humerus.',
  },
  arm_triceps: {
    shortTitle: 'Triceps Brachii (Rear Upper Arm)',
    title: 'Step 7: Triceps Brachii',
    attachment:
      'Long head drops from scapula beneath rear deltoid; lateral & medial heads arise distally; all converge onto a flat tendon at the elbow tip.',
    functionDesc: 'Extends the elbow and accounts for ~2/3 of upper-arm thickness.',
    howToDraw: 'Horseshoe fullness high up snapping into a flat tendon plane before the crisp elbow.',
    watchOut: 'Bulging soft rounded muscle right into the bony elbow point.',
  },
  arm_anconeus: {
    shortTitle: 'Anconeus (Elbow Wedge)',
    title: 'Step 8: Anconeus Muscle',
    attachment: 'A small triangular wedge bridging from the outer humeral epicondyle directly onto the rear ulna.',
    functionDesc: 'Assists elbow extension and softens the outer elbow seam.',
    howToDraw: 'Supplies the subtle triangular bevel beside the elbow on the pinky side.',
    watchOut: 'Notching a harsh empty cleft between triceps and forearm at the outer elbow.',
  },
  arm_supinator: {
    shortTitle: 'Supinator (Deepest Bone Wrap)',
    title: 'Step 9: Supinator Muscle',
    attachment:
      'Wraps tightly around the upper third of the radius directly on the bone beneath brachioradialis and extensors.',
    functionDesc: 'Rotates the radius and palm upward around the ulna.',
    howToDraw: 'Visible clearly around the upper bone core before forearm extensors cover it completely.',
    watchOut: 'Thinking upper forearm thickness consists purely of long wrist muscles.',
  },
  arm_pronator_quadratus: {
    shortTitle: 'Pronator Quadratus (Deep Wrist Strap)',
    title: 'Step 10: Pronator Quadratus',
    attachment:
      'Square deep strap spanning directly between lower radius and ulna right above the wrist beneath all flexor tendons.',
    functionDesc: 'Locks distal forearm bones together and turns palm face-down.',
    howToDraw: 'Only visible at this deep bone stage before flexor tendons drape over the wrist.',
    watchOut: 'Leaving distal forearm bones unbridged beneath flexor tendons.',
  },
  arm_flexors_deepest: {
    shortTitle: 'Deepest Finger & Thumb Flexors',
    title: 'Step 11: Flexor Digitorum Profundus & Pollicis Longus',
    attachment: 'Lie directly against anterior radius/ulna and send long tendons into fingertips.',
    functionDesc: 'Curl distal fingertips and form the deepest muscular bed on the anterior bones.',
    howToDraw: 'Visible cleanly across both forearm bones prior to middle-layer flexor coverage.',
    watchOut: 'Compressing the entire anterior forearm into one thin slab.',
  },
  arm_flexors_middle: {
    shortTitle: 'Middle Layer: Superficial Finger Flexor',
    title: 'Step 12: Flexor Digitorum Superficialis',
    attachment: 'Overlays the deepest flexors mid-forearm, routing tendons to middle finger phalanges.',
    functionDesc: 'Adds middle anterior forearm fullness before outer wrist flexors wrap over.',
    howToDraw: 'Builds the central tapering belly narrowing neatly toward the flat wrist.',
    watchOut: 'Treating superficial finger flexors as the outermost surface layer.',
  },
  arm_pronator_teres: {
    shortTitle: 'Pronator Teres (Oblique Anterior)',
    title: 'Step 13: Pronator Teres',
    attachment:
      'Sweeps OBLIQUELY from the inner humeral epicondyle across upper front forearm to mid-radius (tucking under brachioradialis).',
    functionDesc: 'Rotates palm face-down and carves the inner side of the front elbow V-pocket.',
    howToDraw: 'Never draw the front elbow crease as a flat cut — build the V-pocket where biceps dives in.',
    watchOut: 'Drawing a straight horizontal crease line across the inner elbow.',
  },
  arm_flexors_superficial: {
    shortTitle: 'Superficial Wrist Flexors',
    title: 'Step 14: Wrist Flexors & Palmaris Longus',
    attachment:
      'Outermost anterior layer running from inner humeral epicondyle down to wrist and palmar fascia.',
    functionDesc: 'Curl the wrist forward; central tendons pop crisply at the anterior wrist.',
    howToDraw: 'This inner flexor bulge sits SLIGHTLY LOWER than the outer brachioradialis peak.',
    watchOut: 'Placing inner flexor and outer brachioradialis peaks level with each other.',
  },
  arm_thumb_forearm_ext: {
    shortTitle: 'Deep Dorsal: Oblique Thumb Trio',
    title: 'Step 15: Deep Thumb & Index Extensors (Snuffbox)',
    attachment:
      'Originate straight off deep dorsal forearm bones (under finger extensors!) and wrap diagonally across the radius to thumb.',
    functionDesc: 'Exposed completely before superficial extensors cover them; build the snuffbox ridge at wrist.',
    howToDraw: 'Small diagonal swell just above thumb wrist links forearm to hand.',
    watchOut: 'Skipping this diagonal wrist overlap.',
  },
  arm_extensors_radial: {
    shortTitle: 'Radial Wrist Extensors',
    title: 'Step 16: Extensor Carpi Radialis Brevis & Longus',
    attachment: 'Run off outer humerus onto dorsal bases of index and middle metacarpals.',
    functionDesc: 'Tilt hand toward thumb and help build outer forearm curve.',
    howToDraw: 'Group smoothly off the outer elbow alongside brachioradialis.',
    watchOut: 'Keeping the upper forearm as slim as the wrist.',
  },
  arm_extensors_digits: {
    shortTitle: 'Finger Extensors (Back of Forearm)',
    title: 'Step 17: Extensor Digitorum & Digiti Minimi',
    attachment: 'Blanket deep thumb muscles down center-back forearm, splitting into 4 dorsal hand tendons.',
    functionDesc: 'Straighten fingers and radiate taut cords across the back of the hand.',
    howToDraw: 'Fan 3–4 light tendon strokes outward from mid-wrist toward knuckles.',
    watchOut: 'Drawing dorsal hand tendons strictly parallel.',
  },
  arm_ecu: {
    shortTitle: 'Extensor Carpi Ulnaris (Beside Bone)',
    title: 'Step 18: Extensor Carpi Ulnaris',
    attachment: 'Runs straight from outer elbow along the bare ulnar ridge to the pinky metacarpal.',
    functionDesc: 'Hugs the exposed ulna bone edge, carving the thin ulnar furrow down rear forearm.',
    howToDraw: 'Spot that crisp shallow groove elbow-to-pinky bordering flexors and extensors.',
    watchOut: 'Losing the crisp ulnar furrow along the pinky edge of the forearm.',
  },
  arm_brachioradialis: {
    shortTitle: 'Brachioradialis (Outer Bridge Over Elbow)',
    title: 'Step 19: Brachioradialis Muscle',
    attachment:
      'Outermost lateral ridge starting HIGH on humerus over supinator and radial extensors down to thumb-side radius.',
    functionDesc: 'Creates the bold interlock bridging upper arm smoothly into outer forearm.',
    howToDraw: 'Outer forearm swell starts ABOVE the elbow crease and laps over on elbow flex.',
    watchOut: 'Pinching the elbow crease thin like two linked sausages.',
  },
  arm_deltoid: {
    shortTitle: 'Deltoid (Outer Shoulder Cap)',
    title: 'Step 20: Deltoid Muscle',
    attachment:
      'Outermost shoulder cap wrapping clavicle, acromion, and scapular spine down onto mid-humerus over biceps, brachialis & triceps.',
    functionDesc: 'Lifts arm in all directions and anchors shoulder visually onto upper arm.',
    howToDraw: 'Drop the deltoid tip nearly halfway down humerus between biceps and triceps.',
    watchOut: 'Drawing a horizontal cut-off spherical shoulder pad.',
  },
  arm_hand_interossei: {
    shortTitle: 'Hand: Deep Interossei & Lumbricals',
    title: 'Step 21: Hand Interossei & Lumbricals',
    attachment: 'Fill deep gaps between all 5 metacarpals BEFORE palm pads cover them.',
    functionDesc: 'Spread/close fingers and pad the dorsal thumb-index web triangle.',
    howToDraw: 'Visible cleanly between metacarpals prior to thenar/hypothenar coverage.',
    watchOut: 'Leaving hollow skeletal pits between metacarpal shafts.',
  },
  arm_hand_adductor_pollicis: {
    shortTitle: 'Hand: Adductor Pollicis (Deep Web)',
    title: 'Step 22: Adductor Pollicis',
    attachment: 'Spans deep inside palm from 3rd metacarpal across to thumb base underneath superficial thenar.',
    functionDesc: 'Clamps thumb firmly against palm and thickens the thumb-index web.',
    howToDraw: 'Clearly seen deep inside the palm before outer thenar muscles blanket it.',
    watchOut: 'Treating the thumb web as empty thin skin.',
  },
  arm_hand_thenar: {
    shortTitle: 'Hand: Thumb Pad (Thenar)',
    title: 'Step 23: Superficial Thenar Eminence',
    attachment: 'Overlays adductor pollicis with a plump teardrop pad from wrist to thumb base.',
    functionDesc: 'Builds the broad curved thenar cushion dominating the palm silhouette.',
    howToDraw: 'Draw the biggest lush teardrop on the palm protruding cleanly in profile.',
    watchOut: 'Sticking a thin stick thumb directly off a flat palm plank.',
  },
  arm_hand_hypothenar: {
    shortTitle: 'Hand: Pinky Pad (Hypothenar — Finale)',
    title: 'Step 24: Hypothenar Eminence',
    attachment: 'Runs as a slim cushion along the pinky palm border from wrist to pinky base.',
    functionDesc: 'Cushions the pinky edge and cups the palm center opposite the thenar pad.',
    howToDraw: 'Slim outer hypothenar cushion + lush thenar curve the entire palm like a shallow bowl.',
    watchOut: 'Drawing the palm as a stiff flat board with zero center hollow.',
  },

  // ======================== hand_single (14 steps) ========================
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
  hand_pronator_quadratus: {
    shortTitle: 'Pronator Quadratus (Deep Wrist Lock)',
    title: 'Step 3: Pronator Quadratus on Distal Bones',
    attachment:
      'Compact square strap binding distal radius and ulna together directly above the wrist beneath every tendon.',
    functionDesc: 'Locks forearm bones at the wrist and rotates palm downward.',
    howToDraw: 'Only exposed at this deep bone stage before long flexors blanket the wrist.',
    watchOut: 'Thinking wrist bones rely solely on superficial tendons.',
  },
  hand_forearm_deep_flexors: {
    shortTitle: 'Forearm: Deepest Finger & Thumb Flexors',
    title: 'Step 4: Deep Flexor Digitorum & Pollicis Longus',
    attachment:
      'Rest against anterior radius/ulna atop pronator quadratus, threading tendons straight to fingertips.',
    functionDesc: 'Curl distal fingertips; visible clearly along bones before middle-layer flexors cover them.',
    howToDraw: 'Show forearm mass narrowing abruptly into a flat wrist while tendons pull into the palm.',
    watchOut: 'Detaching the hand as if fingers curled solely from intrinsic palm muscles.',
  },
  hand_forearm_mid_flexors: {
    shortTitle: 'Forearm: Middle Finger Flexor',
    title: 'Step 5: Flexor Digitorum Superficialis',
    attachment: 'Overlays deep flexors anteriorly, routing 4 tendons through the carpal tunnel to middle phalanges.',
    functionDesc: 'Supplies middle anterior forearm bulk prior to superficial wrist flexors.',
    howToDraw: 'Builds steady layered volume from bones outward toward the wrist.',
    watchOut: 'Flattening anterior forearm flexors into one single slab.',
  },
  hand_forearm_sup_flexors: {
    shortTitle: 'Forearm: Superficial Wrist Flexors',
    title: 'Step 6: Wrist Flexors & Palmaris Longus',
    attachment:
      'Outermost anterior forearm layer anchoring onto carpal bones and central palmar fascia.',
    functionDesc:
      'Flex and tilt the entire wrist; sharp longitudinal tendon cords pop out cleanly along inner wrist center.',
    howToDraw:
      'Indicate 1–2 crisp central wrist tendons crossing directly into the heel of the palm.',
    watchOut: 'Drawing the inner wrist transition as a smooth featureless pipe.',
  },
  hand_forearm_thumb_ext: {
    shortTitle: 'Deep Dorsal: Oblique Thumb Tendons',
    title: 'Step 7: Deep Thumb & Index Extensors (Snuffbox)',
    attachment:
      'Emerge from deep dorsal bones (under finger extensors!) and step diagonally across radius onto thumb base and phalanges.',
    functionDesc:
      'Exposed cleanly along bones before superficial extensors cover them; carve the anatomical snuffbox tendons.',
    howToDraw:
      'Always bridge the oblique tendon band from forearm onto back of thumb to tie forearm and hand together.',
    watchOut: 'Skipping this diagonal forearm-to-thumb crossover.',
  },
  hand_forearm_radial_ext: {
    shortTitle: 'Forearm: Radial Wrist Extensors',
    title: 'Step 8: Extensor Carpi Radialis Brevis & Longus',
    attachment:
      'Sweep down the outer dorsal forearm over the thumb tendons onto dorsal bases of index and middle metacarpals.',
    functionDesc: 'Extend and abduct wrist cleanly toward the thumb/index corner.',
    howToDraw: 'Add radial tendon contour bridging wrist over to index/middle hand base.',
    watchOut: 'Leaving outer thumb/index wrist side unlinked to forearm.',
  },
  hand_forearm_extensors: {
    shortTitle: 'Forearm: Dorsal Finger Extensors',
    title: 'Step 9: Dorsal Finger & Ulnar Extensors',
    attachment:
      'Blanket deep thumb muscles down rear forearm and fan across the back of the hand to knuckles 2–5 and pinky.',
    functionDesc: 'Extend fingers and radiate taut tendon cords across the back of the hand.',
    howToDraw: 'Trace radiating extensor tendons fanning from mid-wrist across the back of hand to knuckles.',
    watchOut: 'Treating the back of the hand as a smooth pad disconnected from forearm muscles.',
  },
  hand_interossei_deep: {
    shortTitle: 'Deep Palm: Palmar Interossei & Lumbricals',
    title: 'Step 10: Palmar Interossei & Lumbricals',
    attachment: 'Sit deep inside the palm between metacarpals and atop deep flexor tendons.',
    functionDesc: 'Adduct fingers and bridge fingertip extension with knuckle flexion.',
    howToDraw: 'Seen inside palm cavity prior to dorsal interossei and superficial palm pads.',
    watchOut: 'Leaving palm center bare bones with zero internal padding.',
  },
  hand_interossei: {
    shortTitle: 'Back of Hand: Dorsal Interossei & Web',
    title: 'Step 11: Dorsal Interossei & First Web Cushion',
    attachment:
      'Fill dorsal gaps between all 5 metacarpals; 1st dorsal builds a fleshy triangle between thumb and index.',
    functionDesc: 'Spread fingers, soften bony back of hand, and puff the thumb-index web pad.',
    howToDraw: 'Pinching thumb to index pushes up a neat oval pad on the back of the hand!',
    watchOut: 'Leaving a deep hollowed skeletal pit between thumb and index shafts.',
  },
  hand_adductor_pollicis: {
    shortTitle: 'Deep Thenar: Adductor Pollicis',
    title: 'Step 12: Adductor Pollicis',
    attachment: 'Deep triangular fan spanning from 3rd metacarpal to thumb base underneath superficial thenar.',
    functionDesc: 'Clamps thumb across palm and thickens the deep web between thumb and index.',
    howToDraw: 'Fully exposed deep inside palm before outer thenar muscles drape across.',
    watchOut: 'Drawing the thumb-index web as empty thin skin.',
  },
  hand_thenar: {
    shortTitle: 'Thumb Teardrop Pad (Thenar)',
    title: 'Step 13: Thenar Eminence',
    attachment: 'Blankets adductor pollicis with a broad teardrop cushion from wrist to thumb base.',
    functionDesc: 'Provides clamping strength and forms the dominant curved mass of anterior palm.',
    howToDraw: 'Give the thenar generous teardrop fullness spanning nearly half the palm width.',
    watchOut: 'Attaching the thumb directly off a thin plank edge without a lush thenar base.',
  },
  hand_hypothenar: {
    shortTitle: 'Pinky Edge (Hypothenar — Finale)',
    title: 'Step 14: Hypothenar Eminence',
    attachment:
      'Stretches as a sleek longitudinal pad from pisiform along outer pinky palm border to 5th knuckle.',
    functionDesc: 'Softens pinky edge of the hand and cups center palm opposite thenar pad.',
    howToDraw: 'Curve outer pinky border gently convex from wrist up to 5th knuckle.',
    watchOut: 'Making the outer pinky border a rigid straight plank.',
  },

  // ======================== lower_leg_single (17 steps) ========================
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
  leg_popliteus_tp: {
    shortTitle: 'Popliteus & Tibialis Posterior (Deepest)',
    title: 'Step 3: Popliteus & Tibialis Posterior',
    attachment:
      'Popliteus crosses directly behind the knee bone; tibialis posterior lies deepest between tibia & fibula, hooking behind the inner ankle into the foot arch.',
    functionDesc: 'Unlocks the straight knee and suspends the inner foot arch from above.',
    howToDraw: 'Visible clearly along both lower-leg bones before toe flexors and soleus cover them.',
    watchOut: 'Treating the space behind the knee and between shin bones as empty.',
  },
  leg_deep_posterior: {
    shortTitle: 'Deep Toe & Big-Toe Flexors',
    title: 'Step 4: Deep Flexor Digitorum & Hallucis Longus',
    attachment:
      'Descend down the rear tibia/fibula over tibialis posterior, routing long tendons behind the inner ankle to the toes.',
    functionDesc:
      'Curl the toes downward at push-off and fill the deep posterior shin bed under soleus.',
    howToDraw:
      'Fill the medial hollow immediately behind the inner ankle with a crisp tendon bridge into the sole.',
    watchOut: 'Leaving an empty void immediately behind the inner ankle bone.',
  },
  leg_soleus: {
    shortTitle: 'Soleus (Under Calf Heart)',
    title: 'Step 5: Soleus Muscle',
    attachment:
      'Attaches to both lower-leg bones over the deep layer as a broad flat sheet feeding directly into the Achilles tendon.',
    functionDesc:
      'Peeks out visibly along both sides in the lower half of the shin below the gastrocnemius bellies.',
    howToDraw:
      'Provides the clean lower bevel tapering toward the ankle so the calf doesn’t end like an abrupt balloon.',
    watchOut: 'Drawing a high bulbous calf ball sitting on top of a matchstick lower shin.',
  },
  leg_gastrocnemius: {
    shortTitle: 'Gastrocnemius (Calf Heart)',
    title: 'Step 6: Gastrocnemius & Plantaris',
    attachment:
      'Two stout heads originate ABOVE the knee on the femur and drape down over soleus across the back of the knee.',
    functionDesc:
      'Raises the heel. Its INNER (medial) head hangs LOWER and fuller than the higher outer head.',
    howToDraw:
      'From behind, form an asymmetrical inverted heart: outer peak higher, inner belly lower.',
    watchOut: 'Drawing left and right calf bellies symmetrical at identical height.',
  },
  leg_achilles: {
    shortTitle: 'Achilles Tendon',
    title: 'Step 7: Achilles (Calcaneal) Tendon',
    attachment:
      'Unites gastrocnemius and soleus into a flat cord anchoring solidly into the back projection of the heel bone.',
    functionDesc:
      'Transmits push-off power to the foot and carves a straight taut rear silhouette above the heel.',
    howToDraw:
      'Sweep a crisp concave/straight cord line down to the heel with clean hollows flanking it before each ankle.',
    watchOut: 'Dragging fleshy calf thickness straight down to the heel without a slim tendon neck.',
  },
  leg_tibialis_anterior: {
    shortTitle: 'Tibialis Anterior (Beside Shin Crest)',
    title: 'Step 8: Tibialis Anterior',
    attachment:
      'Rides along the OUTER face of the bare shin ridge, then crosses obliquely forward at the ankle onto the inner edge of the foot.',
    functionDesc:
      'Lifts the foot upward and cushions the outer shin wall while keeping the inner bony tibia ridge crisp under skin.',
    howToDraw:
      'Straighter/bony on the inside, gently curved high on the outside, crossing via an oblique instep tendon.',
    watchOut: 'Bulging the anterior muscle symmetrically on both sides of the shin crest.',
  },
  leg_extensor_hallucis: {
    shortTitle: 'Extensor Hallucis Longus (Deep Anterior)',
    title: 'Step 9: Extensor Hallucis Longus',
    attachment:
      'Tucked deeper between tibialis anterior and long toe extensors, shooting a single sharp tendon onto the big toe.',
    functionDesc: 'Pulls the big toe upward and forms the first crisp central tendon across the instep.',
    howToDraw: 'Visible cleanly in the anterior shin gap before long toe extensors partly overlap it.',
    watchOut: 'Missing the single raised cord heading directly to the big toe.',
  },
  leg_extensors_long: {
    shortTitle: 'Long Toe Extensors (Instep Fan)',
    title: 'Step 10: Extensor Digitorum Longus',
    attachment:
      'Overlays extensor hallucis laterally, splitting into a 4-tendon fan down the instep to toes 2–5.',
    functionDesc: 'Lifts lesser toes upward and completes the anterior-lateral shin contour.',
    howToDraw:
      'Place 2–3 light tendon ticks fanning across mid-instep toward toes 2–5.',
    watchOut: 'Drawing a slick pillowy instep with zero ankle-to-toe tendon flow.',
  },
  leg_fibularis_brevis: {
    shortTitle: 'Deep Fibularis (Brevis & Tertius)',
    title: 'Step 11: Fibularis Brevis & Tertius (Under Longus)',
    attachment:
      'Brevis lies directly against the fibula UNDER longus to anchor on the pinky-toe base bump; tertius runs down front to the 5th metatarsal.',
    functionDesc: 'Prevent ankle roll and clearly appear before fibularis longus blankets them.',
    howToDraw: 'Add the subtle tendinous step forward and below the outer ankle along the pinky rim.',
    watchOut: 'Drawing the outer foot edge as a flat ruler with zero pinky-base flare.',
  },
  leg_fibularis_longus: {
    shortTitle: 'Fibularis Longus (Outer Strap)',
    title: 'Step 12: Fibularis Longus (Over Brevis)',
    attachment:
      'Starts at the fibular head just below the outer knee over brevis, runs straight down the lateral seam, and hooks behind the outer ankle.',
    functionDesc: 'Forms the crisp vertical strap dividing the outer side profile of the shin.',
    howToDraw:
      'In profile, splits anterior shin curve (front), fibular strap (center), and calf/soleus (back).',
    watchOut: 'Drawing the lateral lower leg as a featureless round pipe.',
  },
  leg_foot_interossei: {
    shortTitle: 'Foot: Deep Interossei (Between Bones)',
    title: 'Step 13: Dorsal & Plantar Foot Interossei',
    attachment:
      'Fill every gap between the 5 metatarsal shafts right on the foot skeleton BEFORE instep/sole pads cover them.',
    functionDesc: 'Steady the forefoot arch and bridge slender metatarsal gaps.',
    howToDraw: 'Clearly seen packing spaces between the metatarsals prior to superficial layers.',
    watchOut: 'Leaving empty gaps between metatarsal bones.',
  },
  leg_foot_deep_sole: {
    shortTitle: 'Foot: Deep Sole & Hallux Adductor',
    title: 'Step 14: Quadratus Plantae, Lumbricals & Adductor Hallucis',
    attachment: 'Deep arch sling underneath the sole drawing metatarsals together below superficial pads.',
    functionDesc: 'Build internal arch springiness and transverse forefoot curvature.',
    howToDraw: 'Seen from below and inside before thick superficial plantar muscles cover the arch.',
    watchOut: 'Flattening the entire sole structure into one plain pad.',
  },
  leg_foot_dorsal: {
    shortTitle: 'Foot: Instep Pad (Short Extensors)',
    title: 'Step 15: Soft Dorsal Foot Cushion',
    attachment:
      'A compact flat pad sitting on the outer instep right ahead of the outer ankle fanning toward toes 1–4.',
    functionDesc: 'Pads the outer hollow forward of the lateral malleolus on the bony foot wedge.',
    howToDraw: 'In side and 3/4 views, include that gentle pillow ahead of the outer ankle bone.',
    watchOut: 'Carving an empty skeletal pit directly in front of the outer ankle.',
  },
  leg_foot_medial: {
    shortTitle: 'Foot: Medial Arch & Big Toe',
    title: 'Step 16: Inner Arch & Big-Toe Pad',
    attachment:
      'Runs along the entire medial border from heel to big-toe base over deep sole muscles.',
    functionDesc: 'Cushions the high inner arch and feeds the broad ball under the big toe.',
    howToDraw: 'Keep the medial foot edge lifted into a smooth wave from heel into the big-toe ball.',
    watchOut: 'Flattening the entire inner foot edge onto the ground like a flipper.',
  },
  leg_foot_plantar: {
    shortTitle: 'Foot: Sole & Pinky Border (Leg Finale)',
    title: 'Step 17: Lateral Ground Border & Plantar Sole',
    attachment:
      'The outer abductor strip runs flat along the floor from heel to pinky while flexor brevis cushions mid-sole.',
    functionDesc: 'Complete the 3 floor contact points: heel, big-toe ball, and full pinky edge.',
    howToDraw: 'Group toes as 1 big toe + stepped 4-toe fan.',
    watchOut: 'Drawing 5 identical straight fingers instead of a tapered stepped toe cascade.',
  },

  // ======================== foot_single (15 steps) ========================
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
  foot_shin_tp: {
    shortTitle: 'Shin: Tibialis Posterior (Deepest)',
    title: 'Step 3: Tibialis Posterior (Deepest Arch Sling)',
    attachment:
      'Rests deepest against rear tibia/fibula, hooks behind the inner ankle malleolus, and fans underneath tarsals to suspend the arch.',
    functionDesc: 'Holds the medial foot arch lifted from above.',
    howToDraw: 'Visible along the bare shin bones only before deep toe flexors cover it.',
    watchOut: 'Thinking the foot arch stays up purely via intrinsic sole muscles.',
  },
  foot_shin_deep_flexors: {
    shortTitle: 'Shin: Deep Flexors under Arch',
    title: 'Step 4: Deep Flexor Digitorum & Hallucis Longus',
    attachment:
      'Overlay tibialis posterior down rear shin and hook behind the INNER ankle bone straight beneath the arch and toes.',
    functionDesc: 'Curl toes at push-off and pad the tendon bridge behind the inner ankle.',
    howToDraw: 'Show the soft tendon bridge wrapping cleanly behind the inner ankle into the arch hollow.',
    watchOut: 'Leaving an empty skeletal gap directly beneath the inner ankle.',
  },
  foot_shin_soleus: {
    shortTitle: 'Shin: Soleus (Under Calf Heart)',
    title: 'Step 5: Soleus Muscle',
    attachment:
      'Broad flat sheet carpeting the deep posterior shin before narrowing into the Achilles tendon.',
    functionDesc: 'Shapes the lower lateral shin bevels flanking the Achilles just above the ankles.',
    howToDraw: 'Fully exposed across lower rear shin before gastrocnemius caps it.',
    watchOut: 'Making the lower shin abruptly thin directly below the upper calf.',
  },
  foot_shin_calf_achilles: {
    shortTitle: 'Shin: Calf & Achilles into Heel',
    title: 'Step 6: Gastrocnemius, Plantaris & Achilles Tendon',
    attachment:
      'Gastrocnemius caps soleus above and funnels into the thick Achilles cord anchoring onto the back of the heel bone.',
    functionDesc: 'Main plantarflexion lever forming a crisp vertical silhouette line above the heel.',
    howToDraw: 'Taper calf down into the tight Achilles cord onto the heel, carving hollows behind both ankles.',
    watchOut: 'Dropping bulky calf bellies straight onto the heel without a tendon stalk.',
  },
  foot_shin_anterior: {
    shortTitle: 'Shin: Tibialis Anterior & Big-Toe Extensor',
    title: 'Step 7: Tibialis Anterior & Extensor Hallucis Longus',
    attachment:
      'Descend beside the front tibia ridge and turn sharply across the front ankle fold onto the inner arch and big toe.',
    functionDesc: 'Lift the instep and big toe; crisp ~90° tendon cords bowstring across front ankle.',
    howToDraw: 'Draw sharp tendon turns crossing the ankle crease toward the inner arch and big toe.',
    watchOut: 'Merging front shin and instep with no ankle crease tendon turn.',
  },
  foot_shin_ext_long: {
    shortTitle: 'Shin: Long Extensor to Toes 2–5',
    title: 'Step 8: Extensor Digitorum Longus',
    attachment:
      'Overlays extensor hallucis laterally and fans 4 distinct tendons across top foot instep to lesser toes.',
    functionDesc: 'Radiates crisp dorsal tendon strings across top foot wedge.',
    howToDraw: 'Trace 2–3 delicate fanned tendon cords from ankle center out to toes 2–5.',
    watchOut: 'Disconnecting top instep from outer anterior shin.',
  },
  foot_shin_fibularis_deep: {
    shortTitle: 'Shin: Deep Fibularis (Brevis & Tertius)',
    title: 'Step 9: Fibularis Brevis & Tertius (Under Longus)',
    attachment:
      'Hug the fibula underneath fibularis longus and anchor onto the 5th metatarsal base at the outer foot border.',
    functionDesc: 'Brace the lateral ankle and clearly appear prior to fibularis longus draping over.',
    howToDraw: 'Forms the crisp step forward and below the outer ankle bone at the pinky base.',
    watchOut: 'Missing the flared step at the 5th metatarsal base.',
  },
  foot_shin_fibularis: {
    shortTitle: 'Shin: Fibularis Longus behind Ankle',
    title: 'Step 10: Fibularis Longus (Over Brevis)',
    attachment:
      'Covers fibularis brevis down outer shin, hooks behind the OUTER ankle malleolus, and dives beneath the sole.',
    functionDesc: 'Locks lateral balance and stitches outer shin contour cleanly around outer ankle.',
    howToDraw: 'Connect lateral shin contour behind outer ankle bone toward the outer rim.',
    watchOut: 'Floating the outer ankle bone as a detached marble.',
  },
  foot_interossei: {
    shortTitle: 'Foot: Deep Interossei (Between Bones)',
    title: 'Step 11: Dorsal & Plantar Foot Interossei',
    attachment: 'Fill gaps between all 5 metatarsals BEFORE dorsal and plantar pads blanket them.',
    functionDesc: 'Stabilize forefoot bones and bridge spaces between slender metatarsals.',
    howToDraw: 'Clearly seen across bare metatarsals before dorsal and sole cushions cover them.',
    watchOut: 'Assuming spaces between metatarsals hold empty air.',
  },
  foot_deep_sole: {
    shortTitle: 'Foot: Deep Sole & Hallux Adductor',
    title: 'Step 12: Quadratus Plantae, Lumbricals & Adductor Hallucis',
    attachment: 'Deep muscular arch sling under the sole tightening metatarsals beneath superficial pads.',
    functionDesc: 'Reinforce both longitudinal and transverse foot arches internally.',
    howToDraw: 'Seen clearly from beneath prior to thick superficial plantar muscle coverage.',
    watchOut: 'Treating the foot sole as one uniform flat slab.',
  },
  foot_dorsal: {
    shortTitle: 'Instep Pad (Short Extensors)',
    title: 'Step 13: Soft Dorsal Foot Cushion',
    attachment:
      'Rests on the outer dorsal arch right in front of the outer ankle, sending fine tendons to toes 1–4.',
    functionDesc: 'Softens the step from ankle onto the outer instep in side and top views.',
    howToDraw: 'Always add a modest soft pad immediately ahead of the outer ankle malleolus.',
    watchOut: 'Leaving a sunken concave pit ahead of the outer ankle.',
  },
  foot_medial: {
    shortTitle: 'Inner Arch & Big Toe',
    title: 'Step 14: Medial Arch & Big-Toe Pad',
    attachment:
      'Runs as a fleshy cushion all along the inner border from heel into the big-toe ball over deep sole muscles.',
    functionDesc: 'Shapes the lifted inner arch and thick pad beneath the first metatarsal head.',
    howToDraw: 'Trace the lifted arch hollow mid-foot and firm pad behind big toe in medial view.',
    watchOut: 'Dropping the entire medial arch flat onto the ground line.',
  },
  foot_plantar: {
    shortTitle: 'Outer Edge & Sole (Finale)',
    title: 'Step 15: Lateral Support & Superficial Plantar Sole',
    attachment:
      'Outer abductor pads pinky edge from heel to 5th toe while flexor brevis pads mid-sole underneath.',
    functionDesc: 'Rest the entire outer edge flush on the floor in contrast to the lifted inner arch.',
    howToDraw: 'Draw full floor contact from heel to pinky edge with slight flare at 5th metatarsal base.',
    watchOut: 'Drawing bottom sole as a flat uniform oval with no medial arch cutout.',
  },

  // ======================== head_neck (15 steps) ========================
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
  head_scalenes: {
    shortTitle: 'Scalenes (Deep Neck Core)',
    title: 'Step 4: Anterior, Middle & Posterior Scalenes',
    attachment:
      'Drop laterally from cervical vertebrae directly onto ribs 1–2 deep underneath SCM and trapezius.',
    functionDesc: 'Form the sturdy tilted inner side cylinder of the neck and elevate upper ribs.',
    howToDraw: 'First establish the tilted neck cylinder onto rib 1 before wrapping splenius & SCM over it.',
    watchOut: 'Sketching the neck as two flat floating outlines without an underlying core.',
  },
  head_splenius: {
    shortTitle: 'Splenius Capitis & Cervicis (Rear Neck)',
    title: 'Step 5: Splenius Capitis & Cervicis',
    attachment:
      'Sweep upward/outward along the posterolateral neck from lower cervical spines onto the occiput behind the ear (beneath trapezius!).',
    functionDesc: 'Extend and rotate head while fleshing out rear-side neck fullness under traps.',
    howToDraw: 'Visible cleanly behind the neck prior to trapezius hood coverage.',
    watchOut: 'Leaving rear neck behind ears pinched too thin.',
  },
  head_hyoid_throat: {
    shortTitle: 'Chin Floor & Throat Column',
    title: 'Step 6: Submental Floor & Hyoid Straps',
    attachment:
      'Mylohyoid stretches a flat shelf from chin back to throat; infrahyoid straps descend in front over windpipe to sternum and scapula.',
    functionDesc: 'Carve crisp under-jaw shadow shelf and enclose trachea / Adam’s apple down front throat.',
    howToDraw: 'Keep a distinct triangular shadow plane underneath mandible separating chin from vertical throat.',
    watchOut: 'Connecting chin tip straight down front neck contour with no under-chin plane.',
  },
  head_scm: {
    shortTitle: 'Neck Straps (SCM)',
    title: 'Step 7: Sternocleidomastoid (SCM)',
    attachment:
      'Descends from mastoid bump BEHIND ear diagonally forward in two heads into jugular notch at clavicle center.',
    functionDesc: 'Rotates head to opposite side; stretched strap pulls tight visually on head turn.',
    howToDraw: 'One delicate diagonal stroke from behind ear toward jugular notch on stretched side.',
    watchOut: 'Anchoring neck strap to jaw angle or cheeks instead of behind ear.',
  },
  head_traps: {
    shortTitle: 'Trapezius (Neck-to-Shoulder Slope)',
    title: 'Step 8: Upper Trapezius on Neck',
    attachment:
      'Hooks high onto occiput, blankets splenius & scalenes posterolaterally, and sweeps onto outer clavicles.',
    functionDesc: 'Links back of neck cleanly into shoulders with a sloped collar silhouette.',
    howToDraw: 'Drop trapezius slope behind SCM, creating the small hollow triangle above clavicle.',
    watchOut: 'Sticking a vertical cylinder neck straight into flat shoulders at a 90° corner.',
  },
  head_temporalis: {
    shortTitle: 'Temporalis Muscle',
    title: 'Step 9: Temporalis Muscle',
    attachment: 'Fans across broad lateral temple basin and dives beneath zygomatic arch onto lower jaw.',
    functionDesc: 'Closes jaw forcefully and fills the flat side plane behind the eyes.',
    howToDraw: 'Light breaks sharply into temporal shadow along the crisp temporal ridge past brow tail.',
    watchOut: 'Wrapping forehead straight round to back of skull with no flat temporal corner.',
  },
  head_buccinator: {
    shortTitle: 'Buccinator (Deep Cheek Wall)',
    title: 'Step 10: Buccinator Muscle (Under Masseter)',
    attachment:
      'Deep flat cheek muscular wall bridging upper and lower jaws from mouth corners back beneath masseter.',
    functionDesc: 'Presses cheeks snug against teeth and forms the structural cheek wall underneath zygomaticus & masseter.',
    howToDraw: 'Visible cleanly before bulky masseter blanks the rear half of the cheek.',
    watchOut: 'Treating the side cheek behind teeth as empty slack air.',
  },
  head_masseter: {
    shortTitle: 'Masseter (Jaw Angle Muscle)',
    title: 'Step 11: Masseter Muscle',
    attachment:
      'Dense rectangular pad dropping from zygomatic arch over rear buccinator onto outer jaw angle ahead of ear.',
    functionDesc: 'Delivers bite power and builds crisp strong back-jaw plane.',
    howToDraw: 'Separates shadowed side jaw/cheek plane cleanly from front-facing plane around mouth.',
    watchOut: 'Puffing low cheek fullness all the way to mouth or leaving jaw corner empty.',
  },
  head_orbicularis_oculi: {
    shortTitle: 'Orbicularis Oculi & Brow',
    title: 'Step 12: Orbital & Glabella Region',
    attachment: 'Blankets bony eye rim as a broad flat ring while corrugator draws inner brows together.',
    functionDesc: 'Closes eyelids, squints, and knits vertical brow creases when frowning.',
    howToDraw: 'Remember eye socket is recessed and upper eyelid wraps around a real SPHERICAL eyeball.',
    watchOut: 'Drawing anime eyes like flat decals pasted onto a wall with no lid wrap or brow ridge.',
  },
  head_mouth_chin: {
    shortTitle: 'Mouth Cylinder & Chin Pad',
    title: 'Step 13: Orbicularis Oris & Chin',
    attachment: 'Mouth ring wraps curved dental barrel over buccinator while mentalis bridges down into chin pad.',
    functionDesc: 'Shape lips, pout, and form characteristic dimple/step below lower lip.',
    howToDraw: 'Mouth sits on a CONVEX curved dental barrel: near half spans wide in 3/4, far corner wraps sharply away.',
    watchOut: 'Drawing lips as a flat straight slit on a flat face board.',
  },
  head_cheeks_nose: {
    shortTitle: 'Smile Zygomaticus & Nose Wings',
    title: 'Step 14: Zygomaticus & Nasal Group',
    attachment: 'Zygomaticus straps pull upward from cheekbones over buccinator into lip corners; nasalis flares nostrils.',
    functionDesc: 'Lift mouth corners in smile, puff cheeks up under lower eyelids, and flare nostrils.',
    howToDraw: 'During broad smile, cheeks bunch upward onto cheekbones and gently push up lower eyelids.',
    watchOut: 'Pulling mouth corners wide while leaving cheeks and lower lids stiff and unmoved.',
  },
  head_frontalis_final: {
    shortTitle: 'Frontalis & Scalp (Head Finale)',
    title: 'Step 15: Frontalis, Occipitalis & Galea',
    attachment: 'Frontalis rises from eyebrows over temporalis into the broad fibrous scalp cap back to occiput.',
    functionDesc: 'Raises eyebrows in surprise and creates horizontal forehead creases.',
    howToDraw: 'Completes unified skull volume closely following solid cranial bone.',
    watchOut: 'Leaving eyebrows frozen flat during strong surprise or fear expressions.',
  },
};
