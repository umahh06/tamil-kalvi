// Paalai (பாலை) - Desert landscapes, sand dunes, resilient flora and fauna, endurance

export const paalaiInfo = {
  id: "paalai",
  title: "Paalai",
  titleTa: "பாலை",
  landscape: "Desert & Dunes",
  landscapeTa: "மணலும் மணல் சார்ந்த இடமும்",
  description: "Explore the sun-drenched golden dunes, resilient desert wildlife, hardy cacti, and endurance stories of the Paalai landscape.",
  themeColor: "#B45309",
  accentColor: "#F59E0B",
  lightBg: "#FEF3C7",
  surfaceBg: "#FFFBEB",
  badgeIcon: "🏜️"
};

export const paalaiGames = [
  {
    id: "paalai_desert_animals",
    sectionId: "paalai",
    title: "Identify Desert Animals",
    titleTa: "பாலைவன விலங்குகள்",
    description: "Meet creatures uniquely adapted to survive extreme heat and dry sands.",
    type: "multiple_choice",
    icon: "🐪",
    levels: [
      {
        level: 1,
        title: "Ship of the Desert (பாலைவனக் கப்பல்)",
        questions: [
          {
            id: "pa_1",
            question: "Which tall animal is known as the 'Ship of the Desert' due to its endurance?",
            questionTa: "பாலைவனத்தின் கப்பல் என அழைக்கப்படும் விலங்கு எது?",
            image: "🐪",
            audioText: "ஒட்டகம்",
            hint: "Stores fat in its hump and drinks water after days.",
            hintTa: "முதுகில் திமில் கொண்ட பாலைவனப் பயணி.",
            correctAnswer: "ஒட்டகம் (Camel)",
            options: ["ஒட்டகம் (Camel)", "குதிரை (Horse)", "யானை (Elephant)", "மான் (Deer)"]
          },
          {
            id: "pa_2",
            question: "Which desert creature has a venomous stinger on its curved tail?",
            questionTa: "வளைந்த வாலில் விஷக் கொடுக்கினைக் கொண்ட பாலைவனப் பூச்சி எது?",
            image: "🦂",
            audioText: "தேள்",
            hint: "Hides under stones during hot afternoons.",
            hintTa: "மணலுக்குள் பதுங்கி வாழும் தேள்.",
            correctAnswer: "தேள் (Scorpion)",
            options: ["தேள் (Scorpion)", "வண்டு (Beetle)", "சிலந்தி (Spider)", "எறும்பு (Ant)"]
          },
          {
            id: "pa_3",
            question: "Which keen-eyed raptor glides high above desert sand thermal currents?",
            questionTa: "வானத்தில் உயரே வட்டமிட்டு இரையைத் தேடும் கூர்மையான பார்வையுடைய பறவை எது?",
            image: "🦅",
            audioText: "பருந்து",
            hint: "Soars effortlessly without flapping its wings.",
            hintTa: "கூர்மையான நகங்களைக் கொண்ட கழுகு / பருந்து.",
            correctAnswer: "பருந்து / கழுகு (Eagle / Hawk)",
            options: ["பருந்து / கழுகு (Eagle / Hawk)", "புறா (Pigeon)", "மைனா (Myna)", "கிளி (Parrot)"]
          }
        ]
      },
      {
        level: 2,
        title: "Reptiles of the Sand (மணல் ஊர்வன)",
        questions: [
          {
            id: "pa_4",
            question: "Which reptile changes its body colors to blend with sandy rocks and bushes?",
            questionTa: "சூழ்நிலைக்கு ஏற்ப தன் நிறத்தை மாற்றிக் கொள்ளும் பல்லி வகை எது?",
            image: "🦎",
            audioText: "பச்சோந்தி",
            hint: "Has independently moving eyes and a long sticky tongue.",
            hintTa: "நிறம் மாறும் விசித்திரமான 'பச்சோந்தி'.",
            correctAnswer: "பச்சோந்தி (Chameleon)",
            options: ["பச்சோந்தி (Chameleon)", "ஆமை (Tortoise)", "முதலை (Crocodile)", "பாம்பு (Snake)"]
          },
          {
            id: "pa_5",
            question: "Which nocturnal bird hunts desert mice silently in the dark?",
            questionTa: "இரவில் கூர்மையாகப் பார்த்து எலிகளை வேட்டையாடும் இரவுப் பறவை எது?",
            image: "🦉",
            audioText: "ஆந்தை",
            hint: "Can turn its head almost completely around.",
            hintTa: "இரவு நேரத்தில் விழித்திருக்கும் 'ஆந்தை'.",
            correctAnswer: "ஆந்தை (Owl)",
            options: ["ஆந்தை (Owl)", "கொக்கு (Crane)", "காகம் (Crow)", "வானம்பாடி (Lark)"]
          }
        ]
      },
      {
        level: 3,
        title: "Fast Runners (வேகமான ஓட்டக்காரர்கள்)",
        questions: [
          {
            id: "pa_6",
            question: "Which graceful desert animal leaps high over dunes to escape danger?",
            questionTa: "மணல் மேடுகளில் துள்ளித் தாவி ஓடும் வேகமான விலங்கு எது?",
            image: "🦌",
            audioText: "மான்",
            hint: "Has spiral horns and quick slender legs.",
            hintTa: "பாலைவன மான் / கவரிமான்.",
            correctAnswer: "பாலைவன மான் (Gazelle / Antelope)",
            options: ["பாலைவன மான் (Gazelle / Antelope)", "கரடி (Bear)", "சிங்கம் (Lion)", "வரிக்குதிரை (Zebra)"]
          }
        ]
      },
      {
        level: 4,
        title: "Clever Scavengers (தந்திர விலங்குகள்)",
        questions: [
          {
            id: "pa_7",
            question: "Which cunning animal howls in the cold desert night?",
            questionTa: "பாலைவன இரவில் ஊளையிடும் தந்திரமான விலங்கு எது?",
            image: "🦊",
            audioText: "நரி",
            hint: "Has big ears to radiate heat and hear tiny insects.",
            hintTa: "நீண்ட காதுகள் கொண்ட பாலைவன நரி (Fennec Fox).",
            correctAnswer: "நரி (Desert Fox / Jackal)",
            options: ["நரி (Desert Fox / Jackal)", "நாய் (Dog)", "பூனை (Cat)", "ஓநாய் (Wolf)"]
          }
        ]
      },
      {
        level: 5,
        title: "Paalai Wildlife Master (பாலை விலங்கு மேதை)",
        questions: [
          {
            id: "pa_8",
            question: "Which horned reptile can burrow underground in a flash to escape noon heat?",
            questionTa: "சுட்டெரிக்கும் வெயிலில் மணலுக்குள் உடனடியாக மறையும் முள் பல்லி எது?",
            image: "🦎",
            audioText: "முள் பல்லி",
            hint: "Drinks moisture by collecting dew on its thorny skin.",
            hintTa: "முட்கள் நிறைந்த உடலமைப்பு கொண்ட மணல் பல்லி.",
            correctAnswer: "முள் பல்லி (Thorny Devil / Sand Lizard)",
            options: ["முள் பல்லி (Thorny Devil / Sand Lizard)", "தவளை (Frog)", "மீன் (Fish)", "நத்தை (Snail)"]
          }
        ]
      }
    ]
  },
  {
    id: "paalai_desert_objects",
    sectionId: "paalai",
    title: "Find Objects in the Desert",
    titleTa: "பாலைவனப் பொருட்கள்",
    description: "Discover desert plants, mirages, oases, and traveler supplies.",
    type: "picture_quiz",
    icon: "🌵",
    levels: [
      {
        level: 1,
        title: "Thorny Plant (கள்ளிச் செடி)",
        questions: [
          {
            id: "do_1",
            image: "🌵",
            question: "Which spiny plant stores water inside its thick green stem to survive months without rain?",
            questionTa: "மழையே இல்லாமல் பல மாதங்கள் வாழும் முட்கள் நிறைந்த தாவரம் எது?",
            audioText: "கள்ளிச் செடி",
            hint: "Common desert succulent plant.",
            hintTa: "பாலைவனத்தில் வளரும் 'சப்பாத்திக் கள்ளி'.",
            correctAnswer: "கள்ளிச் செடி / கற்றாழை (Cactus / Aloe)",
            options: ["கள்ளிச் செடி / கற்றாழை (Cactus / Aloe)", "ரோஜா (Rose)", "மல்லிகை (Jasmine)", "தாமரை (Lotus)"]
          },
          {
            id: "do_2",
            image: "🏜️",
            question: "What are the rolling hills formed by blowing sand called in Tamil?",
            questionTa: "காற்றால் அடித்து வரப்பட்டு உருவாகும் மணல் குன்றுகள் எவ்வாறு அழைக்கப்படுகின்றன?",
            audioText: "மணல்மேடு",
            hint: "Golden ridges shaped by desert winds.",
            hintTa: "பாலைவன மணல் குன்றுகள்.",
            correctAnswer: "மணல்மேடு (Sand Dune)",
            options: ["மணல்மேடு (Sand Dune)", "பனிமலை (Snow Peak)", "பள்ளத்தாக்கு (Valley)", "தீவு (Island)"]
          }
        ]
      },
      {
        level: 2,
        title: "Desert Oasis (பாலைவனச் சோலை)",
        questions: [
          {
            id: "do_3",
            image: "🏝️",
            question: "What is the fertile paradise with water spring and date palms in the middle of a desert called?",
            questionTa: "வறண்ட பாலைவனத்தின் நடுவே நீர்சுனை மற்றும் பேரீச்சை மரங்கள் கொண்ட சோலை எது?",
            audioText: "பாலைவனச் சோலை",
            hint: "An Oasis providing sweet life-saving water.",
            hintTa: "களைப்படைந்த பயணிகளுக்கு நீர் தரும் சோலை.",
            correctAnswer: "பாலைவனச் சோலை (Oasis)",
            options: ["பாலைவனச் சோலை (Oasis)", "கடற்கரை (Beach)", "பனிப்பாறை (Glacier)", "குகை (Cave)"]
          }
        ]
      },
      {
        level: 3,
        title: "Sweet Desert Fruit (பேரீச்சம்பழம்)",
        questions: [
          {
            id: "do_4",
            image: "🫒",
            question: "Which dark, sweet, iron-rich fruit grows on tall palms in arid lands?",
            questionTa: "பாலைவன மரங்களில் கொத்து கொத்தாகக் காய்க்கும் இரும்புச்சத்து நிறைந்த இனிப்புப் பழம் எது?",
            audioText: "பேரீச்சம்பழம்",
            hint: "Dates that give high energy to travelers.",
            hintTa: "இரத்த சோகையைப் போக்கும் சுவையான பேரீச்சை.",
            correctAnswer: "பேரீச்சம்பழம் (Dates)",
            options: ["பேரீச்சம்பழம் (Dates)", "ஆப்பிள் (Apple)", "மாம்பழம் (Mango)", "வாழைப்பழம் (Banana)"]
          }
        ]
      },
      {
        level: 4,
        title: "Mirage of the Sun (கானல் நீர்)",
        questions: [
          {
            id: "do_5",
            image: "✨",
            question: "What is the optical illusion of shimmering water on hot desert sand called?",
            questionTa: "வெயிலில் தொலைவில் நீர் இருப்பது போல தோன்றும் மாயக் காட்சி எது?",
            audioText: "கானல் நீர்",
            hint: "Famous Tamil proverb: 'கானல் நீரைத் தேடி ஓடாதே'.",
            hintTa: "சூரிய வெப்பத்தால் தோன்றும் பொய் நீர் (Mirage).",
            correctAnswer: "கானல் நீர் (Mirage)",
            options: ["கானல் நீர் (Mirage)", "சுனாமி (Tsunami)", "வெள்ளம் (Flood)", "மழை (Rain)"]
          }
        ]
      },
      {
        level: 5,
        title: "Traveler's Flask (நீர்க்குடுவை)",
        questions: [
          {
            id: "do_6",
            image: "🏺",
            question: "What clay or leather container did ancient caravan travelers carry to keep drinking water cool?",
            questionTa: "பழங்கால பாலைவனப் பயணிகள் குடிநீரை எடுத்துச் செல்லப் பயன்படுத்திய பாத்திரம் எது?",
            audioText: "நீர்க்குடுவை",
            hint: "Keeps water naturally cold under scorching sun.",
            hintTa: "பயணத்தின் உயிர் காக்கும் தண்ணீர் குடுவை.",
            correctAnswer: "நீர்க்குடுவை / தோல் பை (Water Flask / Waterskin)",
            options: ["நீர்க்குடுவை / தோல் பை (Water Flask / Waterskin)", "பெட்டி (Box)", "கூடை (Basket)", "வட்டம் (Plate)"]
          }
        ]
      }
    ]
  },
  {
    id: "paalai_picture_quiz",
    sectionId: "paalai",
    title: "Picture-Based Quiz",
    titleTa: "பட வினாடி வினா",
    description: "Look at the colorful illustration and answer questions about desert survival.",
    type: "picture_quiz",
    icon: "🏜️",
    levels: [
      {
        level: 1,
        title: "Scorching Sun (சுட்டெரிக்கும் சூரியன்)",
        questions: [
          {
            id: "pq_1",
            image: "☀️",
            question: "Which celestial body brings blazing light and warmth to the desert sky?",
            questionTa: "பாலைவன வானில் மிகுந்த வெப்பத்தையும் ஒளியையும் தரும் விண்பொருள் எது?",
            audioText: "சூரியன்",
            hint: "Rises in the east and sets in the west.",
            hintTa: "ஞாயிறு / பரிதி / கதிரவன்.",
            correctAnswer: "சூரியன் / கதிரவன் (Sun)",
            options: ["சூரியன் / கதிரவன் (Sun)", "நிலா (Moon)", "நட்சத்திரம் (Star)", "மேகம் (Cloud)"]
          }
        ]
      },
      {
        level: 2,
        title: "Desert Caravan (வணிகக் குழு)",
        questions: [
          {
            id: "pq_2",
            image: "🐫",
            question: "What is a line of camels and merchants journeying together across dunes called in Tamil?",
            questionTa: "பாலைவனத்தைக் கடக்க வணிகர்கள் ஒட்டகங்களுடன் கூட்டமாகச் செல்லும் முறைக்கு என்ன பெயர்?",
            audioText: "சாத்து",
            hint: "In ancient Sangam Tamil it was called 'சாத்து' (Caravan).",
            hintTa: "பாதுகாப்பிற்காக ஒன்றிணைந்து பயணிக்கும் வணிகக் குழு.",
            correctAnswer: "சாத்து / வணிகக் குழு (Caravan)",
            options: ["சாத்து / வணிகக் குழு (Caravan)", "படை (Army)", "சந்தை (Market)", "திருவிழா (Festival)"]
          }
        ]
      },
      {
        level: 3,
        title: "Night Sky in Paalai (பாலைவன இரவு)",
        questions: [
          {
            id: "pq_3",
            image: "🌌",
            question: "What natural compass guided desert nomads at night when there were no landmarks?",
            questionTa: "பாலைவனத்தில் அடையாளங்கள் இல்லாத இரவில் திசை அறியப் பயன்பட்டவை எவை?",
            audioText: "விண்மீன்கள்",
            hint: "The North Star (துருவ நட்சத்திரம்) and constellations.",
            hintTa: "வானில் மின்னும் நட்சத்திரங்கள்.",
            correctAnswer: "விண்மீன்கள் / நட்சத்திரங்கள் (Stars)",
            options: ["விண்மீன்கள் / நட்சத்திரங்கள் (Stars)", "மணல் (Sand)", "காற்று (Wind)", "நிழல் (Shadow)"]
          }
        ]
      },
      {
        level: 4,
        title: "Medicinal Aloe (கற்றாழை)",
        questions: [
          {
            id: "pq_4",
            image: "🌱",
            question: "Which fleshy green desert plant has cooling gel widely used for soothing skin burns?",
            questionTa: "உடலுக்கு குளிர்ச்சி தந்து சருமத்தைப் பாதுகாக்கும் பாலைவன மூலிகை எது?",
            audioText: "சோற்றுக் கற்றாழை",
            hint: "Aloe Vera gel is known as 'சோற்றுக் கற்றாழை'.",
            hintTa: "மருத்துவ குணம் நிறைந்த குளிர்ச்சித் தாவரம்.",
            correctAnswer: "சோற்றுக் கற்றாழை (Aloe Vera)",
            options: ["சோற்றுக் கற்றாழை (Aloe Vera)", "வேப்பிலை (Neem)", "துளசி (Tulsi)", "புதினா (Mint)"]
          }
        ]
      },
      {
        level: 5,
        title: "Sandstorm Challenge (பாலைவனப் புயல்)",
        questions: [
          {
            id: "pq_5",
            image: "🌪️",
            question: "What swirling blast of strong wind lifts thick curtains of sand into the air?",
            questionTa: "பாலைவனத்தில் மணலை வாரிச் சுழற்றி வீசும் பலத்த காற்று எது?",
            audioText: "மணல் புயல்",
            hint: "Camels have double eyelids to keep this sand out.",
            hintTa: "கண்களை மறைக்கும் 'மணல் புயல்'.",
            correctAnswer: "மணல் புயல் (Sandstorm)",
            options: ["மணல் புயல் (Sandstorm)", "பனிப்பொழிவு (Snowfall)", "ஆலங்கட்டி மழை (Hailstorm)", "அமைதி (Calm)"]
          }
        ]
      }
    ]
  },
  {
    id: "paalai_word_match",
    sectionId: "paalai",
    title: "Word Matching",
    titleTa: "சொல் பொருத்துக",
    description: "Match Tamil Paalai nature terms with their English meanings.",
    type: "matching_pairs",
    icon: "🔤",
    levels: [
      {
        level: 1,
        title: "Basic Desert Words (அடிப்படைச் சொற்கள்)",
        pairs: [
          { id: "wm1", tamil: "மணல்", english: "Sand", icon: "🏖️", hint: "Fine golden grains covering the desert." },
          { id: "wm2", tamil: "வெப்பம்", english: "Heat", icon: "🔥", hint: "High temperature during summer noon." },
          { id: "wm3", tamil: "ஒட்டகம்", english: "Camel", icon: "🐪", hint: "Faithful hump-backed desert companion." },
          { id: "wm4", tamil: "சூரியன்", english: "Sun", icon: "☀️", hint: "The golden star radiating energy." }
        ]
      },
      {
        level: 2,
        title: "Nature & Survival (இயற்கை வாழ்தல்)",
        pairs: [
          { id: "wm5", tamil: "கள்ளி", english: "Cactus", icon: "🌵", hint: "Thorny drought-resistant plant." },
          { id: "wm6", tamil: "சோலை", english: "Oasis", icon: "🏝️", hint: "Green spring surrounded by desert." },
          { id: "wm7", tamil: "தேள்", english: "Scorpion", icon: "🦂", hint: "Armored arachnid with tail sting." },
          { id: "wm8", tamil: "பருந்து", english: "Hawk / Eagle", icon: "🦅", hint: "Sharp-eyed sky hunter." }
        ]
      },
      {
        level: 3,
        title: "Desert Atmosphere (பாலை சூழல்)",
        pairs: [
          { id: "wm9", tamil: "கானல் நீர்", english: "Mirage", icon: "✨", hint: "Optical illusion of distant water." },
          { id: "wm10", tamil: "பேரீச்சை", english: "Dates", icon: "🫒", hint: "Sweet fruit rich in iron." },
          { id: "wm11", tamil: "புயல்", english: "Storm", icon: "🌪️", hint: "Swirling desert winds." },
          { id: "wm12", tamil: "குடுவை", english: "Water Flask", icon: "🏺", hint: "Vessel carrying drinking water." }
        ]
      },
      {
        level: 4,
        title: "Landscape Terms (நிலவியல் சொற்கள்)",
        pairs: [
          { id: "wm13", tamil: "மேடு", english: "Mound / Dune", icon: "🏜️", hint: "Sandhill shaped by breezes." },
          { id: "wm14", tamil: "இரவு", english: "Night", icon: "🌙", hint: "Crisp cool starry hours in desert." },
          { id: "wm15", tamil: "பச்சோந்தி", english: "Chameleon", icon: "🦎", hint: "Color-shifting lizard." },
          { id: "wm16", tamil: "கற்றாழை", english: "Aloe", icon: "🌱", hint: "Soothing medicinal succulent." }
        ]
      },
      {
        level: 5,
        title: "Sangam Paalai Scholars (பாலை சொல் வல்லுநர்)",
        pairs: [
          { id: "wm17", tamil: "சாத்து", english: "Caravan", icon: "🐫", hint: "Merchant travel group." },
          { id: "wm18", tamil: "சுனை", english: "Spring", icon: "💧", hint: "Natural freshwater fountain." },
          { id: "wm19", tamil: "திமில்", english: "Hump", icon: "🐪", hint: "Camel's fat storage mound." },
          { id: "wm20", tamil: "பாலை", english: "Arid Land", icon: "🏜️", hint: "One of the Five Sangam Landscapes." }
        ]
      }
    ]
  },
  {
    id: "paalai_missing_letters",
    sectionId: "paalai",
    title: "Complete Missing Letters",
    titleTa: "விடுபட்ட எழுத்துக்களை நிரப்புக",
    description: "Fill in the missing Tamil letter to complete the correct desert word.",
    type: "missing_letter",
    icon: "✍️",
    levels: [
      {
        level: 1,
        title: "Two & Three Letter Words (எளிய சொற்கள்)",
        questions: [
          {
            id: "ml_1",
            wordWithBlank: "ஒ _ ட க ம்",
            meaning: "Camel (பாலைவனக் கப்பல்)",
            missingLetter: "ட்",
            options: ["ட்", "த்", "ப்", "க்"],
            fullWord: "ஒட்டகம்"
          },
          {
            id: "ml_2",
            wordWithBlank: "ம _ ல்",
            meaning: "Sand (தங்க நிற மணல்)",
            missingLetter: "ண",
            options: ["ண", "ன", "ல", "ர"],
            fullWord: "மணல்"
          },
          {
            id: "ml_3",
            wordWithBlank: "சூ _ ய ன்",
            meaning: "Sun (கதிரவன்)",
            missingLetter: "ரி",
            options: ["ரி", "றி", "லி", "ளி"],
            fullWord: "சூரியன்"
          }
        ]
      },
      {
        level: 2,
        title: "Desert Life (பாலைவன உயிர்கள்)",
        questions: [
          {
            id: "ml_4",
            wordWithBlank: "க _ ளி",
            meaning: "Cactus (முட்செடி)",
            missingLetter: "ள்",
            options: ["ள்", "ல்", "ழ்", "ர்"],
            fullWord: "கள்ளி"
          },
          {
            id: "ml_5",
            wordWithBlank: "தே _",
            meaning: "Scorpion (விஷக் கொடுக்கு)",
            missingLetter: "ள்",
            options: ["ள்", "ல்", "ண்", "ன்"],
            fullWord: "தேள்"
          }
        ]
      },
      {
        level: 3,
        title: "Four Letter Words (நான்கு எழுத்துச் சொற்கள்)",
        questions: [
          {
            id: "ml_6",
            wordWithBlank: "ப ரு _ து",
            meaning: "Hawk / Eagle (உயரே பறக்கும் பறவை)",
            missingLetter: "ந்",
            options: ["ந்", "ம்", "ங்", "ஞ்"],
            fullWord: "பருந்து"
          }
        ]
      },
      {
        level: 4,
        title: "Sweet Fruits (இனிய பழங்கள்)",
        questions: [
          {
            id: "ml_7",
            wordWithBlank: "பே _ ச்சை",
            meaning: "Dates (சத்து நிறைந்த பேரீச்சை)",
            missingLetter: "ரீ",
            options: ["ரீ", "ரி", "றீ", "றி"],
            fullWord: "பேரீச்சை"
          }
        ]
      },
      {
        level: 5,
        title: "Paalai Master Speller (சொல் மேதை)",
        questions: [
          {
            id: "ml_8",
            wordWithBlank: "கா _ ல் நீர்",
            meaning: "Mirage (பொய் நீர் காட்சி)",
            missingLetter: "ன",
            options: ["ன", "ண", "ல", "ள"],
            fullWord: "கானல் நீர்"
          }
        ]
      }
    ]
  },
  {
    id: "paalai_puzzle_challenges",
    sectionId: "paalai",
    title: "Puzzle Challenges",
    titleTa: "பாலை புதிர் சவால்கள்",
    description: "Solve engaging riddle challenges based on Tamil proverbs and desert ecology.",
    type: "multiple_choice",
    icon: "🧩",
    levels: [
      {
        level: 1,
        title: "Classic Riddle 1 (பாலை புதிர் 1)",
        questions: [
          {
            id: "puz_1",
            question: "முதுகில் திமில் உண்டு; ஆனால் மாடு அல்ல. தண்ணீர் குடிக்காமல் நடக்கும்; ஆனால் இயந்திரம் அல்ல. நான் யார்?",
            questionTa: "முதுகில் திமில் உண்டு; தண்ணீர் குடிக்காமல் நடக்கும். நான் யார்?",
            image: "❓",
            audioText: "ஒட்டகம்",
            hint: "Has padded feet that glide across hot sand dunes.",
            hintTa: "பாலைவனத்தின் தோழன்.",
            correctAnswer: "ஒட்டகம் (Camel)",
            options: ["ஒட்டகம் (Camel)", "யானை (Elephant)", "குதிரை (Horse)", "மான் (Deer)"]
          }
        ]
      },
      {
        level: 2,
        title: "Classic Riddle 2 (பாலை புதிர் 2)",
        questions: [
          {
            id: "puz_2",
            question: "இலைகள் எல்லாம் முட்களாக மாறும்; பச்சைத் தண்டில் நீர் சேமித்து வைக்கும். நான் யார்?",
            questionTa: "இலைகள் எல்லாம் முட்களாக மாறும்; பச்சைத் தண்டில் நீர் சேமிக்கும். நான் யார்?",
            image: "❓",
            audioText: "சப்பாத்திக் கள்ளி",
            hint: "Thrives in dry, arid soils without wilting.",
            hintTa: "முட்கள் நிறைந்த பாலைவனத் தாவரம்.",
            correctAnswer: "சப்பாத்திக் கள்ளி (Cactus)",
            options: ["சப்பாத்திக் கள்ளி (Cactus)", "வாழை மரம் (Banana Tree)", "மல்லிகைக் கொடி (Jasmine)", "தென்னை மரம் (Coconut Tree)"]
          }
        ]
      },
      {
        level: 3,
        title: "Classic Riddle 3 (பாலை புதிர் 3)",
        questions: [
          {
            id: "puz_3",
            question: "தூரத்திலே தெரியும்; தொட்டால் மறையும். தாகத்தைத் தீர்க்காத பொய் நீர் எது?",
            questionTa: "தூரத்திலே தெரியும்; தொட்டால் மறையும். தாகத்தைத் தீர்க்காத நீர் எது?",
            image: "❓",
            audioText: "கானல் நீர்",
            hint: "Caused by sun rays bending through hot desert air layers.",
            hintTa: "வெயிலில் தோன்றும் மாயத் தோற்றம்.",
            correctAnswer: "கானல் நீர் (Mirage)",
            options: ["கானல் நீர் (Mirage)", "மழை நீர் (Rainwater)", "ஆற்று நீர் (River Water)", "கடல் நீர் (Sea Water)"]
          }
        ]
      },
      {
        level: 4,
        title: "Classic Riddle 4 (பாலை புதிர் 4)",
        questions: [
          {
            id: "puz_4",
            question: "பாலைவனத்தின் நடுவே குளிர்ந்த நீரூற்றும் பசுமையான பேரீச்சை மரங்களும் உள்ள சொர்க்கம் எது?",
            questionTa: "பாலைவனத்தின் நடுவே குளிர்ந்த நீரூற்றும் பசுமையும் உள்ள இடம் எது?",
            image: "❓",
            audioText: "பாலைவனச் சோலை",
            hint: "Life-saving sanctuary for tired nomadic wanderers.",
            hintTa: "பயணிகளுக்கு நீர் தரும் சோலை.",
            correctAnswer: "பாலைவனச் சோலை (Oasis)",
            options: ["பாலைவனச் சோலை (Oasis)", "மணல் குன்று (Sand Dune)", "பாறை (Rock)", "குகை (Cave)"]
          }
        ]
      },
      {
        level: 5,
        title: "Classic Riddle 5 (பாலை புதிர் 5)",
        questions: [
          {
            id: "puz_5",
            question: "பகலில் எரிக்கும் வெப்பம்; இரவில் உறைக்கும் குளிர். ஐந்திணைகளில் வீரமும் சகிப்புத்தன்மையும் குறிக்கும் திணை எது?",
            questionTa: "ஐந்திணைகளில் வீரமும் சகிப்புத்தன்மையும் குறிக்கும் திணை எது?",
            image: "❓",
            audioText: "பாலை திணை",
            hint: "Symbolized by fierce endurance in Tamil Sangam poetry.",
            hintTa: "மணலும் மணல் சார்ந்த நமது தமிழ் நிலம்.",
            correctAnswer: "பாலைத் திணை (Paalai Landscape)",
            options: ["பாலைத் திணை (Paalai)", "குறிஞ்சித் திணை (Kurinji)", "முல்லைத் திணை (Mullai)", "மருதத் திணை (Marutham)"]
          }
        ]
      }
    ]
  }
];
