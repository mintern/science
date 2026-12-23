/*
  The whole list lives here. To add or change an experiment, edit this file; there is no build step.

  id      short, unique, never changed later (ticks and stars are saved under it)
  topic   one of TOPICS
  do      what you do
  why     the actual mechanism, in plain words
  prep    minutes to set up
  wait    "session" (done in one sitting), "overnight" or "days"
  wow     true if it gets a gasp
  care    optional: anything an adult should handle or watch
  need    materials
  page    optional: our own lesson page
  links   optional: outside write-ups. verdict is one of
            "good"    read it, and the explanation holds up
            "method"  read it, good instructions, but use our note for the why
            "unread"  trusted publisher, but the page has not been checked yet
*/

const TOPICS = [
  "Solids, liquids and gases",
  "Crystals and mixtures",
  "Air",
  "Water and floating",
  "Heat",
  "Forces and motion",
  "Electricity and magnets",
  "Light",
  "Sound",
  "Chemical changes",
  "Living things and Earth",
];

const EXPERIMENTS = [
  // ---------- Solids, liquids and gases ----------
  {
    id: "puddles", topic: "Solids, liquids and gases", title: "Where do puddles go?",
    do: "Put one drop of water on the back of your hand and watch it vanish. Chalk around a puddle and check it through the day.",
    why: "Water particles are always moving, and the fastest ones at the surface break free into the air. This happens at any temperature, not only when water boils.",
    prep: 2, wait: "session", need: "Water, chalk",
    links: [{ name: "American Chemical Society", url: "https://www.acs.org/education/resources/k-8/inquiryinaction/kindergarten/chapter-1/why-do-puddles-dry-up.html", verdict: "unread" }],
  },
  {
    id: "cloud", topic: "Solids, liquids and gases", title: "Cloud in a jar", wow: true,
    do: "Swirl hot water in a jar, add a puff of smoke from a blown-out match, and set a bowl of ice on top.",
    why: "Water vapor is invisible. When it cools, it gathers into droplets you can see, and it needs tiny specks such as smoke or dust to gather on.",
    prep: 5, wait: "session", care: "Match and hot water", need: "Large jar, ice, bowl, match",
    links: [
      { name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/fog-chamber", verdict: "good", note: "Makes the cloud a different way, by pulling on a rubber glove stretched over the jar." },
      { name: "Institute of Physics", url: "https://spark.iop.org/cloud-glass", verdict: "unread" },
    ],
  },
  {
    id: "sweaty-glass", topic: "Solids, liquids and gases", title: "The sweaty glass mystery",
    do: "Fill a lidded jar with ice and colored water, dry the outside, and weigh it. Weigh it again once it is dripping.",
    why: "The jar gets heavier and the drops are clear, so nothing leaked out. The water came from the air, where vapor touched the cold glass and turned to liquid.",
    prep: 5, wait: "session", need: "Lidded jar, ice, food coloring, kitchen scale. Works poorly in very dry winter air.",
    links: [{ name: "American Chemical Society", url: "https://www.acs.org/education/resources/k-8/inquiryinaction/fifth-grade/chapter-1-investigating-matter-at-the-particle-level/lesson-1-4--the-water-cycle.html", verdict: "unread" }],
  },
  {
    id: "ice-expands", topic: "Solids, liquids and gases", title: "Ice needs more room",
    do: "Half fill a plastic bottle, mark the water line, and freeze it standing up. Compare the ice with the line.",
    why: "Freezing water particles lock into an open pattern with gaps in it, so the same water takes up about 9% more space. That is why ice floats and pipes burst.",
    prep: 3, wait: "overnight", need: "Plastic bottle (never glass), marker, freezer",
  },
  {
    id: "ice-cream", topic: "Solids, liquids and gases", title: "Ice cream in a bag", wow: true,
    do: "Seal cream, sugar and vanilla in a small bag. Shake it inside a bigger bag of ice and salt for about 10 minutes.",
    why: "Salt lets ice melt at a lower temperature, and melting soaks up heat. The salty slush drops well below the normal freezing point, which is cold enough to freeze the cream.",
    prep: 10, wait: "session", care: "Wrap the bag in a towel, because salty ice can hurt skin", need: "Zip bags, ice, plenty of salt, cream, sugar, vanilla",
  },
  {
    id: "boiling-bubbles", topic: "Solids, liquids and gases", title: "What is inside a boiling bubble?",
    do: "Watch a pan of water heat up from cold. Look for the tiny early bubbles, then the big rolling ones.",
    why: "The tiny early bubbles are air that was dissolved in the water. The big ones are not air at all: they are the water itself, turned into gas.",
    prep: 2, wait: "session", care: "Stove and steam", need: "Pan, water, stove",
  },
  {
    id: "undo-it", topic: "Solids, liquids and gases", title: "Can you undo it?",
    do: "Melt butter, chocolate and ice, then chill them. Fry an egg and toast some bread, then chill those too.",
    why: "Melting only loosens the particles, so cooling puts them back. Cooking joins particles in new ways or makes new substances, and cooling cannot reverse that.",
    prep: 10, wait: "session", care: "Stove and toaster", need: "Butter, chocolate, ice, egg, bread",
    links: [
      { name: "American Chemical Society, melting", url: "https://www.acs.org/education/resources/k-8/inquiryinaction/second-grade/chapter-5/lesson-5-1-changes-caused-by-heating-and-cooling.html", verdict: "unread" },
      { name: "changes that can't go back", url: "https://www.acs.org/education/resources/k-8/inquiryinaction/second-grade/chapter-5/lesson-5-2-heating-can-make-a-change-that-cannot-go-back-again.html", verdict: "unread" },
    ],
  },
  {
    id: "oobleck", topic: "Solids, liquids and gases", title: "Oobleck: solid or liquid?", wow: true,
    do: "Mix about 2 parts cornstarch with 1 part water. Pour it, punch it, and roll it into a ball.",
    why: "When you move slowly, water keeps the grains sliding past each other. A fast squeeze shoves the grains together and they jam, like a solid.",
    prep: 5, wait: "session", need: "Cornstarch, water, a tray. Throw it in the trash, not down the drain.",
  },
  {
    id: "popcorn", topic: "Solids, liquids and gases", title: "Why popcorn pops", wow: true,
    do: "Weigh a quarter cup of kernels, pop them without oil, and weigh them again.",
    why: "Each kernel holds a little water. Heat turns it to steam, the steam pushes until the hull bursts, and the soft inside puffs up. The popcorn weighs less because the steam escaped.",
    prep: 5, wait: "session", care: "Hot popper or pan", need: "Popping corn, air popper or lidded pan, kitchen scale",
  },

  // ---------- Crystals and mixtures ----------
  {
    id: "epsom-crystals", topic: "Crystals and mixtures", title: "Crystals overnight: one recipe, two jars", wow: true,
    do: "Dissolve Epsom salt in hot water and split it between two jars. Chill one and leave the other on the counter.",
    why: "Cold water cannot keep as many salt particles apart, so some lock together, always in the same pattern. Only the chilled jar grows needles.",
    prep: 10, wait: "overnight", care: "Hot tap water, and Epsom salt is not for tasting", need: "Epsom salt, two jars, fridge, magnifier",
    page: "lessons/crystals.html",
  },
  {
    id: "borax-snowflake", topic: "Crystals and mixtures", title: "Crystal snowflake", wow: true,
    do: "Hang a pipe-cleaner snowflake in hot water with as much borax dissolved in it as it will take. Leave it a day.",
    why: "The same idea as the Epsom salt jars, but a big jar of hot water cools slowly. Particles arrive a few at a time, so the crystals grow bigger and chunkier.",
    prep: 15, wait: "overnight", care: "Boiling water, and borax must not be swallowed", need: "Borax, jar, pipe cleaners, string",
    links: [{ name: "Carleton College (SERC)", url: "https://serc.carleton.edu/sp/mnstep/activities/26866.html", verdict: "method", note: "Explains why the borax leaves the water, but not why it forms flat, regular shapes. Our crystal lesson covers that." }],
  },
  {
    id: "salt-dish", topic: "Crystals and mixtures", title: "The salt that comes back",
    do: "Dissolve table salt in warm water, leave a thin layer on a dark plate for a few days, and look at it through a magnifier.",
    why: "Only the water floats off into the air, so the salt is left behind. Its particles stack in a square pattern, so the crystals are tiny cubes.",
    prep: 5, wait: "days", need: "Salt, dark plate, magnifier",
    links: [{ name: "American Chemical Society", url: "https://www.acs.org/education/resources/k-8/inquiryinaction/fifth-grade/chapter-1-investigating-matter-at-the-particle-level/lesson-1-3--dissolving-and-back-again.html", verdict: "unread" }],
  },
  {
    id: "marker-colors", topic: "Crystals and mixtures", title: "The colors hiding in black ink",
    do: "Dot a black washable marker near the edge of a coffee filter and dip just the edge in water.",
    why: "Black ink is a mix of dyes. As water climbs the paper, the dyes that cling to the paper least travel farthest, so the colors separate.",
    prep: 3, wait: "session", need: "Coffee filters, several brands of washable black marker, a cup",
  },

  // ---------- Air ----------
  {
    id: "dry-dive", topic: "Air", title: "The tissue that stays dry",
    do: "Push a tissue into the bottom of a glass. Lower the glass straight down, mouth first, into a bowl of water.",
    why: "The empty glass is already full of air. Air is real stuff that takes up space, and with no way out it keeps the water from filling the glass.",
    prep: 2, wait: "session", need: "Clear glass, tissue, deep bowl",
    links: [{ name: "Institute of Physics", url: "https://spark.iop.org/dry-dive", verdict: "unread" }],
  },
  {
    id: "upside-down-glass", topic: "Air", title: "The upside-down glass", wow: true,
    do: "Fill a glass with water, hold a stiff card on top, flip it over the sink, and let go of the card.",
    why: "Air pushes on everything from every side, including upward. That push on the card is more than enough to hold up a glass of water, and the wet edge keeps air from sneaking in.",
    prep: 2, wait: "session", need: "Glass, stiff card or postcard, sink",
  },
  {
    id: "collapsing-bottle", topic: "Air", title: "The bottle that crushes itself", wow: true,
    do: "Swirl hot tap water in a plastic bottle, pour it out, and cap it at once. Run cold water over it.",
    why: "As the warm, steamy air inside cools, it pushes less. The air outside pushes as hard as ever, so it crumples the bottle. Nothing is sucking it in.",
    prep: 2, wait: "session", care: "Hot tap water", need: "Thin plastic bottle with a cap",
    links: [{ name: "Institute of Physics", url: "https://spark.iop.org/collapsing-bottle", verdict: "unread" }],
  },
  {
    id: "breathing-bottle", topic: "Air", title: "The bottle that breathes",
    do: "Stretch a balloon over an empty bottle. Stand it in hot water, then in ice water.",
    why: "Warm air particles move faster and push outward harder, so the same air takes up more room. No air was added, which is the surprising part.",
    prep: 5, wait: "session", care: "Hot tap water", need: "Bottle, balloon, two bowls, ice",
    links: [{ name: "American Chemical Society", url: "https://www.acs.org/middleschoolchemistry/lessonplans/chapter1/lesson5.html", verdict: "unread", note: "Uses a soap film in place of the balloon." }],
  },
  {
    id: "floating-ball", topic: "Air", title: "The ball that floats on air", wow: true,
    do: "Point a hair dryer straight up on its cool setting and set a ping-pong ball in the stream. Tilt it slowly.",
    why: "The rushing air holds the ball up. When the ball drifts to one side, air curves around it and is thrown outward, and that pushes the ball back in.",
    prep: 2, wait: "session", need: "Hair dryer, ping-pong ball or round balloon",
    links: [{ name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/balancing-ball", verdict: "good" }],
  },

  // ---------- Water and floating ----------
  {
    id: "penny-drops", topic: "Water and floating", title: "How many drops fit on a penny?",
    do: "Guess, then count the drops of water you can pile on a penny. Try again with soapy water.",
    why: "Water particles pull on each other, so the drops hold together in a dome. Soap weakens that pull, and the dome spills much sooner.",
    prep: 2, wait: "session", need: "Penny, dropper or straw, dish soap",
  },
  {
    id: "soap-boats", topic: "Water and floating", title: "Soap-powered boats", wow: true,
    do: "Cut a tiny boat from a milk carton, float it in a tray, and touch dish soap to the notch at the back.",
    why: "The water's surface pulls on the boat from all sides. Soap weakens the pull behind it, so the pull in front wins and the boat shoots forward.",
    prep: 10, wait: "session", need: "Milk carton, scissors, baking tray, dish soap, cotton swab",
    links: [{ name: "Royal Institution", url: "https://www.rigb.org/learning/activities-and-resources/soap-powered-boats", verdict: "method", note: "Great video and boat template. The sheet compares the boat to a rocket; the tug-of-war above is the better reason." }],
  },
  {
    id: "clay-boat", topic: "Water and floating", title: "Sink the ball, float the boat",
    do: "Drop a ball of modeling clay in water. Shape the same clay into a boat and see how many pennies it can carry.",
    why: "Water pushes up as hard as the weight of the water that was shoved aside. The boat shape shoves aside far more water than the ball did.",
    prep: 3, wait: "session", need: "Oil-based modeling clay, bowl of water, pennies",
  },
  {
    id: "density-tower", topic: "Water and floating", title: "A tower of liquids",
    do: "Slowly pour corn syrup, dish soap, colored water and oil into a tall glass. Drop in a grape and a bottle cap.",
    why: "Each liquid packs a different amount of stuff into the same space. The most tightly packed sinks lowest, and each object stops where it matches.",
    prep: 10, wait: "session", need: "Tall glass, corn syrup, dish soap, oil, food coloring",
    links: [{ name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/klutz-proof-density-column", verdict: "method", note: "A clever version you can shake and it sorts itself again. It uses rubbing alcohol, and the explanation is written for chemistry students." }],
  },
  {
    id: "ketchup-diver", topic: "Water and floating", title: "The ketchup packet submarine", wow: true,
    do: "Seal a ketchup packet that barely floats inside a full bottle of water. Squeeze to make it dive and let go to make it rise.",
    why: "Squeezing shrinks the air bubble inside the packet. A smaller packet shoves aside less water, so it gets less of a push up, and it sinks.",
    prep: 5, wait: "session", need: "Clear plastic bottle, a few ketchup or soy sauce packets",
    links: [{ name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/condiment-diver", verdict: "good" }],
  },

  // ---------- Heat ----------
  {
    id: "hot-cold-bottles", topic: "Heat", title: "Hot on top, cold on top", wow: true,
    do: "Stack a bottle of hot red water and a bottle of cold blue water mouth to mouth. Then do it the other way up.",
    why: "Hot water spreads out, so it is lighter than the same amount of cold water. Cold on top sinks and mixes. Hot on top just stays there.",
    prep: 10, wait: "session", care: "Hot tap water, and do it over a tray", need: "Four identical bottles or jars, food coloring, index cards",
    links: [{ name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/inverted-bottles", verdict: "good" }],
  },
  {
    id: "cold-metal", topic: "Heat", title: "The cold metal trick",
    do: "Touch a metal pan and a wooden board and decide which is colder. Then put an ice cube on each.",
    why: "Both are at room temperature. Metal feels colder because it carries heat out of your hand quickly, and it carries heat into the ice quickly too, so that cube melts first.",
    prep: 2, wait: "session", need: "Metal pan, wooden board, ice cubes",
    links: [{ name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/cold-metal", verdict: "good", note: "Covers the touching part. The ice cubes are our addition." }],
  },
  {
    id: "snowman-coat", topic: "Heat", title: "Should a snowman wear a coat?",
    do: "Wrap one ice cube in a thick sock and leave another bare. Predict which melts first, then check after an hour.",
    why: "A coat makes no heat. It only slows heat down, so it keeps heat in for you and keeps heat out for the ice.",
    prep: 2, wait: "session", need: "Ice cubes, thick sock, two cups",
  },

  // ---------- Forces and motion ----------
  {
    id: "coin-card", topic: "Forces and motion", title: "Flick the card, drop the coin",
    do: "Lay a card over a cup with a coin on top. Flick the card away and the coin falls straight in.",
    why: "Things keep doing what they are already doing until something pushes them. The card gets the push and leaves so fast that it barely tugs the coin.",
    prep: 1, wait: "session", need: "Playing card, coin, cup",
  },
  {
    id: "shoe-ramp", topic: "Forces and motion", title: "Which surface grips best?",
    do: "Put a shoe on a board and raise one end until it slips. Cover the board with a towel, foil, then sandpaper, and compare heights.",
    why: "Friction is the grip between two touching surfaces. The better the grip, the steeper the ramp has to be before gravity wins.",
    prep: 5, wait: "session", need: "Board, shoe, towel, foil, sandpaper, ruler",
  },
  {
    id: "drop-race", topic: "Forces and motion", title: "Do heavy things fall faster?",
    do: "Drop a heavy ball and a light ball together. Then race a flat sheet of paper against a crumpled one.",
    why: "Gravity pulls harder on the heavy ball, but it is also harder to get moving, and the two effects cancel. The flat paper loses because it has to shove more air aside.",
    prep: 2, wait: "session", need: "Two same-size balls of different weights, paper",
  },
  {
    id: "parachutes", topic: "Forces and motion", title: "Egg parachutes",
    do: "Make parachutes from plastic bags, string and a yogurt cup. Change one thing at a time and time each fall.",
    why: "A falling parachute has to push air out of its way, and the air pushes back. A bigger canopy meets more air, so it falls more slowly.",
    prep: 15, wait: "session", care: "An adult does any drops from a height", need: "Plastic bags, string, yogurt cup, tape",
    links: [
      { name: "Royal Institution", url: "https://www.rigb.org/learning/activities-and-resources/homemade-parachutes", verdict: "good" },
      { name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/parachute-plummet", verdict: "good" },
    ],
  },
  {
    id: "balloon-cars", topic: "Forces and motion", title: "Balloon-powered cars", wow: true,
    do: "Build a car from cardboard, straws and bottle caps. Tape on a balloon, blow it up, and let go.",
    why: "The stretched balloon squeezes air out backward, and the air pushes the car forward just as hard. Pushes always come in pairs.",
    prep: 25, wait: "session", need: "Cardboard, straws, skewers, bottle caps, balloon, tape",
    links: [{ name: "Royal Institution", url: "https://www.rigb.org/learning/activities-and-resources/balloon-car-racers", verdict: "good" }],
  },
  {
    id: "balancing", topic: "Forces and motion", title: "Impossible balancing sculptures",
    do: "Stick skewers into a carrot, hang marshmallows on the ends, and balance the whole thing on a bottle.",
    why: "Every object has a balance point. When the hanging weights bring that point below where it is resting, any tilt swings it back upright.",
    prep: 10, wait: "session", need: "Carrot, skewers, marshmallows, bottle",
    links: [{ name: "Royal Institution", url: "https://www.rigb.org/learning/activities-and-resources/balancing-sculptures", verdict: "good" }],
  },
  {
    id: "lift-grownup", topic: "Forces and motion", title: "Lift a grown-up", wow: true,
    do: "Rest a strong plank across a brick, close to one end. A grown-up stands on the short end while a child presses down on the long end.",
    why: "A lever trades distance for strength. The child's end moves a long way and the grown-up's end moves a little, so the push is multiplied.",
    prep: 5, wait: "session", care: "Keep it low, near a wall, with fingers clear", need: "Strong plank, brick or thick block",
  },

  // ---------- Electricity and magnets ----------
  {
    id: "static", topic: "Electricity and magnets", title: "Static magic", wow: true,
    do: "Rub a balloon on a sweater. Use it to bend a stream of tap water, spin a pencil and make paper bits jump.",
    why: "Rubbing moves tiny charged bits called electrons from the cloth to the balloon. The extra charge tugs on the charges inside nearby things.",
    prep: 2, wait: "session", need: "Balloon, wool or fleece, paper bits. Best on a dry winter day.",
    links: [
      { name: "Royal Institution", url: "https://www.rigb.org/learning/activities-and-resources/static-magic", verdict: "good" },
      { name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/electrical-fleas", verdict: "good", note: "A jumping version that explains why the bits leap up and then fall off again." },
    ],
  },
  {
    id: "cereal-iron", topic: "Electricity and magnets", title: "The iron in your cereal", wow: true,
    do: "Test things around the house with a magnet. Then mash iron-fortified cereal with water in a bag and drag the magnet along it.",
    why: "Magnets pull on iron and only a few other metals, so foil and pennies ignore them. The dark specks that gather are real iron, the same kind your blood needs.",
    prep: 5, wait: "session", care: "Use one large magnet, because small strong ones are dangerous if swallowed", need: "Strong magnet, iron-fortified cereal, zip bag",
  },
  {
    id: "electromagnet", topic: "Electricity and magnets", title: "A magnet with an off switch",
    do: "Wind insulated wire around an iron nail at least 30 times. Touch the ends to an AA battery and pick up paper clips.",
    why: "Electricity moving through a wire makes a weak magnet around it. Each loop adds to the last, and the iron nail strengthens it. Stop the electricity and it stops.",
    prep: 10, wait: "session", care: "The wire heats up, so connect it for only a few seconds", need: "Insulated wire, iron nail, one AA battery, paper clips",
  },

  // ---------- Light ----------
  {
    id: "flip-arrow", topic: "Light", title: "The arrow that turns around", wow: true,
    do: "Draw an arrow on a card and slide it slowly behind a round glass of water.",
    why: "Light bends when it passes between air and water. The curved glass bends light from the two sides so that they cross over, which swaps left and right.",
    prep: 1, wait: "session", need: "Round clear glass, water, card, marker",
    links: [{ name: "Institute of Physics", url: "https://spark.iop.org/reversing-glass", verdict: "unread" }],
  },
  {
    id: "shadow-chase", topic: "Light", title: "Chase your shadow",
    do: "Stand on the same spot every hour or two on a sunny day and chalk around your shadow.",
    why: "Light travels in straight lines and you are in its way. As the Earth turns, the light arrives from a new direction, so your shadow swings and stretches.",
    prep: 2, wait: "session", need: "Chalk, pavement, a sunny day",
    links: [{ name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/outdoor-shadows", verdict: "good" }],
  },
  {
    id: "pinhole-box", topic: "Light", title: "An upside-down world in a box", wow: true,
    do: "Turn a cardboard box into a dark viewer with one pinhole, and watch the world outside appear upside down on paper.",
    why: "Light travels in straight lines. Light from the treetop passes down through the hole and light from the ground passes up through it, so the picture flips.",
    prep: 25, wait: "session", care: "An adult cuts the box, and nobody looks at the sun", need: "Large box, foil, pushpin, white paper, tape",
    links: [{ name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/personal-pinhole-theater", verdict: "good", note: "Listed for grade 6 and up because of the building. The idea works for younger children if you build it." }],
  },
  {
    id: "sunset-glass", topic: "Light", title: "A sunset in a glass",
    do: "Shine a white flashlight through a tall glass of water in a dark room. Stir in milk a few drops at a time.",
    why: "White light is a mix of colors. Tiny bits of milk bounce blue light sideways more than red, so the side looks bluish and the light that gets through looks orange.",
    prep: 3, wait: "session", need: "Tall clear glass, white flashlight, milk",
    links: [{ name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/blue-sky", verdict: "good", note: "Goes deeper than a child needs, but it answers \"why is the sky blue?\" properly." }],
  },

  // ---------- Sound ----------
  {
    id: "secret-bells", topic: "Sound", title: "The secret bell in a coat hanger", wow: true,
    do: "Hang a wire coat hanger from two strings, wrap the strings around your fingers, put your fingers in your ears, and tap it on a table.",
    why: "A thin hanger can hardly push the air, so its deep ringing never reaches you that way. The string carries the shaking straight to your ears.",
    prep: 3, wait: "session", need: "Metal coat hanger, string",
    links: [
      { name: "Royal Institution", url: "https://www.rigb.org/learning/activities-and-resources/musical-coat-hangers", verdict: "method", note: "Good video. The sheet says it sounds different because string is a solid, which goes in a circle. Use the reason above." },
      { name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/secret-bells", verdict: "method", note: "Clear on how sound travels through solids, but not on why the hanger is so quiet in air." },
    ],
  },
  {
    id: "straw-oboe", topic: "Sound", title: "The straw oboe", wow: true,
    do: "Flatten and trim one end of a plastic straw to make two lips, then blow. Snip the other end shorter as you play.",
    why: "The two lips flap open and shut very fast, sending puffs of air down the straw. In a shorter straw the puffs bounce back sooner, so the note goes up.",
    prep: 3, wait: "session", care: "Scissors near a face, so an adult does the snipping", need: "Plastic straws, scissors",
    links: [{ name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/straw-oboe", verdict: "good" }],
  },
  {
    id: "dancing-rice", topic: "Sound", title: "Make rice dance with your voice",
    do: "Stretch plastic wrap tightly over a bowl and sprinkle on dry rice. Hum loudly close by, or bang a pan.",
    why: "Sound is shaking that travels through the air. It shakes the plastic just as it shakes your eardrum, and the rice shows it.",
    prep: 3, wait: "session", need: "Bowl, plastic wrap, dry rice, metal pan and spoon",
  },

  // ---------- Chemical changes ----------
  {
    id: "cabbage", topic: "Chemical changes", title: "Color-changing cabbage juice", wow: true,
    do: "Soak chopped red cabbage in hot water. Add vinegar, baking soda, lemon and soap to separate glasses of the purple juice.",
    why: "Acids give tiny hydrogen particles to the cabbage dye and alkalis take them away. That changes the dye itself, so it soaks up different colors of light.",
    prep: 15, wait: "session", care: "Hot water, and never test bleach or cleaning products", need: "Red cabbage, vinegar, baking soda, lemon, clear glasses",
    links: [{ name: "Royal Institution", url: "https://www.rigb.org/learning/activities-and-resources/colour-changing-cabbage-juice", verdict: "method", note: "Great method. The sheet stops at \"a chemical reaction takes place\", so use the reason above." }],
  },
  {
    id: "fizz-balloon", topic: "Chemical changes", title: "The balloon that blows itself up", wow: true,
    do: "Put vinegar in a bottle and baking soda in a balloon. Stretch the balloon over the neck and tip the powder in.",
    why: "The two react and make something new, carbon dioxide gas. Gas needs far more room than the powder it came from, so the balloon fills.",
    prep: 5, wait: "session", need: "Bottle, balloon, vinegar, baking soda, funnel",
  },
  {
    id: "candle-jump", topic: "Chemical changes", title: "The flame that jumps", wow: true,
    do: "Blow out a candle and hold a lit match in the trail of smoke. The flame leaps back to the wick.",
    why: "It is not the wick that burns, or even liquid wax. Wax has to turn into a gas first, and the trail of smoke carries enough of that gas to catch fire.",
    prep: 2, wait: "session", care: "Open flame, so an adult does the lighting", need: "Candle, long match or lighter, jars of different sizes",
    links: [{ name: "Royal Institution", url: "https://www.rigb.org/learning/activities-and-resources/candle-chemistry", verdict: "good", note: "One small fix: under a jar, the flame dies when oxygen runs low, well before it is all used up." }],
  },
  {
    id: "fizzy-rockets", topic: "Chemical changes", title: "Fizzy bottle rockets", wow: true,
    do: "Drop a fizzy vitamin tablet and warm water into a small sports-cap bottle, turn it over in a cup, and stand well back.",
    why: "The tablet makes gas with nowhere to go, so the push builds until the cap pops. Water shoots down and the bottle shoots up.",
    prep: 5, wait: "session", care: "Outdoors, stand back, and never lean over it", need: "Small sports-cap bottle, fizzy vitamin tablets, cup",
    links: [{ name: "Royal Institution", url: "https://www.rigb.org/learning/activities-and-resources/fizzy-bottle-rockets", verdict: "good" }],
  },

  // ---------- Living things and Earth ----------
  {
    id: "naked-egg", topic: "Living things and Earth", title: "The egg with no shell", wow: true,
    do: "Leave a raw egg in vinegar for a day or two until the shell is gone. Then soak it in corn syrup, and after that in water.",
    why: "Vinegar turns the shell into gas and dissolved bits. The skin left behind lets water through but not bigger particles, so the egg shrinks in syrup and swells in water.",
    prep: 5, wait: "days", care: "Raw egg, so wash hands", need: "Eggs, vinegar, corn syrup, jars",
    links: [
      { name: "Royal Institution", url: "https://www.rigb.org/learning/activities-and-resources/eggsperiments", verdict: "good", note: "For the disappearing shell." },
      { name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/naked-egg", verdict: "good", note: "For the shrinking and swelling. Written for older students." },
    ],
  },
  {
    id: "thirsty-flowers", topic: "Living things and Earth", title: "Flowers that drink color",
    do: "Stand white carnations or celery in strongly colored water overnight. Cut a stem to see the colored tubes.",
    why: "Water escapes from the petals and leaves into the air. Water particles cling to each other, so as some leave, more are pulled up behind them.",
    prep: 5, wait: "overnight", need: "White carnations or leafy celery, food coloring, glasses",
    links: [{ name: "Science Buddies", url: "https://www.sciencebuddies.org/stem-activities/dyed-flowers-capillary-action", verdict: "unread" }],
  },
  {
    id: "quake-sand", topic: "Living things and Earth", title: "When solid ground turns to soup", wow: true,
    do: "Stand a brick in a tub of damp sand and bury a ping-pong ball. Tap the side of the tub with a mallet and watch both.",
    why: "Sand holds things up because its grains touch. Shaking squeezes the water between the grains, the water pushes them apart, and the sand flows like a liquid.",
    prep: 10, wait: "session", need: "Tub, several pounds of fine sand, brick, ping-pong ball, rubber mallet",
    links: [{ name: "Exploratorium", url: "https://www.exploratorium.edu/snacks/shaky-sediments", verdict: "good" }],
  },
];
