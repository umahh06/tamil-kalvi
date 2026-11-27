// Neithal (நெய்தல்) - Coastal life, sea animals, boats, pearl diving, ocean biodiversity

export const neithalInfo = {
  id: "neithal",
  title: "Neithal",
  titleTa: "நெய்தல்",
  landscape: "Sea & Shore",
  landscapeTa: "கடலும் கடல் சார்ந்த இடமும்",
  description: "Dive into the coastal wonders of Tamil Nadu: Coromandel coastline, catamarans, marine biodiversity, and ancient port heritage.",
  themeColor: "#0369A1",
  accentColor: "#0EA5E9",
  lightBg: "#E0F2FE",
  surfaceBg: "#F0F9FF",
  badgeIcon: "🌊"
};

export const neithalGames = [
  {
    id: "neithal_sea_animals",
    sectionId: "neithal",
    title: "Identify Sea Animals",
    titleTa: "கடல் வாழ் உயிரினங்கள்",
    description: "Identify magnificent marine creatures inhabiting the Bay of Bengal and Indian Ocean.",
    type: "multiple_choice",
    icon: "🐬",
    levels: [
      {
        level: 1,
        title: "Gentle Ocean Giants (கடல் நண்பர்கள்)",
        questions: [
          {
            id: "ns_1",
            question: "Which friendly and intelligent sea mammal leaps joyfully over waves?",
            questionTa: "அலைகளின் மீது துள்ளி விளையாடும் அறிவார்ந்த கடல் பாலூட்டி எது?",
            image: "🐬",
            audioText: "டால்பின்",
            hint: "Communicates using clicks and whistles.",
            hintTa: "மனிதர்களுடன் நட்பு பாராட்டும் கடல் நண்பன்.",
            correctAnswer: "டால்பின் (Dolphin)",
            options: ["டால்பின் (Dolphin)", "சுறா (Shark)", "திமிங்கலம் (Blue Whale)", "ஆக்டோபஸ் (Octopus)"]
          },
          {
            id: "ns_2",
            question: "Which enormous creature is the largest animal on planet Earth?",
            questionTa: "பூமியின் மிகப்பெரிய கடல் வாழ் உயிரினம் எது?",
            image: "🐋",
            audioText: "திமிங்கலம்",
            hint: "Breathes through a blowhole at the top of its head.",
            hintTa: "தலையிலுள்ள துளை வழியாக மூச்சு விடும் பெருங்கடல் விலங்கு.",
            correctAnswer: "திமிங்கலம் (Whale)",
            options: ["திமிங்கலம் (Whale)", "கடல் சிங்கம் (Sea Lion)", "கடல் பசு (Dugong)", "சுறா (Shark)"]
          },
          {
            id: "ns_3",
            question: "Which fascinating animal has eight flexible arms?",
            questionTa: "எட்டு நீண்ட கரங்களைக் கொண்ட ஆச்சரியமான கடல் விலங்கு எது?",
            image: "🐙",
            audioText: "எண்காலி",
            hint: "In Tamil it is called 'எண்காலி' (Eight-legged creature).",
            hintTa: "எட்டு கரங்கள் கொண்ட 'ஆக்டோபஸ்'.",
            correctAnswer: "எண்காலி / ஆக்டோபஸ் (Octopus)",
            options: ["எண்காலி / ஆக்டோபஸ் (Octopus)", "நண்டு (Crab)", "நட்சத்திர மீன் (Starfish)", "ஜெல்லி மீன் (Jellyfish)"]
          }
        ]
      },
      {
        level: 2,
        title: "Turtles & Crabs (கடற்கரைத் தோழர்கள்)",
        questions: [
          {
            id: "ns_4",
            question: "Which ancient marine reptile comes ashore in Tamil Nadu to lay eggs in winter?",
            questionTa: "ஒலிவ் ரிட்லி எனப்படும் தமிழகக் கடற்கரையில் முட்டையிடும் கடல் ஆமை எது?",
            image: "🐢",
            audioText: "கடல் ஆமை",
            hint: "Olive Ridley turtles visit Chennai shores.",
            hintTa: "நீண்ட தூரம் நீந்தி வந்து முட்டையிடும் பெருமைமிக்க ஆமை.",
            correctAnswer: "கடல் ஆமை (Sea Turtle)",
            options: ["கடல் ஆமை (Sea Turtle)", "நில ஆமை (Tortoise)", "முதலை (Crocodile)", "நீர் நாய் (Otter)"]
          },
          {
            id: "ns_5",
            question: "Which shoreline creature walks sideways and has two pincers?",
            questionTa: "பக்கவாட்டில் நடந்து செல்லும் இரண்டு கொடுக்கினை உடைய உயிரினம் எது?",
            image: "🦀",
            audioText: "நண்டு",
            hint: "Barrows holes in the wet beach sand.",
            hintTa: "மணலில் வளை தோண்டி வாழும் சுவையான கடல் உணவு.",
            correctAnswer: "நண்டு (Crab)",
            options: ["நண்டு (Crab)", "இறால் (Prawn / Shrimp)", "சிப்பி (Oyster)", "நத்தை (Snail)"]
          }
        ]
      },
      {
        level: 3,
        title: "Glowing Wonders (ஒளிரும் கடலுலகம்)",
        questions: [
          {
            id: "ns_6",
            question: "Which umbrella-like transparent creature floats like a bell in the deep sea?",
            questionTa: "குடை போன்ற வடிவத்துடன் ஒளிரும் கடல் உயிரினம் எது?",
            image: "🪼",
            audioText: "ஜெல்லி மீன்",
            hint: "Has soft stinging tentacles.",
            hintTa: "மென்மையான கண்ணாடி போன்ற ஒளிபுகும் உயிரினம்.",
            correctAnswer: "ஜெல்லி மீன் (Jellyfish)",
            options: ["ஜெல்லி மீன் (Jellyfish)", "கடல் குதிரை (Seahorse)", "பவழப்பாறை (Coral Reef)", "மின்மீன் (Electric Eel)"]
          }
        ]
      },
      {
        level: 4,
        title: "Gulf of Mannar Species (மன்னார் வளைகுடா)",
        questions: [
          {
            id: "ns_7",
            question: "Which rare vegetarian marine animal is protected in the Gulf of Mannar?",
            questionTa: "மன்னார் வளைகுடாவில் வாழும் அரிய தாவர உண்ணி 'கடல் பசு' எது?",
            image: "🦭",
            audioText: "கடல் பசு",
            hint: "Also known as Dugong, grazes on underwater sea-grass.",
            hintTa: "கடல் புற்களை மேய்ந்து வாழும் சாதுவான விலங்கு.",
            correctAnswer: "கடல் பசு (Sea Cow / Dugong)",
            options: ["கடல் பசு (Sea Cow / Dugong)", "சுறா (Shark)", "கடல் பாம்பு (Sea Snake)", "வால்ரஸ் (Walrus)"]
          }
        ]
      },
      {
        level: 5,
        title: "Master of Neithal (நெய்தல் நாயகன்)",
        questions: [
          {
            id: "ns_8",
            question: "Which small unique fish swims upright and male carries babies in a pouch?",
            questionTa: "செங்குத்தாக நீந்தும் குதிரை முகத்தைக் கொண்ட கடல் மீன் எது?",
            image: "🫧",
            audioText: "கடல் குதிரை",
            hint: "Has a head shaped just like a horse.",
            hintTa: "குதிரை வடிவிலான முகம் கொண்ட அழகிய மீன்.",
            correctAnswer: "கடல் குதிரை (Seahorse)",
            options: ["கடல் குதிரை (Seahorse)", "மயில் மீன் (Peacock Fish)", "கிளி மீன் (Parrot Fish)", "வாளை மீன் (Ribbon Fish)"]
          }
        ]
      }
    ]
  },
  {
    id: "neithal_fish_matching",
    sectionId: "neithal",
    title: "Match Fish with Names",
    titleTa: "மீன்களைப் பெயருடன் பொருத்துக",
    description: "Pair authentic Tamil fish and seafood names with their descriptions and icons.",
    type: "matching_pairs",
    icon: "🐟",
    levels: [
      {
        level: 1,
        title: "Common Coastal Seafood (கடற்கரை மீன்கள்)",
        pairs: [
          { id: "f1", tamil: "இறால்", english: "Prawn / Shrimp", icon: "🦐", hint: "Curved shellfish with long antennae." },
          { id: "f2", tamil: "சுறா", english: "Shark", icon: "🦈", hint: "Fast apex predator with sharp dorsal fin." },
          { id: "f3", tamil: "நண்டு", english: "Crab", icon: "🦀", hint: "Armored crustacean with pincers." },
          { id: "f4", tamil: "சிப்பி", english: "Oyster / Clam", icon: "🦪", hint: "Produces shining white pearls." }
        ]
      },
      {
        level: 2,
        title: "Tamil Traditional Fish (பாரம்பரிய மீன்கள்)",
        pairs: [
          { id: "f5", tamil: "வஞ்சிரம்", english: "Kingfish / Seer Fish", icon: "🐟", hint: "Popular king of Tamil fish fries." },
          { id: "f6", tamil: "மத்தி", english: "Sardine", icon: "🐠", hint: "Small silver fish rich in Omega-3." },
          { id: "f7", tamil: "சங்கரா", english: "Red Snapper", icon: "🐡", hint: "Bright pinkish-red fish." },
          { id: "f8", tamil: "விலாங்கு", english: "Eel", icon: "🐍", hint: "Snake-like flexible swimming fish." }
        ]
      },
      {
        level: 3,
        title: "Reef & Shell Species (பவழ பாறை உயிர்கள்)",
        pairs: [
          { id: "f9", tamil: "நட்சத்திர மீன்", english: "Starfish", icon: "⭐", hint: "Five-pointed star on the sea floor." },
          { id: "f10", tamil: "சங்கு", english: "Conch Shell", icon: "🐚", hint: "Spiraled shell blown during celebrations." },
          { id: "f11", tamil: "கணவாய்", english: "Squid", icon: "🦑", hint: "Shoots ink when escaping." },
          { id: "f12", tamil: "பவழம்", english: "Coral", icon: "🪸", hint: "Living colorful underwater garden." }
        ]
      },
      {
        level: 4,
        title: "Deep Sea Swimmers (ஆழ்கடல் நீச்சல்காரர்கள்)",
        pairs: [
          { id: "f13", tamil: "சூரை மீன்", english: "Tuna", icon: "🐟", hint: "Fast oceanic migratory fish." },
          { id: "f14", tamil: "வாளை மீன்", english: "Ribbon Fish", icon: "🗡️", hint: "Looks like a shiny silver sword." },
          { id: "f15", tamil: "திருக்கை", english: "Stingray", icon: "🪁", hint: "Kite-shaped flat fish gliding smoothly." },
          { id: "f16", tamil: "மயில் மீன்", english: "Sailfish", icon: "🎏", hint: "Fastest fish with an enormous sail-fin." }
        ]
      },
      {
        level: 5,
        title: "Ocean Master Matcher (கடல் மேதை)",
        pairs: [
          { id: "f17", tamil: "முத்துச்சிப்பி", english: "Pearl Oyster", icon: "🦪", hint: "Treasured from Tuticorin pearl port." },
          { id: "f18", tamil: "கடல் பாசி", english: "Seaweed", icon: "🌿", hint: "Nutritious underwater marine algae." },
          { id: "f19", tamil: "பறக்கும் மீன்", english: "Flying Fish", icon: "🪽", hint: "Glides through air over wave crests." },
          { id: "f20", tamil: "கடல் அட்டை", english: "Sea Cucumber", icon: "🥒", hint: "Cleans ocean floor sand beds." }
        ]
      }
    ]
  },
  {
    id: "neithal_boats",
    sectionId: "neithal",
    title: "Boats & Marine Objects",
    titleTa: "படகுகளும் கடல்சார் கருவிகளும்",
    description: "Learn about traditional Tamil seafaring vessels: kattumaram, vallam, nets, and lighthouses.",
    type: "picture_quiz",
    icon: "⛵",
    levels: [
      {
        level: 1,
        title: "Tamil Catamaran (கட்டுமரம்)",
        questions: [
          {
            id: "nb_1",
            image: "🛶",
            question: "Which world-famous Tamil boat is made by lashing timber logs together ('Kattu' + 'Maram')?",
            questionTa: "மரங்களை ஒன்றாகக் கட்டி செய்யப்படும் உலகப் புகழ் பெற்ற தமிழ் படகு எது?",
            audioText: "கட்டுமரம்",
            hint: "The English word 'Catamaran' comes directly from Tamil!",
            hintTa: "ஆங்கிலத்தில் Catamaran என அழைக்கப்படும் நமது பாரம்பரிய படகு.",
            correctAnswer: "கட்டுமரம் (Catamaran)",
            options: ["கட்டுமரம் (Catamaran)", "கப்பல் (Ship)", "நீர்மூழ்கி (Submarine)", "பரிசல் (Coracle)"]
          },
          {
            id: "nb_2",
            image: "🕸️",
            question: "What woven cord tool is cast into the waves to catch fish?",
            questionTa: "மீன்களைப் பிடிக்கக் கடலில் வீசப்படும் கருவி எது?",
            audioText: "மீன்பிடி வலை",
            hint: "Cast skillfully with hands.",
            hintTa: "நூலால் பின்னப்பட்ட மீன் பிடிக்கும் வலை.",
            correctAnswer: "மீன்பிடி வலை (Fishing Net)",
            options: ["மீன்பிடி வலை (Fishing Net)", "தூண்டில் (Fishing Hook)", "கயிறு (Rope)", "துடுப்பு (Oar)"]
          }
        ]
      },
      {
        level: 2,
        title: "Coastal Navigation (கடல் வழிகாட்டி)",
        questions: [
          {
            id: "nb_3",
            image: "🗼",
            question: "Which tall coastal tower flashes bright lights to guide sailors in the night?",
            questionTa: "இரவில் மாலுமிகளுக்கு வழிகாட்ட ஒளி வீசும் கடற்கரைக் கோபுரம் எது?",
            audioText: "கலங்கரை விளக்கம்",
            hint: "Famous landmark along Chennai Marina beach.",
            hintTa: "கடலில் கப்பல்களுக்கு திசை காட்டும் 'கலங்கரை விளக்கம்'.",
            correctAnswer: "கலங்கரை விளக்கம் (Lighthouse)",
            options: ["கலங்கரை விளக்கம் (Lighthouse)", "மணிக்கூண்டு (Clock Tower)", "கோட்டை (Fort)", "துறைமுகம் (Harbour)"]
          }
        ]
      },
      {
        level: 3,
        title: "Traditional Harbor (துறைமுகம்)",
        questions: [
          {
            id: "nb_4",
            image: "⚓",
            question: "What heavy iron hook is dropped to park a ship safely in the water?",
            questionTa: "கப்பல் நகராமல் கடலில் நிறுத்த உதவும் கனமான இரும்புக் கருவி எது?",
            audioText: "நங்கூரம்",
            hint: "Anchors the ship securely.",
            hintTa: "கப்பலை நிலைநிறுத்தும் 'நங்கூரம்'.",
            correctAnswer: "நங்கூரம் (Anchor)",
            options: ["நங்கூரம் (Anchor)", "துடுப்பு (Oar)", "பாய்மரம் (Mast)", "சக்கரம் (Wheel)"]
          }
        ]
      },
      {
        level: 4,
        title: "Wind Powered Vessels (பாய்மரக் கப்பல்)",
        questions: [
          {
            id: "nb_5",
            image: "⛵",
            question: "What is the cloth sail that catches ocean breeze called in Tamil?",
            questionTa: "கடல் காற்றைப் பிடித்து படகை நகர்த்தும் துணி எது?",
            audioText: "பாய்மரம்",
            hint: "Used by ancient Chola voyagers to Southeast Asia.",
            hintTa: "காற்றின் விசையால் படகை செலுத்தும் பாய்.",
            correctAnswer: "பாய்மரம் (Sail / Mast)",
            options: ["பாய்மரம் (Sail / Mast)", "துடுப்பு (Paddle)", "கயிறு (Cord)", "கொடி (Pennant)"]
          }
        ]
      },
      {
        level: 5,
        title: "Pearl City Legacy (முத்து நகரம்)",
        questions: [
          {
            id: "nb_6",
            image: "🦪",
            question: "Which historic Tamil coastal city is affectionately called 'முத்து நகரம்' (Pearl City)?",
            questionTa: "முத்துக் குளித்தலுக்குப் புகழ் பெற்ற 'முத்து நகரம்' என அழைக்கப்படும் தமிழக ஊர் எது?",
            audioText: "தூத்துக்குடி",
            hint: "Known for ancient pearl fisheries and modern port.",
            hintTa: "தென் தமிழகத்தின் புகழ்பெற்ற துறைமுக நகரம்.",
            correctAnswer: "தூத்துக்குடி (Tuticorin)",
            options: ["தூத்துக்குடி (Tuticorin)", "சென்னை (Chennai)", "கன்னியாகுமரி (Kanyakumari)", "பூம்புகார் (Poompuhar)"]
          }
        ]
      }
    ]
  },
  {
    id: "neithal_ocean_puzzle",
    sectionId: "neithal",
    title: "Ocean Puzzles",
    titleTa: "கடல் புதிர்கள்",
    description: "Arrange the chronological steps of sea journeys, pearl diving, and salt pan harvesting.",
    type: "sequence_puzzle",
    icon: "🧩",
    levels: [
      {
        level: 1,
        title: "Setting Sail (கடல் புறப்படுதல்)",
        prompt: "Arrange the fisherman's dawn voyage steps:",
        promptTa: "மீனவர் அதிகாலை கடலுக்குச் செல்லும் படிநிலைகளை வரிசைப்படுத்துக:",
        steps: [
          { id: "o1", text: "1. வலைகளைச் சரிபார்த்தல் (Mending and preparing nets)", order: 1, icon: "🕸️" },
          { id: "o2", text: "2. கட்டுமரத்தை கடலில் தள்ளுதல் (Pushing catamaran past surf)", order: 2, icon: "🛶" },
          { id: "o3", text: "3. பாய் விரித்து பயணித்தல் (Hoisting sail with breeze)", order: 3, icon: "⛵" },
          { id: "o4", text: "4. மீன் பிடித்து கரை திரும்புதல் (Returning with catch)", order: 4, icon: "🐟" }
        ]
      },
      {
        level: 2,
        title: "Traditional Salt Harvesting (உப்பு விளைவித்தல்)",
        prompt: "Arrange how sea water turns into white salt crystals in salt pans (உப்பளம்):",
        promptTa: "கடல் நீரிலிருந்து தூய உப்பு தயாரிக்கும் முறையை வரிசைப்படுத்துக:",
        steps: [
          { id: "u1", text: "1. கடல் நீரை உப்பளத்தில் தேக்குதல் (Channeling seawater into pans)", order: 1, icon: "🌊" },
          { id: "u2", text: "2. சூரிய ஒளியில் ஆவியாதல் (Evaporating under hot sun)", order: 2, icon: "☀️" },
          { id: "u3", text: "3. உப்புப் படிகங்கள் சேகரித்தல் (Raking crystalline white salt)", order: 3, icon: "🧂" },
          { id: "u4", text: "4. சுத்தம் செய்து சமையலுக்குப் பயன்படுத்துதல் (Refining for delicious food)", order: 4, icon: "🍲" }
        ]
      },
      {
        level: 3,
        title: "Pearl Diving Adventure (முத்துக் குளித்தல்)",
        prompt: "Arrange the ancient Tamil pearl diving sequence:",
        promptTa: "பழங்கால முத்துக் குளித்தல் படிநிலைகளை வரிசைப்படுத்துக:",
        steps: [
          { id: "m1", text: "1. படகில் ஆழ்கடல் அடைதல் (Sailing to deep sea shelf)", order: 1, icon: "⛵" },
          { id: "m2", text: "2. எடைக் கல்லுடன் மூழ்கிச் செல்லுதல் (Diving with stone weight)", order: 2, icon: "🪨" },
          { id: "m3", text: "3. முத்துச்சிப்பி சேகரித்தல் (Gathering pearl oysters in basket)", order: 3, icon: "🦪" },
          { id: "m4", text: "4. பிரகாசமான முத்து எடுத்தல் (Extracting luminous pearl)", order: 4, icon: "✨" }
        ]
      },
      {
        level: 4,
        title: "Tides of the Moon (அலைகளும் நிலவும்)",
        prompt: "Arrange the cycle of ocean tides with lunar rhythm:",
        promptTa: "நிலவின் ஈர்ப்பால் கடல் அலைகள் மாறும் சுழற்சியை வரிசைப்படுத்துக:",
        steps: [
          { id: "t1", text: "1. அமைதியான கடல் (Calm sea before dawn)", order: 1, icon: "🌅" },
          { id: "t2", text: "2. நிலவின் ஈர்ப்பு விசை (Moon's gravitational pull)", order: 2, icon: "🌕" },
          { id: "t3", text: "3. பொங்கி வரும் ஏற்றம் (High tide waves rushing in)", order: 3, icon: "🌊" },
          { id: "t4", text: "4. அமைதியாகும் வற்றம் (Low tide receding gently)", order: 4, icon: "🏖️" }
        ]
      },
      {
        level: 5,
        title: "Sangam Port Commerce (பூம்புகார் வணிகம்)",
        prompt: "Arrange ancient port trading steps at Kaveripumpattinam:",
        promptTa: "பண்டைய பூம்புகார் துறைமுக வணிகத்தை வரிசைப்படுத்துக:",
        steps: [
          { id: "c1", text: "1. வெளிநாட்டுக் கப்பல்கள் வருகை (Foreign merchant ships arrive)", order: 1, icon: "🚢" },
          { id: "c2", text: "2. கலங்கரை விளக்கம் வழிகாட்டுதல் (Lighthouse guides to harbor)", order: 2, icon: "🗼" },
          { id: "c3", text: "3. பண்டகசாலையில் பொருட்கள் இறக்குதல் (Unloading pepper & silk)", order: 3, icon: "📦" },
          { id: "c4", text: "4. சோழப் புலி முத்திரை பதித்தல் (Stamping royal Chola tiger seal)", order: 4, icon: "🐅" }
        ]
      }
    ]
  },
  {
    id: "neithal_find_picture",
    sectionId: "neithal",
    title: "Find the Correct Picture",
    titleTa: "சரியான படத்தைக் கண்டறிக",
    description: "Read the clue in Tamil and tap the matching sea treasure picture.",
    type: "picture_quiz",
    icon: "🎯",
    levels: [
      {
        level: 1,
        title: "Shoreline Fun (கடற்கரை விளையாட்டு)",
        questions: [
          {
            id: "fcp_1",
            image: "🏖️",
            question: "Where do children love making sandcastles by the waves?",
            questionTa: "அலைகளின் அருகில் குழந்தைகள் மணல் கோட்டை கட்டி விளையாடும் இடம் எது?",
            audioText: "கடற்கரை",
            hint: "Stretches along the coastline.",
            hintTa: "அழகிய பொன்னிற மணல் பரப்பு.",
            correctAnswer: "கடற்கரை (Beach / Shore)",
            options: ["கடற்கரை (Beach / Shore)", "மலை (Mountain)", "காடு (Forest)", "பாலைவனம் (Desert)"]
          }
        ]
      },
      {
        level: 2,
        title: "Sound of the Waves (அலையின் ஓசை)",
        questions: [
          {
            id: "fcp_2",
            image: "🐚",
            question: "Hold this to your ear to hear the gentle roar of the sea:",
            questionTa: "காதுக்கு அருகில் வைத்தால் கடல் அலையின் ஓசை கேட்கும் பொருள் எது?",
            audioText: "சங்கு",
            hint: "Spiraled ocean shell found on the sand.",
            hintTa: "கடற்கரையில் கிடைக்கும் அழகிய வெண்சங்கு.",
            correctAnswer: "சங்கு (Conch Shell)",
            options: ["சங்கு (Conch Shell)", "கல் (Pebble)", "மரம் (Wood)", "கிளிஞ்சல் (Cockle)"]
          }
        ]
      },
      {
        level: 3,
        title: "Coral Reef Sanctuary (பவழத்தோட்டம்)",
        questions: [
          {
            id: "fcp_3",
            image: "🪸",
            question: "What underwater rock structures are colorful homes for thousands of fish?",
            questionTa: "ஆயிரக்கணக்கான மீன்களுக்கு அடைக்கலம் தரும் கடலடி வண்ணக் கூட்டமைப்பு எது?",
            audioText: "பவழப்பாறை",
            hint: "Underwater rainforest of the oceans.",
            hintTa: "மன்னார் வளைகுடாவில் உள்ள 'பவழப்பாறை'.",
            correctAnswer: "பவழப்பாறை (Coral Reef)",
            options: ["பவழப்பாறை (Coral Reef)", "மணல்மேடு (Sandbank)", "பனிப்பாறை (Iceberg)", "கடல்புல் (Seagrass)"]
          }
        ]
      },
      {
        level: 4,
        title: "Sea Bird of Neithal (கடல் காக்கை)",
        questions: [
          {
            id: "fcp_4",
            image: "🕊️",
            question: "Which white sea-bird soars gracefully over coastal waves chasing fish?",
            questionTa: "கடல் அலைகளின் மேல் பறந்து மீன்களைப் பிடிக்கும் பறவை எது?",
            audioText: "கடல் புறா",
            hint: "Seagull flying near boats.",
            hintTa: "கடல் பகுதிகளில் சுற்றும் 'கடல் புறா / சீகல்'.",
            correctAnswer: "கடல் புறா / சீகல் (Seagull)",
            options: ["கடல் புறா / சீகல் (Seagull)", "மயில் (Peacock)", "கிளி (Parrot)", "ஆந்தை (Owl)"]
          }
        ]
      },
      {
        level: 5,
        title: "Ocean Jewel (கடல் முத்து)",
        questions: [
          {
            id: "fcp_5",
            image: "🦪",
            question: "What natural glowing white jewel grows inside an oyster shell?",
            questionTa: "சிப்பியின் உள்ளே இயற்கையாக வளரும் ஒளிவீசும் வெண்மை ரத்தினம் எது?",
            audioText: "முத்து",
            hint: "Formed layer by layer with nacre.",
            hintTa: "பாண்டிய மன்னர்களின் பெருமைமிக்க கடல் செல்வம்.",
            correctAnswer: "முத்து (Pearl)",
            options: ["முத்து (Pearl)", "வைரம் (Diamond)", "மாணிக்கம் (Ruby)", "மரகதம் (Emerald)"]
          }
        ]
      }
    ]
  },
  {
    id: "neithal_memory",
    sectionId: "neithal",
    title: "Memory Matching",
    titleTa: "கடல் நினைவாற்றல் விளையாட்டு",
    description: "Flip nautical cards to match pairs of marine animals and boats.",
    type: "memory_cards",
    icon: "🧠",
    levels: [
      {
        level: 1,
        title: "4 Pairs: Ocean Starters (4 ஜோடிகள்)",
        cards: [
          { id: "nm1", label: "டால்பின்", labelEn: "Dolphin", icon: "🐬" },
          { id: "nm2", label: "திமிங்கலம்", labelEn: "Whale", icon: "🐋" },
          { id: "nm3", label: "நண்டு", labelEn: "Crab", icon: "🦀" },
          { id: "nm4", label: "கட்டுமரம்", labelEn: "Catamaran", icon: "🛶" }
        ]
      },
      {
        level: 2,
        title: "6 Pairs: Tidal Wonders (6 ஜோடிகள்)",
        cards: [
          { id: "nm5", label: "எண்காலி", labelEn: "Octopus", icon: "🐙" },
          { id: "nm6", label: "கடல் ஆமை", labelEn: "Sea Turtle", icon: "🐢" },
          { id: "nm7", label: "சுறா", labelEn: "Shark", icon: "🦈" },
          { id: "nm8", label: "இறால்", labelEn: "Prawn", icon: "🦐" },
          { id: "nm9", label: "சங்கு", labelEn: "Conch", icon: "🐚" },
          { id: "nm10", label: "கலங்கரை", labelEn: "Lighthouse", icon: "🗼" }
        ]
      },
      {
        level: 3,
        title: "6 Pairs: Deep Coral Life (பவழ பாறை ஜோடிகள்)",
        cards: [
          { id: "nm11", label: "ஜெல்லி மீன்", labelEn: "Jellyfish", icon: "🪼" },
          { id: "nm12", label: "கடல் குதிரை", labelEn: "Seahorse", icon: "🫧" },
          { id: "nm13", label: "நட்சத்திர மீன்", labelEn: "Starfish", icon: "⭐" },
          { id: "nm14", label: "பவழம்", labelEn: "Coral", icon: "🪸" },
          { id: "nm15", label: "நங்கூரம்", labelEn: "Anchor", icon: "⚓" },
          { id: "nm16", label: "பாய்மரம்", labelEn: "Sailboat", icon: "⛵" }
        ]
      },
      {
        level: 4,
        title: "8 Pairs: Oceanic Biodiversity (8 ஜோடிகள்)",
        cards: [
          { id: "nm17", label: "சிப்பி", labelEn: "Oyster", icon: "🦪" },
          { id: "nm18", label: "கணவாய்", labelEn: "Squid", icon: "🦑" },
          { id: "nm19", label: "மீன்பிடி வலை", labelEn: "Fishing Net", icon: "🕸️" },
          { id: "nm20", label: "கடல் பசு", labelEn: "Dugong", icon: "🦭" },
          { id: "nm21", label: "வஞ்சிரம்", labelEn: "Kingfish", icon: "🐟" },
          { id: "nm22", label: "திருக்கை", labelEn: "Stingray", icon: "🪁" },
          { id: "nm23", label: "உப்பு", labelEn: "Salt", icon: "🧂" },
          { id: "nm24", label: "கடற்கரை", labelEn: "Beach", icon: "🏖️" }
        ]
      },
      {
        level: 5,
        title: "8 Pairs: Neithal Master Challenge (நெய்தல் மேதை)",
        cards: [
          { id: "nm25", label: "முத்து", labelEn: "Pearl", icon: "✨" },
          { id: "nm26", label: "சூரை மீன்", labelEn: "Tuna", icon: "🐟" },
          { id: "nm27", label: "கடல் புறா", labelEn: "Seagull", icon: "🕊️" },
          { id: "nm28", label: "மத்தி மீன்", labelEn: "Sardine", icon: "🐠" },
          { id: "nm29", label: "கடல் பாசி", labelEn: "Seaweed", icon: "🌿" },
          { id: "nm30", label: "தூத்துக்குடி", labelEn: "Pearl City", icon: "🏛️" },
          { id: "nm31", label: "பூம்புகார்", labelEn: "Ancient Port", icon: "🚢" },
          { id: "nm32", label: "அலை", labelEn: "Ocean Wave", icon: "🌊" }
        ]
      }
    ]
  }
];
