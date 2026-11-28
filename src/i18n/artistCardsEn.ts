export interface ArtistCardEnText {
  title: string;
  fact: string;
  animeRule: string;
  pitfall: string;
}

export const ARTIST_CARDS_EN: Record<string, ArtistCardEnText> = {
  clavicle: {
    title: 'Clavicle (Shoulder Handlebar)',
    fact: 'Connects at the sternal jugular notch on one end and the acromion (top shoulder corner) on the other. It is the ONLY rigid bony link between the arm and the axial skeleton! Whenever the arm raises overhead, the clavicle pivots upward with it.',
    animeRule:
      'In anime, the clavicle is the primary gauge of torso twist. Draw it not as a flat horizontal stick, but as an S-curve (sweeping slightly up/forward from the notch, then back to the shoulder). Two curved strokes with a soft shadow underneath are plenty.',
    pitfall:
      'Drawing the arm raised overhead while leaving the clavicle flat horizontal — this makes the shoulder look detached or broken.',
  },
  scapula: {
    title: 'Scapula (Sliding Back Shield)',
    fact: 'A flat triangular bone gliding smoothly across the posterior ribcage. Its upper spine flows into the acromion to join the clavicle like a coat hanger. Reach forward and the scapulae slide apart; pinch shoulders back and they glide together.',
    animeRule:
      'On lean anime male characters, read the scapula not as a heavy outline triangle, but via a crisp diagonal shadow along its medial and inferior border (especially in 3/4 back views or raised-arm poses).',
    pitfall:
      'Drawing the back like a rigid slab without shifting the scapulae when arms reach or lift.',
  },
  sternum: {
    title: 'Sternum & Jugular Notch',
    fact: 'The central armor plate of the anterior chest. Its top U-dip is the jugular (suprasternal) notch — the main landmark for neck start, clavicles, and balance plumb line — while its bottom meets the tip of the costal arch.',
    animeRule:
      'Never outline the entire sternum in anime: keep only a subtle "V" tick at the jugular notch and a clean vertical shadow break separating the pectoral planes.',
    pitfall:
      'Losing the sternal centerline in 3/4 view, making one pec noticeably wider than the other and twisting the ribcage off-axis.',
  },
  ribs: {
    title: 'Ribs & Costal Arch',
    fact: 'Twelve pairs of ribs form a unified, slightly flattened egg tilted gently backward. In front, the lower cartilages carve a crisp inverted "^" arch (roughly 80–90° subcostal angle in males).',
    animeRule:
      'Construct the whole ribcage as a single solid egg with a "^" notch in front. On slender or lean anime characters, hint only the bottom rim of that arch as a soft line or shadow under the chest.',
    pitfall:
      'Drawing the torso as a straight box all the way down to the belt, losing the tuck under the ribs and transition into the soft abdomen.',
  },
  pelvis: {
    title: 'Pelvic Bone (Iliac Wings & Hip Socket)',
    fact: 'Shaped like butterfly wings flaring forward and outward (the top front corners — ASIS — are palpable right by your belt!) with lateral cup sockets (acetabula) receiving the femur head. Naturally tilts forward ~10–15°.',
    animeRule:
      'The front corners (ASIS) define the V-shaped "Apollo line" toward the groin — essential for low-rise pants, shorts, and shirtless anime torsos.',
    pitfall:
      'Drawing the pelvis as flat "Superman briefs" with zero side thickness or socket depth, leaving nowhere clear to plug in the legs.',
  },
  sacrum: {
    title: 'Sacrum (Lower-Back Triangle)',
    fact: 'A dense triangular shield wedged posteriorly between both iliac wings. On the surface skin, two characteristic lower-back dimples ("dimples of Venus / Michaelis") sit right above its upper corners.',
    animeRule:
      'When drawing a bare back, two short dimple ticks at the upper sacral corners instantly clarify pelvic tilt and the transition from lumbar curve into glutes.',
    pitfall:
      'Running the spine crease smoothly straight into the gluteal cleft without noting the flat bony triangle of the sacrum above it.',
  },
  femur: {
    title: 'Femur & Greater Trochanter (L-Shaped Lever!)',
    fact: 'The thigh shaft does NOT plug straight down out of the hip socket: it has an angled femoral neck and a strong lateral bump — the Greater Trochanter — which marks the widest bony point of the hips before the shaft angles slightly inward toward the knee.',
    animeRule:
      'Always place the greater trochanter landmark on the outer hip (lower than the iliac crest by the belt). As the leg lifts or flexes, the trochanter stays on the outer pivot axis while thigh muscles sweep diagonally past it.',
    pitfall:
      'Plugging a straight leg cylinder into the bottom of the briefs like a stick — thighs look snapped whenever the character sits or kicks.',
  },
  patella: {
    title: 'Patella (Kneecap Step)',
    fact: 'A small flat diamond shield riding in front of the joint. When the knee bends, the patella glides downward and forward into the notch between femur and tibia ends.',
    animeRule:
      'Indicate an anime knee with 2–3 crisp angular strokes: a bracket above the kneecap plus a small lateral shadow/dimple below. Never draw the knee as a round ball.',
    pitfall:
      'Placing the knee dead-center vertically without accounting for thigh angle and lower-leg step.',
  },
  tibia: {
    title: 'Lower Leg: Tibia & Fibula (Angled Ankles)',
    fact: 'The tibia rides just under the front skin in a subtle S-curve from knee to medial ankle. The fibula runs laterally, and its lower tip (lateral malleolus) sits LOWER than the inner ankle bone!',
    animeRule:
      'Run a clean, gently curved line down the shin ridge, and ALWAYS tilt the ankle line obliquely: inner ankle higher, outer ankle lower.',
    pitfall:
      'Drawing both ankle bones symmetrically level — the foot instantly feels stiff and lifeless.',
  },
  humerus: {
    title: 'Humerus (Upper Arm Bone)',
    fact: 'Its spherical head sits inside the scapular socket beneath the acromion roof; its distal end flattens into a broad "hammer" with epicondyles for the elbow. In a relaxed stance, the elbow lands level with the lower ribcage/waist.',
    animeRule:
      'Use the elbow-at-navel/lower-rib alignment as an ironclad arm-length gauge so arms never come out stubby or ape-long.',
    pitfall:
      'Drawing the upper arm as a uniform round tube all the way to the elbow without flattening the lower condyle flare.',
  },
  radiusUlna: {
    title: 'Forearm: Radius & Ulna (Crossing Rotation)',
    fact: 'The ulna forms the sharp elbow tip and tracks straight down to the pinky side (always palpable along the back edge). The radius sits on the thumb side and crosses OVER the ulna when the palm flips downward (pronation)!',
    animeRule:
      'The wrist is flat oval while the upper forearm near the elbow is thick and fleshy. Keep a crisp bony elbow corner on the back rather than a soft hose curve.',
    pitfall:
      'Pinching the elbow too skinny ("hourglass elbow") or forgetting the ulnar wrist bump on the pinky side.',
  },
  spine: {
    title: 'Vertebral Column (S-Curve & Line of Action)',
    fact: 'Features three natural curves in side view: neck forward, thoracic ribcage backward (kyphosis), and lumbar lower back forward (lordosis). The lumbar spine creates most torso arch and twist.',
    animeRule:
      'From the front the spine is hidden, expressed via the ribcage-to-pelvis offset. From the back, suggest it not with bumpy beads, but a clean vertical shadow trough nestled between the long back muscles.',
    pitfall:
      'Stacking chest and pelvis vertically in profile on a stiff straight line — removing all rhythmic S-curve life.',
  },
  cranium: {
    title: 'Cranium & Mandible (Skull & Jaw)',
    fact: 'The braincase is a sphere flattened on the sides, fitted anteriorly with the facial mask and hinged U-shaped mandible. The jaw angle sits right beneath the ear.',
    animeRule:
      'Anime softens the cranium, narrows/shortens the lower jaw (especially in 6–7 head styles), yet keeps the jaw corner beneath the ear as the essential anchor of head rotation.',
    pitfall:
      'Forgetting the flat temporal side planes of the skull, causing the ear to drift way too close to the eye in 3/4 view.',
  },
  scm: {
    title: 'Sternocleidomastoid (Neck V-Strap)',
    fact: 'Runs diagonally from the mastoid bone behind the ear down to the jugular notch between the clavicles. Together both sides form a crisp front "V". Turning the head tightens the opposite strap.',
    animeRule:
      'The signature anime neck stroke! Usually ONE delicate line from behind the ear toward the clavicle center on the stretched side, plus a clean cast shadow under the chin, is ideal.',
    pitfall:
      'Outlining both straps equally with heavy ink lines — immediately makes a youthful neck look tense or elderly.',
  },
  trapezius: {
    title: 'Trapezius (Neck & Upper-Back Hood)',
    fact: 'Originates along the skull base and spine, inserting across the outer clavicles, acromion, and scapular spine. From the front, the upper traps create the smooth sloped ramp from neck into shoulders.',
    animeRule:
      'In front view, draw a clean diagonal slope from neck to shoulder (not a 90° coat-hanger corner!). From the back, sketch only the upper silhouette and subtle diamond taper toward mid-back.',
    pitfall:
      'Plugging a vertical pipe neck straight into flat horizontal shoulders at 90 degrees.',
  },
  deltoid: {
    title: 'Deltoid (Shoulder Cap)',
    fact: 'Built of three heads (anterior, lateral, posterior) anchoring from clavicle/scapula into a V-tip halfway down the humerus, wedging cleanly between biceps and triceps.',
    animeRule:
      'Draw the deltoid as a sleek teardrop/shield overlapping the pectoral line and tapering cleanly into the upper third of the arm. When arms hang relaxed, erase most of the bottom cap outline near the outer contour.',
    pitfall:
      'Drawing the shoulder as a detached mannequin sphere ringed off from both chest and upper arm.',
  },
  pectoralisMajor: {
    title: 'Pectoralis Major (Chest Mass)',
    fact: 'Fans from sternum and clavicle to twist UNDER the anterior deltoid onto the humerus. Because of that twist, lifting the arm pulls the entire lower chest border upward!',
    animeRule:
      'On a lean anime male, drop most of the upper and inner sternal outline! Show mainly the slightly angular lower border and a short crease sweeping up into the armpit.',
    pitfall:
      'Drawing chest muscles as two closed squares/circles, or leaving the bottom line horizontal when the arm is raised.',
  },
  serratusAnterior: {
    title: 'Serratus Anterior (Boxer’s Muscle)',
    fact: 'Wraps along the side ribs beneath the armpit, holding the scapula flush against the ribcage. Becomes crisp whenever the arm reaches forward or lifts overhead.',
    animeRule:
      'On slender characters, hint it ONLY during raised-arm poses using 2–3 short diagonal shadow ticks interlocking with the obliques along the side ribs.',
    pitfall:
      'Drawing six identical rigid rib stripes without stretch context — reads like an emaciated horror skeleton.',
  },
  latissimusDorsi: {
    title: 'Latissimus Dorsi (Torso V-Wings)',
    fact: 'A broad sheet rising from lower back and pelvis under the scapula right into the armpit on the humerus. Creates the classic V-taper of a male torso even from the front!',
    animeRule:
      'From the front, trace the lats as a crisp V-wedge flaring gently upward from narrow waist toward the armpits. Lifting the arm stretches that silhouette into a clean taut curve.',
    pitfall:
      'Drawing the sides of the torso as dead-straight parallel walls from armpits down to hips.',
  },
  rectusAbdominis: {
    title: 'Rectus Abdominis (Abs Column)',
    fact: 'A strap from the costal cartilages down to the pubic bone. Notice the upper abs sit HIGH — nestled inside the "^" ribcage arch — while the lower segment beneath the navel is long and flat.',
    animeRule:
      'In stylized anime, NEVER trace a stiff six-pack grid! Indicate a delicate center line down to the navel, subtle outer edges of the rectus band, and place shading gently.',
    pitfall:
      'Pushing all abs below the ribcage or outlining 6–8 hard pebble ovals on a lean teenager.',
  },
  externalOblique: {
    title: 'External Oblique (Iliac Flank Pad)',
    fact: 'Sweeps from the lower ribs down to the iliac crest. Above the beltline it forms a soft muscular pad terminating along the crisp inguinal V-line.',
    animeRule:
      'A signature appealing landmark on lean male torsos: a subtle swell just above the waistband dropping sharply into the V-line. Compresses into a clear fold on side-bends.',
    pitfall:
      'Blending waist into hips with no step-change over the iliac crest.',
  },
  erectorSpinae: {
    title: 'Erector Spinae (Spinal Pillars)',
    fact: 'Two dense longitudinal columns flanking the spine, prominent in the lower back. The spine itself recesses into the furrow BETWEEN them rather than bulging outward.',
    animeRule:
      'Suggest the center back with a single soft shadow valley running down into the sacral triangle and lumbar dimples.',
    pitfall:
      'Drawing a blank smooth back or poking spiky vertebrae dots down an upright back.',
  },
  biceps: {
    title: 'Biceps Brachii & Brachialis',
    fact: 'The biceps rides down the front under the deltoid to insert into the forearm bend, while deeper brachialis sits laterally beneath it to widen the outer lower arm.',
    animeRule:
      'Avoid "Popeye ball" biceps. Keep it a long sleek plane when relaxed; when the elbow flexes, let the forearm muscles wedge visibly over the lower biceps end.',
    pitfall:
      'Pinching the arm at the elbow crease or bulging biceps above the deltoid cap.',
  },
  triceps: {
    title: 'Triceps Brachii (Rear Arm Contour)',
    fact: 'Fills two-thirds of the back of the upper arm with an upper horseshoe belly flowing into a flat distal tendon anchoring onto the bony elbow.',
    animeRule:
      'That flat tendon keeps the lower rear contour crisp and slightly straight/angular near the elbow, contrasting nicely against the fuller upper curve.',
    pitfall:
      'Drawing the back of the arm as one uninterrupted sausage arc from armpit to wrist.',
  },
  forearm: {
    title: 'Brachioradialis & Forearm (Staggered Rhythm!)',
    fact: 'Brachioradialis starts HIGH — on the lower third of the humerus ABOVE the elbow — bridges the bend, widens the upper forearm, and tapers flatly into the wrist.',
    animeRule:
      'Key rule against noodle arms: the outer forearm peak sits HIGHER (near the elbow) than the inner flexor swell. Let the brachioradialis line sweep smoothly down toward the thumb.',
    pitfall:
      'Starting the forearm curve only right at the elbow joint, losing the interlocking flow.',
  },
  gluteusMaximus: {
    title: 'Gluteus Maximus',
    fact: 'Sweeps diagonally outward/downward from sacrum and rear pelvis to blend under the greater trochanter into the outer thigh band. Structurally closer to beveled squares than circles.',
    animeRule:
      'In side and 3/4 view, show a slightly beveled flat upper slope (gluteus medius zone) and a fuller lower curve; when sitting or kneeling, the glute flattens and wraps around the pelvis.',
    pitfall:
      'Drawing two perfect balloons stuck onto the bottom of a vertical back.',
  },
  gluteusMediusTfl: {
    title: 'Gluteus Medius & TFL (Outer Hip Cap)',
    fact: 'Clothe the lateral pelvis from iliac crest down to the greater trochanter. TFL starts right at the front pelvic corner (ASIS) and feeds into the IT band. Together they create the smooth hip-to-thigh S-curve.',
    animeRule:
      'Without this cap, legs look detached! On standing or kicking legs, sweep the outer thigh contour HIGH — above crotch level right up to the beltline pelvic corner.',
    pitfall:
      'Starting the outer leg silhouette down at crotch level instead of sweeping smoothly up to the iliac crest.',
  },
  sartorius: {
    title: 'Sartorius (Diagonal Thigh Strap)',
    fact: 'A long oblique ribbon sweeping from the front ASIS corner all the way across the thigh to the inner knee, dividing anterior quads from medial adductors.',
    animeRule:
      'Rarely outlined itself in anime, yet its diagonal flow separates the fuller outer/front quad plane from the sleek inward bevel toward the inner knee.',
    pitfall:
      'Drawing the front thigh as a symmetrical tube with no diagonal inward flow.',
  },
  quadriceps: {
    title: 'Quadriceps (Thigh Bulk & Teardrop)',
    fact: 'Three visible heads: central rectus femoris, sweeping outer vastus lateralis, and the low inner "teardrop" (vastus medialis) hugging the inner knee LOWER than the outer edge.',
    animeRule:
      'For lean anime legs, use a high gentle outer sweep, a mostly clean/straight line down toward the knee, and one crisp tick for the inner teardrop just above the patella.',
    pitfall:
      'Making the thigh a parallel pipe with zero taper into the knee or missing the low inner teardrop.',
  },
  hamstrings: {
    title: 'Hamstrings & Knee Tendons',
    fact: 'Descend from the ischial tuberosity (under glutes) to split into taut tendons framing the hollow behind the knee.',
    animeRule:
      'When the knee flexes, show the hollow behind the knee and the crisp outer hamstring cord pulling tight (essential in crouching or kneeling poses).',
    pitfall:
      'Rounding the bent back of the knee like a soft garden hose without crisp tendon stepping.',
  },
  adductors: {
    title: 'Adductors & Gracilis (Inner Thigh)',
    fact: 'Fill the upper inner wedge below the pelvis, making the upper inner thigh fuller before beveling smoothly down toward the knee.',
    animeRule:
      'On standing legs, give the upper inner contour a gentle convex curve that straightens cleanly halfway down before yielding to the quad teardrop.',
    pitfall:
      'Leaving a rigid straight stick silhouette or unnatural gap right below the pelvis.',
  },
  calf: {
    title: 'Gastrocnemius & Achilles Tendon (Staggered Calves)',
    fact: 'Two calf heads below the knee feeding into the slender Achilles tendon to the heel. Crucial asymmetry: the OUTER head sits HIGHER while the INNER head drops LOWER!',
    animeRule:
      'Classic anime leg S-rhythm: a full rear calf curve high up snapping into a sleek concave Achilles taper above the heel, contrasted against a clean front shin.',
    pitfall:
      'Drawing symmetrical twin bubbles at identical height on both sides of the shin.',
  },
  tibialisAnterior: {
    title: 'Tibialis Anterior (Outer Shin Curve)',
    fact: 'Descends from the outer knee along the shin crest and sends its tendon onto the top arch of the foot, giving the outer lower leg its clean upper curve.',
    animeRule:
      'In front 3/4 view, bulge the outer lower-leg curve gently in the upper third, tapering cleanly toward the lower outer ankle.',
    pitfall:
      'Making medial and lateral lower-leg profiles mirror twins.',
  },
};
