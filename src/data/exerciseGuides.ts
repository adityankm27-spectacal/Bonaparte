/**
 * Step-by-step form guides, keyed by exercise id (the slug from exercises.ts).
 * setup = how to get into position, steps = the rep itself, tips = common mistakes to avoid.
 */
export interface ExerciseGuide {
  setup: string[];
  steps: string[];
  tips: string[];
}

export const EXERCISE_GUIDES: Record<string, ExerciseGuide> = {
  /* ---------------- Chest ---------------- */
  'barbell-bench-press': {
    setup: [
      'Lie flat on the bench with your eyes directly under the bar.',
      'Plant both feet flat on the floor and squeeze your shoulder blades back and down.',
      'Grip the bar slightly wider than shoulder-width, wrists stacked straight over your forearms.',
    ],
    steps: [
      'Unrack the bar and hold it straight over your mid-chest with arms locked.',
      'Lower it under control to touch your lower chest (nipple line), elbows tucked to about 45°.',
      'Pause briefly without bouncing off your chest.',
      'Drive the bar back up and slightly toward your face until arms are locked out.',
    ],
    tips: [
      "Don't flare your elbows straight out to the sides — it stresses the shoulder joint.",
      'Keep your butt on the bench the whole time; a small arch in the lower back is fine.',
      'Always use a spotter or safety pins when going heavy.',
    ],
  },
  'incline-dumbbell-press': {
    setup: [
      'Set the bench to a 30–45° incline — steeper hits more shoulder than chest.',
      'Sit back with a dumbbell resting on each thigh.',
      'Kick the dumbbells up one at a time as you lie back, shoulder blades pinned.',
    ],
    steps: [
      'Start with both dumbbells locked out above your upper chest.',
      'Lower them slowly until they are level with your chest and you feel a stretch.',
      'Keep your elbows at roughly 45° from your torso, not flared wide.',
      'Press back up and slightly inward, stopping just short of clanking them together.',
    ],
    tips: [
      "Don't let your elbows drop far below the bench — it overstretches the shoulder.",
      'Control the lowering phase; that stretch is where most of the growth happens.',
      'Keep your feet planted and core braced so you are not wobbling.',
    ],
  },
  'dumbbell-bench-press': {
    setup: [
      'Lie flat on the bench with a dumbbell resting on each thigh.',
      'Kick them up to your chest one at a time as you lie back.',
      'Set your shoulder blades back and down, feet flat on the floor.',
    ],
    steps: [
      'Press both dumbbells to lockout directly over your mid-chest.',
      'Lower them under control to chest level, elbows about 45° from your body.',
      'Feel a stretch across the chest at the bottom without letting the shoulders roll forward.',
      'Press back up along the same path until arms are locked.',
    ],
    tips: [
      'Dumbbells let you go deeper than a barbell — use that range, but stop before pain.',
      "Don't bang the dumbbells together at the top; keep tension on the chest.",
      'To finish safely, bring them to your chest and sit up with the momentum.',
    ],
  },
  'chest-fly-machine': {
    setup: [
      'Adjust the seat so the handles sit at roughly chest height.',
      'Sit with your back flat against the pad and feet planted.',
      'Grip both handles with a slight bend in your elbows — keep that bend fixed.',
    ],
    steps: [
      'Squeeze your chest to bring the handles together in front of you.',
      'Pause for a second at the top and consciously squeeze the pecs.',
      'Let the handles travel back out slowly until you feel a stretch across the chest.',
      'Stop before your elbows go far behind your torso.',
    ],
    tips: [
      "Don't turn it into a press by bending and extending your elbows.",
      'Slow, controlled reps beat heavy weight on this movement.',
      'Keep your shoulders down and back — never let them shrug up toward your ears.',
    ],
  },
  'cable-crossover': {
    setup: [
      'Set both pulleys to the high position and attach single handles.',
      'Grab one handle in each hand and take a step forward into a staggered stance.',
      'Lean slightly forward with a small, fixed bend in the elbows.',
    ],
    steps: [
      'Start with arms open wide, feeling a stretch across the chest.',
      'Sweep both hands down and in until they meet in front of your hips or waist.',
      'Squeeze the chest hard for a beat at the bottom.',
      'Let your arms travel back out slowly along the same arc.',
    ],
    tips: [
      'Keep the elbow angle locked — this is a fly, not a pressdown.',
      'Adjust pulley height to change emphasis: high-to-low hits lower chest, low-to-high hits upper.',
      'Stay leaned slightly forward so tension stays on the chest, not the shoulders.',
    ],
  },
  'push-up': {
    setup: [
      'Place your hands on the floor slightly wider than shoulder-width.',
      'Extend your legs back so your body forms one straight line from head to heels.',
      'Brace your core and squeeze your glutes.',
    ],
    steps: [
      'Lower your chest toward the floor by bending the elbows to about 45°.',
      'Go down until your chest is roughly a fist-width from the ground.',
      'Keep your body rigid — hips should not sag or pike up.',
      'Push the floor away and lock out your elbows at the top.',
    ],
    tips: [
      "Don't let your head poke forward — keep your neck in line with your spine.",
      'If full push-ups are too hard, put your hands on a bench instead of dropping to your knees.',
      'Elbows flared straight out to the sides is the most common form error.',
    ],
  },
  dips: {
    setup: [
      'Grip parallel bars and press up so your arms are locked and supporting your bodyweight.',
      'Lean your torso forward about 30° to bias the chest.',
      'Cross your ankles behind you and brace your core.',
    ],
    steps: [
      'Lower yourself by bending the elbows, keeping the forward lean.',
      'Descend until your shoulders are roughly level with your elbows.',
      'Stop if you feel a sharp pull in the front of the shoulder.',
      'Press back up through your palms until your arms are locked.',
    ],
    tips: [
      'Staying upright shifts the work to triceps; leaning forward shifts it to chest.',
      "Don't drop too deep — it is the fastest way to hurt a shoulder.",
      'Use an assisted dip machine or a band if you cannot control your bodyweight yet.',
    ],
  },

  /* ---------------- Back ---------------- */
  deadlift: {
    setup: [
      'Stand with mid-foot under the bar, feet about hip-width apart.',
      'Hinge at the hips and grip the bar just outside your legs.',
      'Drop your hips until your shins touch the bar, chest up, back flat.',
      'Take a big breath, brace your core, and pull the slack out of the bar.',
    ],
    steps: [
      'Drive through your whole foot and push the floor away — do not yank the bar.',
      'Keep the bar dragging close to your shins and thighs the entire way up.',
      'Stand tall by locking hips and knees at the same time; squeeze your glutes.',
      'Reverse the motion by pushing your hips back first, then bending the knees.',
    ],
    tips: [
      'A rounded lower back is the number one injury risk — reset if you cannot keep it flat.',
      "Don't lean back or hyperextend at the top; finish standing straight.",
      'Reset your breath and brace before every single rep.',
    ],
  },
  'pull-up': {
    setup: [
      'Grip the bar slightly wider than shoulder-width with palms facing away.',
      'Hang with arms fully extended, shoulders active (not fully relaxed).',
      'Cross your ankles and brace your core so you do not swing.',
    ],
    steps: [
      'Start by pulling your shoulder blades down and back.',
      'Drive your elbows down toward your ribs to pull your chest to the bar.',
      'Pull until your chin clears the bar.',
      'Lower yourself all the way down under control to a full hang.',
    ],
    tips: [
      "Don't kip or swing unless you are deliberately training that way.",
      'Think "pull the bar to you", not "pull yourself up" — it engages the lats better.',
      'Use a band or assisted machine to build up; half-reps build much less.',
    ],
  },
  'lat-pulldown': {
    setup: [
      'Set the thigh pad snug so you are not lifted off the seat.',
      'Grip the bar wider than shoulder-width, palms facing away.',
      'Sit tall with a slight backward lean of about 15°, chest up.',
    ],
    steps: [
      'Depress your shoulder blades before your arms start pulling.',
      'Drive your elbows down and back, bringing the bar to your upper chest.',
      'Squeeze your lats hard at the bottom for a beat.',
      'Let the bar rise back up slowly until your arms are fully extended.',
    ],
    tips: [
      'Never pull the bar behind your neck — it puts the shoulder in a risky position.',
      "Don't lean way back and turn it into a row.",
      'Keep your chest proud; rounding forward kills lat engagement.',
    ],
  },
  'bent-over-barbell-row': {
    setup: [
      'Stand with feet hip-width, gripping the bar just outside your knees.',
      'Hinge at the hips until your torso is at roughly 45° (or closer to parallel).',
      'Flatten your back, brace your core, and let the bar hang at arms length.',
    ],
    steps: [
      'Pull the bar toward your lower ribs / upper stomach.',
      'Lead with your elbows and drive them back past your torso.',
      'Squeeze your shoulder blades together at the top.',
      'Lower the bar under control back to full arm extension.',
    ],
    tips: [
      "Don't let your torso pop up and down — the hinge angle stays fixed.",
      'Avoid jerking the weight up with your lower back.',
      'Keep your neck neutral by looking at the floor a few feet ahead.',
    ],
  },
  'seated-cable-row': {
    setup: [
      'Sit with your feet on the platform and a slight bend in the knees.',
      'Grab the handle and sit up tall with your chest lifted.',
      'Let your arms extend fully so you feel a stretch in the upper back.',
    ],
    steps: [
      'Pull your shoulder blades back first, then bend the elbows.',
      'Draw the handle to your lower ribs, keeping elbows close to your sides.',
      'Squeeze the mid-back for a beat at the end of the pull.',
      'Extend your arms back out slowly, letting the shoulder blades spread.',
    ],
    tips: [
      "Don't rock your torso back and forth for momentum.",
      'Keep your lower back from rounding when your arms extend.',
      'Shoulders stay down — do not shrug at the top of the pull.',
    ],
  },
  'dumbbell-row': {
    setup: [
      'Place one knee and the same-side hand on a flat bench.',
      'Plant the other foot on the floor and hold a dumbbell in your free hand.',
      'Flatten your back so your torso is roughly parallel to the floor.',
    ],
    steps: [
      'Let the dumbbell hang straight down with a slight stretch in the lat.',
      'Pull it up toward your hip, driving your elbow back past your torso.',
      'Squeeze your back at the top without rotating your shoulders.',
      'Lower the weight all the way down under control.',
    ],
    tips: [
      "Don't twist your torso to help the weight up.",
      'Row toward the hip, not straight out to the shoulder.',
      'Keep your neck in line with your spine, eyes down.',
    ],
  },
  't-bar-row': {
    setup: [
      'Straddle the bar and attach a close-grip handle under it.',
      'Hinge at the hips with a flat back, chest up, knees slightly bent.',
      'Grip the handle and lift the weight just off the floor to start.',
    ],
    steps: [
      'Pull the handle toward your stomach, driving your elbows back.',
      'Keep your torso angle fixed throughout the pull.',
      'Squeeze your shoulder blades together at the top.',
      'Lower the weight under control until your arms are fully extended.',
    ],
    tips: [
      "Don't use your legs and lower back to heave the weight up.",
      'If your back starts rounding, drop the weight immediately.',
      'Chest-supported T-bar rows are a safer variation for the lower back.',
    ],
  },
  'face-pull': {
    setup: [
      'Set a cable pulley to slightly above head height and attach a rope.',
      'Grab the rope with both hands, thumbs facing you (neutral grip).',
      'Step back until your arms are extended and the weight is off the stack.',
    ],
    steps: [
      'Pull the rope toward your forehead, separating your hands as you go.',
      'Drive your elbows high and out to the sides.',
      'Finish with your hands beside your ears and shoulder blades squeezed.',
      'Extend your arms back out slowly under control.',
    ],
    tips: [
      'This is a rear-delt and rotator-cuff exercise — go light and controlled.',
      "Don't let your elbows drop below your hands during the pull.",
      'Great as a warm-up or a finisher for shoulder health.',
    ],
  },

  /* ---------------- Shoulders ---------------- */
  'overhead-press': {
    setup: [
      'Set the bar at upper-chest height in a rack and grip just outside shoulder-width.',
      'Unrack it onto your front delts, elbows slightly in front of the bar.',
      'Stand with feet hip-width, squeeze glutes and brace your core hard.',
    ],
    steps: [
      'Tuck your chin slightly so the bar has a clear path past your face.',
      'Press the bar straight up, not forward.',
      'Once past your forehead, push your head "through" so the bar finishes over your ears.',
      'Lock out overhead, then lower under control back to your front delts.',
    ],
    tips: [
      "Don't lean back excessively — that turns it into a standing incline press.",
      'Keep your ribs down and core tight to protect the lower back.',
      'If your shoulders lack mobility, press seated with dumbbells instead.',
    ],
  },
  'dumbbell-shoulder-press': {
    setup: [
      'Sit on a bench with back support set upright (or just short of vertical).',
      'Kick the dumbbells up to shoulder height, palms facing forward.',
      'Plant your feet and brace your core.',
    ],
    steps: [
      'Press both dumbbells up and slightly inward.',
      'Stop just short of them touching at the top, arms nearly locked.',
      'Lower them under control until your elbows are at about 90°.',
      'Keep the dumbbells roughly over your elbows the whole time.',
    ],
    tips: [
      "Don't arch your lower back off the pad to push heavier weight.",
      'Avoid going too deep at the bottom if it pinches the shoulder.',
      'Keep wrists straight — do not let them bend back under the load.',
    ],
  },
  'lateral-raise': {
    setup: [
      'Stand with a light dumbbell in each hand at your sides.',
      'Keep a soft, fixed bend in the elbows.',
      'Lean forward very slightly and brace your core.',
    ],
    steps: [
      'Raise both arms out to the sides, leading with your elbows.',
      'Stop when your arms reach shoulder height — no higher.',
      'Pause briefly at the top with pinkies slightly higher than thumbs.',
      'Lower slowly back to your sides, resisting the whole way down.',
    ],
    tips: [
      'Ego-lifting ruins this move — light weight with strict form works far better.',
      "Don't swing your body or shrug your traps to get the weight up.",
      'Think about pushing the dumbbells out and away, not just lifting them up.',
    ],
  },
  'rear-delt-fly': {
    setup: [
      'Hold a light dumbbell in each hand and hinge forward at the hips.',
      'Let your torso come to roughly 45° or parallel to the floor.',
      'Let the dumbbells hang below your chest, elbows slightly bent.',
    ],
    steps: [
      'Raise both arms out to the sides in a wide arc.',
      'Lead with your elbows and think about pulling your shoulder blades apart, not together.',
      'Stop when your arms are level with your torso.',
      'Lower under control back to the starting position.',
    ],
    tips: [
      'Rear delts respond to light weight and high reps — do not go heavy.',
      "Don't let your torso rise as you fatigue.",
      'Keep your neck relaxed and eyes on the floor.',
    ],
  },
  'arnold-press': {
    setup: [
      'Sit upright on a bench with back support.',
      'Hold dumbbells in front of your chest, palms facing you, elbows tucked in.',
      'Brace your core and keep your feet planted.',
    ],
    steps: [
      'Press up while rotating your palms to face forward.',
      'Finish with arms nearly locked overhead, palms forward.',
      'Reverse the rotation as you lower back down.',
      'Return to the start with palms facing you at chest height.',
    ],
    tips: [
      'The rotation should be smooth and continuous, not a jerky twist at the end.',
      'Go lighter than a standard shoulder press — the rotation adds shoulder stress.',
      'Skip this one if you have any shoulder impingement issues.',
    ],
  },
  'upright-row': {
    setup: [
      'Hold a barbell or dumbbells in front of your thighs, palms facing you.',
      'Use a grip slightly wider than shoulder-width to be shoulder-friendly.',
      'Stand tall with core braced.',
    ],
    steps: [
      'Pull the weight straight up along your body, leading with the elbows.',
      'Stop when your upper arms reach roughly shoulder height.',
      'Pause briefly at the top.',
      'Lower under control back to your thighs.',
    ],
    tips: [
      "Don't pull above shoulder height — that is where shoulder impingement happens.",
      'A narrow grip increases impingement risk; go wider.',
      'If it pinches at all, swap it for lateral raises or face pulls.',
    ],
  },

  /* ---------------- Biceps ---------------- */
  'barbell-curl': {
    setup: [
      'Stand with feet hip-width, holding a barbell with an underhand shoulder-width grip.',
      'Let the bar hang at arms length against your thighs.',
      'Pin your elbows to your sides and brace your core.',
    ],
    steps: [
      'Curl the bar up by bending only at the elbows.',
      'Keep your upper arms locked in place beside your torso.',
      'Squeeze the biceps hard at the top.',
      'Lower the bar slowly all the way to full arm extension.',
    ],
    tips: [
      "Don't swing your hips or lean back to heave the weight up.",
      'Elbows drifting forward turns it into a front raise.',
      'The lowering phase builds as much muscle as the lift — control it.',
    ],
  },
  'dumbbell-curl': {
    setup: [
      'Stand or sit holding a dumbbell in each hand, palms facing forward.',
      'Keep your elbows tucked against your ribs.',
      'Stand tall with shoulders back and core braced.',
    ],
    steps: [
      'Curl one or both dumbbells up toward your shoulder.',
      'Keep your upper arm still — only the forearm moves.',
      'Squeeze at the top for a beat.',
      'Lower slowly until your arm is completely straight.',
    ],
    tips: [
      "Don't let your shoulders roll forward as you curl.",
      'Avoid using your body to bounce the weight up.',
      'Supinating (twisting palm up) as you curl adds extra bicep contraction.',
    ],
  },
  'hammer-curl': {
    setup: [
      'Hold a dumbbell in each hand with palms facing your body (neutral grip).',
      'Stand tall with elbows pinned to your sides.',
      'Brace your core and keep shoulders back.',
    ],
    steps: [
      'Curl the dumbbell up while keeping the palm facing inward the whole time.',
      'Bring it up toward your shoulder without rotating the wrist.',
      'Pause briefly at the top.',
      'Lower under control to full extension.',
    ],
    tips: [
      'This hits the brachialis and forearms more than a standard curl.',
      "Don't swing the weight or let your elbows drift forward.",
      'You can alternate arms or do both at once — just stay strict.',
    ],
  },
  'preacher-curl': {
    setup: [
      'Adjust the preacher bench so the top pad sits under your armpits.',
      'Rest the backs of your upper arms flat against the pad.',
      'Grip the bar or dumbbell with an underhand grip.',
    ],
    steps: [
      'Start with your arms almost fully extended (keep a slight bend).',
      'Curl the weight up toward your shoulders.',
      'Squeeze the biceps at the top.',
      'Lower slowly until just short of full lockout.',
    ],
    tips: [
      "Don't snap into full lockout at the bottom — it strains the elbow tendons.",
      'Keep your upper arms flat against the pad the whole set.',
      'Go lighter here; the pad removes all your ability to cheat.',
    ],
  },
  'cable-curl': {
    setup: [
      'Set a cable pulley to the lowest position and attach a straight or EZ bar.',
      'Stand a step back from the machine, feet hip-width.',
      'Grip the bar underhand and pin your elbows to your sides.',
    ],
    steps: [
      'Curl the bar up toward your shoulders, elbows fixed.',
      'Squeeze the biceps hard at the top.',
      'Lower slowly, resisting the cable the whole way.',
      'Stop just short of the weight stack touching down.',
    ],
    tips: [
      'Cables keep constant tension — you never get a rest at the bottom.',
      "Don't lean back or let your elbows travel forward.",
      'Keep your wrists straight and neutral.',
    ],
  },

  /* ---------------- Triceps ---------------- */
  'tricep-pushdown': {
    setup: [
      'Attach a rope or straight bar to a high cable pulley.',
      'Stand facing the machine, feet hip-width, leaning very slightly forward.',
      'Grip the attachment and tuck your elbows tight to your sides.',
    ],
    steps: [
      'Start with your forearms at about parallel to the floor.',
      'Push the attachment down by straightening your elbows only.',
      'Lock out at the bottom and squeeze the triceps hard.',
      'Let the weight rise back up under control to the start.',
    ],
    tips: [
      'Elbows must stay pinned — if they flare out, you are using your chest and shoulders.',
      "Don't lean your whole bodyweight into the bar.",
      'With a rope, pull the ends apart at the bottom for a stronger contraction.',
    ],
  },
  'overhead-tricep-extension': {
    setup: [
      'Sit or stand holding a dumbbell, EZ bar, or rope overhead.',
      'Extend your arms fully so the weight is directly above your head.',
      'Keep your elbows pointed forward and close to your ears.',
    ],
    steps: [
      'Lower the weight behind your head by bending only at the elbows.',
      'Descend until you feel a strong stretch in the triceps.',
      'Keep your upper arms vertical and still.',
      'Extend back up to full lockout overhead.',
    ],
    tips: [
      "Don't let your elbows flare way out to the sides.",
      'Keep your ribs down and core braced so you do not arch your lower back.',
      'Start light — the stretched position is where triceps are weakest.',
    ],
  },
  'skull-crusher': {
    setup: [
      'Lie flat on a bench holding an EZ bar with a narrow overhand grip.',
      'Press the bar up so your arms are locked over your chest.',
      'Tilt your arms slightly back so the bar sits over your forehead.',
    ],
    steps: [
      'Bend at the elbows to lower the bar toward your forehead or just behind your head.',
      'Keep your upper arms fixed at the same angle throughout.',
      'Stop when you feel a deep stretch in the triceps.',
      'Extend your elbows to press the bar back to the start.',
    ],
    tips: [
      "Don't let your upper arms drift back and turn it into a pullover.",
      'Lowering behind the head instead of to the forehead is easier on the elbows.',
      'Go light and controlled — this move is hard on elbow joints.',
    ],
  },
  'close-grip-bench-press': {
    setup: [
      'Lie on a flat bench and grip the bar at about shoulder-width.',
      'Do not go narrower than shoulder-width — it strains the wrists.',
      'Set your shoulder blades back and plant your feet.',
    ],
    steps: [
      'Unrack the bar and hold it over your lower chest.',
      'Lower it to your lower chest with elbows tucked close to your ribs.',
      'Keep the elbows tracking straight forward, not flared.',
      'Press back up to lockout, focusing on squeezing the triceps.',
    ],
    tips: [
      'Elbow tuck is what makes this a tricep exercise — flare turns it back into a chest press.',
      'Keep your wrists stacked over your forearms.',
      'Use a spotter when working near your limit.',
    ],
  },
  'tricep-dips': {
    setup: [
      'Grip parallel bars and press up to a locked-out arm position.',
      'Keep your torso as upright as possible — this is what targets triceps.',
      'Cross your ankles and brace your core.',
    ],
    steps: [
      'Lower yourself by bending the elbows straight back.',
      'Keep your elbows tucked in close to your body, not flaring out.',
      'Descend until your elbows are at about 90°.',
      'Press back up to full lockout, squeezing the triceps.',
    ],
    tips: [
      'Leaning forward shifts the work to your chest — stay upright.',
      "Don't drop below 90° at the elbow if it bothers your shoulders.",
      'Bench dips are an easier alternative if bodyweight is too much.',
    ],
  },

  /* ---------------- Legs ---------------- */
  'barbell-back-squat': {
    setup: [
      'Set the bar just below shoulder height in the rack.',
      'Step under and place it across your upper traps or rear delts.',
      'Grip the bar, squeeze your shoulder blades, and unrack by standing tall.',
      'Step back into a stance slightly wider than shoulder-width, toes turned out ~20°.',
    ],
    steps: [
      'Take a big breath into your belly and brace your core hard.',
      'Push your hips back and bend your knees at the same time.',
      'Descend until your hip crease is at or just below your knee.',
      'Drive up through your mid-foot, keeping your chest up and knees tracking over your toes.',
    ],
    tips: [
      "Don't let your knees cave inward — actively push them out.",
      'Avoid rounding your lower back at the bottom ("butt wink") — reduce depth if needed.',
      'Always squat in a rack with the safety pins set at the right height.',
    ],
  },
  'front-squat': {
    setup: [
      'Set the bar at upper-chest height in the rack.',
      'Rest the bar across your front delts and lift your elbows high.',
      'Use a clean grip (fingers under the bar) or cross-arm grip.',
      'Unrack and step back with feet shoulder-width, toes slightly out.',
    ],
    steps: [
      'Brace hard and keep your elbows pointed forward and high.',
      'Descend by bending your knees, staying as upright as possible.',
      'Go down until your thighs are at least parallel to the floor.',
      'Drive up through your mid-foot, keeping your torso vertical.',
    ],
    tips: [
      'Dropping your elbows will dump the bar forward — keep them up throughout.',
      'This demands more ankle and wrist mobility than a back squat.',
      'Use much lighter weight than your back squat, especially at first.',
    ],
  },
  'leg-press': {
    setup: [
      'Sit in the machine with your back and hips flat against the pad.',
      'Place your feet shoulder-width on the platform, mid-foot.',
      'Release the safety catches and hold the handles.',
    ],
    steps: [
      'Lower the platform by bending your knees under control.',
      'Descend until your knees reach roughly 90° or slightly deeper.',
      'Stop before your lower back rounds off the pad.',
      'Press back up through your heels without fully locking your knees.',
    ],
    tips: [
      'Never let your lower back lift off the pad — that is how discs get injured.',
      "Don't slam your knees into full lockout at the top.",
      'Higher foot placement hits hamstrings/glutes; lower hits quads.',
    ],
  },
  'leg-extension': {
    setup: [
      'Sit with your back flat against the pad.',
      'Adjust the ankle pad so it rests just above your feet, on the lower shin.',
      'Align your knees with the machine\'s pivot point.',
    ],
    steps: [
      'Extend your knees to lift the pad until your legs are nearly straight.',
      'Squeeze the quads hard at the top for a beat.',
      'Lower the weight slowly under control.',
      'Stop just before the weight stack touches down to keep tension.',
    ],
    tips: [
      "Don't kick explosively into lockout — it stresses the knee joint.",
      'Keep your butt down on the seat; do not lift off to help.',
      'Hold the handles and keep your torso still.',
    ],
  },
  'bulgarian-split-squat': {
    setup: [
      'Stand about two feet in front of a bench, facing away.',
      'Place the top of your rear foot on the bench behind you.',
      'Hold dumbbells at your sides or use just bodyweight to start.',
    ],
    steps: [
      'Lower straight down by bending your front knee.',
      'Descend until your front thigh is roughly parallel to the floor.',
      'Keep most of your weight in the front leg — the rear leg is for balance only.',
      'Drive up through your front heel to return to the start.',
    ],
    tips: [
      'If your front knee shoots way past your toes, step further forward.',
      'Keep your torso mostly upright; a slight forward lean is fine.',
      'Finish all reps on one leg before switching.',
    ],
  },
  lunges: {
    setup: [
      'Stand tall with feet hip-width, holding dumbbells at your sides (or bodyweight).',
      'Brace your core and keep your chest up.',
      'Pick a clear path if you are doing walking lunges.',
    ],
    steps: [
      'Step forward with one leg into a long stride.',
      'Lower straight down until both knees are at about 90°.',
      'Keep your front shin roughly vertical and your rear knee just off the floor.',
      'Push through the front heel to stand back up or step through.',
    ],
    tips: [
      "Don't let your front knee cave inward.",
      'Too short a stride pushes the knee too far forward — step further out.',
      'Keep your torso upright; leaning forward shifts stress to the lower back.',
    ],
  },
  'romanian-deadlift': {
    setup: [
      'Stand holding a barbell or dumbbells in front of your thighs.',
      'Feet hip-width, knees softly bent (and they stay that way).',
      'Set your shoulder blades back and brace your core.',
    ],
    steps: [
      'Push your hips straight back, letting the bar slide down your thighs.',
      'Keep your back flat and the bar close to your legs the whole time.',
      'Descend until you feel a strong stretch in your hamstrings (usually mid-shin).',
      'Drive your hips forward to stand tall, squeezing your glutes at the top.',
    ],
    tips: [
      'This is a hip hinge, not a squat — the knee angle barely changes.',
      "Don't round your lower back chasing extra depth; stop where your hamstrings limit you.",
      'The bar drifting away from your legs will wreck your lower back.',
    ],
  },
  'leg-curl': {
    setup: [
      'Lie face down (or sit, depending on the machine) and align your knees with the pivot.',
      'Set the ankle pad just above your heels on the Achilles.',
      'Grip the handles and keep your hips pressed into the pad.',
    ],
    steps: [
      'Curl your heels toward your glutes by bending the knees.',
      'Squeeze the hamstrings hard at the top of the curl.',
      'Lower the weight slowly under control.',
      'Stop just short of full leg extension to keep tension.',
    ],
    tips: [
      "Don't lift your hips off the pad to swing the weight up.",
      'Point your toes toward your shins to bias the hamstrings more.',
      'Control the negative — hamstrings are highly responsive to slow lowering.',
    ],
  },
  'hip-thrust': {
    setup: [
      'Sit on the floor with your upper back against a bench, bench at shoulder-blade height.',
      'Roll a padded barbell over your hips.',
      'Plant your feet flat, shoulder-width, shins vertical at the top position.',
    ],
    steps: [
      'Tuck your chin and brace your core.',
      'Drive through your heels to lift your hips until your torso is parallel to the floor.',
      'Squeeze your glutes hard at the top — do not overextend the lower back.',
      'Lower your hips under control until just above the floor.',
    ],
    tips: [
      'Finish with a posterior tilt (glute squeeze), not by arching your back.',
      'If your feet are too far forward you will feel it in the hamstrings instead of glutes.',
      'Use a pad or folded mat on the bar — it will bruise otherwise.',
    ],
  },
  'standing-calf-raise': {
    setup: [
      'Stand with the balls of your feet on the edge of a step or machine platform.',
      'Let your heels hang off the edge.',
      'Stand tall with legs straight (soft knees, not locked).',
    ],
    steps: [
      'Drop your heels below the platform for a deep stretch.',
      'Press up onto your toes as high as you can.',
      'Squeeze the calves hard at the top for a full second.',
      'Lower slowly back into the stretch.',
    ],
    tips: [
      "Don't bounce — calves respond to a controlled stretch and pause.",
      'Keep your knees straight; bending them shifts work to the soleus.',
      'Full range beats heavy weight here.',
    ],
  },
  'seated-calf-raise': {
    setup: [
      'Sit with the balls of your feet on the platform and the pad snug on your lower thighs.',
      'Let your heels hang below the platform.',
      'Release the safety lever.',
    ],
    steps: [
      'Lower your heels for a deep stretch at the bottom.',
      'Push up onto your toes as high as possible.',
      'Hold the squeeze at the top for a beat.',
      'Lower slowly back into the stretch.',
    ],
    tips: [
      'The bent-knee position targets the soleus (deeper calf muscle).',
      "Don't bounce off the bottom using tendon rebound.",
      'Higher reps (15–20+) tend to work best for calves.',
    ],
  },

  /* ---------------- Core ---------------- */
  plank: {
    setup: [
      'Get on the floor resting on your forearms, elbows directly under your shoulders.',
      'Extend your legs back with feet hip-width apart.',
      'Form a straight line from your head through your heels.',
    ],
    steps: [
      'Brace your abs as if bracing for a punch.',
      'Squeeze your glutes and tuck your pelvis slightly under.',
      'Keep breathing steadily — do not hold your breath.',
      'Hold the position for time, stopping when your form breaks.',
    ],
    tips: [
      'Sagging hips is the most common error — it puts strain on the lower back.',
      'Piking your hips up makes it easier and defeats the purpose.',
      'A hard 30-second plank beats a sloppy 2-minute one.',
    ],
  },
  'hanging-leg-raise': {
    setup: [
      'Hang from a pull-up bar with an overhand grip, arms straight.',
      'Engage your shoulders so you are not hanging fully limp.',
      'Let your legs hang straight below you.',
    ],
    steps: [
      'Brace your core and tilt your pelvis back slightly.',
      'Raise your legs up, keeping them straight (or bent for an easier version).',
      'Lift until your legs are at least parallel to the floor.',
      'Lower them slowly under control without swinging.',
    ],
    tips: [
      "Don't use momentum — if you are swinging, switch to bent-knee raises.",
      'The pelvic tilt at the start is what makes it an ab exercise instead of a hip flexor one.',
      'Use straps if your grip fails before your abs do.',
    ],
  },
  'cable-crunch': {
    setup: [
      'Attach a rope to a high pulley and kneel facing the machine.',
      'Hold the rope beside your head or at your temples.',
      'Start with your hips fixed and your torso upright.',
    ],
    steps: [
      'Crunch down by flexing your spine, bringing your elbows toward your thighs.',
      'Round your upper back deliberately — this is a spinal flexion movement.',
      'Squeeze your abs hard at the bottom.',
      'Return slowly to the upright start position.',
    ],
    tips: [
      "Don't hinge at the hips — the movement comes from curling the spine.",
      'Keep your hips in the same place the whole set.',
      'Do not pull with your arms; they just hold the rope in place.',
    ],
  },
  'russian-twist': {
    setup: [
      'Sit on the floor with knees bent and heels on or just off the ground.',
      'Lean your torso back to about 45°, keeping your back straight.',
      'Hold a weight plate or dumbbell at your chest.',
    ],
    steps: [
      'Brace your core and rotate your torso to one side.',
      'Bring the weight beside your hip.',
      'Rotate through the center to the other side.',
      'Keep the movement controlled — rotate from the ribcage, not the arms.',
    ],
    tips: [
      "Don't round your lower back as you lean.",
      'Slow and controlled beats fast flailing.',
      'Keep your hips facing forward; only the upper body rotates.',
    ],
  },
  'ab-wheel-rollout': {
    setup: [
      'Kneel on a mat holding the ab wheel with both hands under your shoulders.',
      'Brace your core hard and tuck your pelvis slightly under.',
      'Keep your arms straight or very slightly bent.',
    ],
    steps: [
      'Roll the wheel forward slowly, extending your body.',
      'Go only as far as you can while keeping your lower back flat.',
      'Pause briefly at your furthest controlled point.',
      'Pull with your abs and lats to roll back to the start.',
    ],
    tips: [
      'The moment your lower back arches, you have gone too far.',
      'Start with a very short range and build up over weeks.',
      'Rolling out against a wall is a great way to limit range safely.',
    ],
  },

  /* ---------------- Cardio ---------------- */
  'treadmill-run': {
    setup: [
      'Set a 1–2% incline to better mimic outdoor running.',
      'Start with a 3–5 minute walk or slow jog to warm up.',
      'Stand tall with a relaxed upper body.',
    ],
    steps: [
      'Build up to your target pace gradually.',
      'Land with your foot under your body, not way out in front.',
      'Keep your cadence quick and your stride short rather than overreaching.',
      'Finish with a 3–5 minute cooldown walk.',
    ],
    tips: [
      "Don't hold the handrails — it wrecks your running mechanics.",
      'Avoid heavy heel-striking with a long stride; it jars the knees.',
      'Keep your gaze forward, not down at your feet.',
    ],
  },
  cycling: {
    setup: [
      'Set the saddle height so your knee has a slight bend at the bottom of the pedal stroke.',
      'Adjust the handlebars so you are not overreaching.',
      'Start pedaling at light resistance to warm up for 5 minutes.',
    ],
    steps: [
      'Increase resistance to your working level.',
      'Keep a smooth, circular pedal stroke — push down and pull through.',
      'Maintain a cadence of roughly 80–100 rpm for steady-state work.',
      'Cool down with 3–5 minutes of easy spinning.',
    ],
    tips: [
      'A saddle that is too low is the most common cause of knee pain.',
      "Don't rock your hips side to side — that means the seat is too high.",
      'Keep a relaxed grip and shoulders down away from your ears.',
    ],
  },
  'rowing-machine': {
    setup: [
      'Strap your feet in with the strap across the widest part of your foot.',
      'Sit tall and grab the handle with an overhand grip.',
      'Start compressed: shins vertical, arms straight, torso leaning slightly forward.',
    ],
    steps: [
      'Drive with your LEGS first — push the footplate away.',
      'Once your legs are almost straight, swing your torso back to about 11 o\'clock.',
      'Finally, pull the handle to your lower ribs with your arms.',
      'Reverse the order to return: arms out, torso forward, then bend the knees.',
    ],
    tips: [
      'The order is legs → body → arms on the drive, and arms → body → legs on the recovery.',
      "Don't yank with your arms first — that is the classic beginner mistake.",
      'Keep your back flat; never round it to reach further forward.',
    ],
  },
  'jump-rope': {
    setup: [
      'Size the rope: step on the middle, handles should reach your armpits.',
      'Stand tall with elbows tucked close to your ribs.',
      'Hold the handles lightly out to your sides.',
    ],
    steps: [
      'Turn the rope using your wrists, not your whole arms.',
      'Jump just an inch or two off the ground — only enough to clear the rope.',
      'Land softly on the balls of your feet with soft knees.',
      'Keep a steady rhythm and stay relaxed.',
    ],
    tips: [
      'Jumping too high is the fastest way to gas out — stay low.',
      "Don't swing from the shoulders; it is all in the wrists.",
      'Start with 30-second intervals and build from there.',
    ],
  },
};

export function getGuide(exerciseId: string): ExerciseGuide | null {
  return EXERCISE_GUIDES[exerciseId] ?? null;
}
