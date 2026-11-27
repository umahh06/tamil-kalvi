// Marutham (மருதம்) - Agriculture, green village landscape, paddy fields and nature

export const maruthamInfo = {
  id: "marutham",
  title: "Marutham",
  titleTa: "மருதம்",
  landscape: "Agri & Fields",
  landscapeTa: "வயலும் வயல் சார்ந்த இடமும்",
  description: "Explore the fertile agricultural lands of Tamil Nadu, lush green paddy fields, farm animals, and rural traditions.",
  themeColor: "#15803D",
  accentColor: "#22C55E",
  lightBg: "#DCFCE7",
  surfaceBg: "#F0FDF4",
  badgeIcon: "🌾"
};

export const maruthamGames = [
  {
    id: "marutham_crops",
    sectionId: "marutham",
    title: "Identify the Crops",
    titleTa: "பயிர்களை அடையாளம் காண்க",
    description: "Identify key Tamil staple crops, grains, and green plants.",
    type: "multiple_choice",
    icon: "🌾",
    levels: [
      {
        level: 1,
        title: "Basic Grains (அடிப்படை தானியங்கள்)",
        questions: [
          {
            id: "mc_1",
            question: "Identify the staple food grain shown below:",
            questionTa: "கீழே கொடுக்கப்பட்டுள்ள முக்கிய தானியத்தைக் கண்டறிக:",
            image: "🌾",
            audioText: "நெல்",
            hint: "Used to make delicious Tamil rice (அரிசி).",
            hintTa: "சுவையான சோறு சமைக்க உதவும் பயிர்.",
            correctAnswer: "நெல் (Paddy / Rice)",
            options: ["நெல் (Paddy / Rice)", "கரும்பு (Sugarcane)", "பருத்தி (Cotton)", "மஞ்சள் (Turmeric)"]
          },
          {
            id: "mc_2",
            question: "Which tall, sweet crop is harvested during Pongal?",
            questionTa: "பொங்கல் திருநாளில் அறுவடை செய்யப்படும் இனிப்பான பயிர் எது?",
            image: "🎋",
            audioText: "கரும்பு",
            hint: "It yields sweet jaggery and juice.",
            hintTa: "வெல்லம் மற்றும் சர்க்கரை தரும் பயிர்.",
            correctAnswer: "கரும்பு (Sugarcane)",
            options: ["கம்பு (Pearl Millet)", "கரும்பு (Sugarcane)", "சோளம் (Maize)", "கேழ்வரகு (Ragi)"]
          },
          {
            id: "mc_3",
            question: "Identify this soft white crop used for making traditional cotton clothes:",
            questionTa: "ஆடைகள் நெய்ய உதவும் இந்த வெள்ளை நிறப் பயிர் எது?",
            image: "☁️",
            audioText: "பருத்தி",
            hint: "Grown in black soil, spun into yarn.",
            hintTa: "வேட்டி, சேலை நெய்ய உதவும் இழை.",
            correctAnswer: "பருத்தி (Cotton)",
            options: ["பருத்தி (Cotton)", "நெல் (Paddy)", "மஞ்சள் (Turmeric)", "திணை (Foxtail Millet)"]
          }
        ]
      },
      {
        level: 2,
        title: "Traditional Millets (பாரம்பரிய சிறுதானியங்கள்)",
        questions: [
          {
            id: "mc_4",
            question: "Which nutritious millet is called 'Ragi'?",
            questionTa: "சத்து நிறைந்த 'கேழ்வரகு' என்ற சிறுதானியம் எது?",
            image: "🥣",
            audioText: "கேழ்வரகு",
            hint: "Rich in calcium and energy.",
            hintTa: "களி, கூழ் செய்யப் பயன்படும் சத்து தானியம்.",
            correctAnswer: "கேழ்வரகு (Finger Millet / Ragi)",
            options: ["கேழ்வரகு (Finger Millet / Ragi)", "சோளம் (Corn)", "கோதுமை (Wheat)", "பார்லி (Barley)"]
          },
          {
            id: "mc_5",
            question: "Identify this ancient golden millet praised in Sangam Tamil poetry:",
            questionTa: "சங்க இலக்கியங்களில் போற்றப்பட்ட தங்க நிறத் தானியம் எது?",
            image: "🌾",
            audioText: "திணை",
            hint: "Lord Murugan loved 'Thinaiyum Thenum' (millet flour and honey).",
            hintTa: "முருகனுக்கு உகந்த தேனும் சேர்ந்த உணவு.",
            correctAnswer: "திணை (Foxtail Millet)",
            options: ["திணை (Foxtail Millet)", "வரகு (Kodo Millet)", "சாமை (Little Millet)", "குதிரைவாலி (Barnyard Millet)"]
          }
        ]
      },
      {
        level: 3,
        title: "Spices & Roots (மருத்துவப் பயிர்கள்)",
        questions: [
          {
            id: "mc_6",
            question: "Which bright yellow medicinal root is auspicious in Tamil homes?",
            questionTa: "மங்கலப் பொருளாகவும் மருந்தாகவும் பயன்படும் மஞ்சள் நிற வேர் எது?",
            image: "🟡",
            audioText: "மஞ்சள்",
            hint: "Tied around the Pongal pot.",
            hintTa: "பொங்கல் பானையில் கட்டப்படும் புனித வேர்.",
            correctAnswer: "மஞ்சள் (Turmeric)",
            options: ["மஞ்சள் (Turmeric)", "இஞ்சி (Ginger)", "பூண்டு (Garlic)", "வெங்காயம் (Onion)"]
          },
          {
            id: "mc_7",
            question: "Identify this spicy root widely used in Tamil medicinal tea (சுக்கு காபி):",
            questionTa: "சுக்கு காபி மற்றும் செரிமானத்திற்கு உதவும் மருத்துவ வேர் எது?",
            image: "🫚",
            audioText: "இஞ்சி",
            hint: "Dried ginger is known as 'Sukku'.",
            hintTa: "காய்ந்த பின் 'சுக்கு' என அழைக்கப்படும்.",
            correctAnswer: "இஞ்சி (Ginger)",
            options: ["இஞ்சி (Ginger)", "மஞ்சள் (Turmeric)", "மிளகு (Black Pepper)", "கிராம்பு (Clove)"]
          }
        ]
      },
      {
        level: 4,
        title: "Cash Crops (பணப்பயிர்கள்)",
        questions: [
          {
            id: "mc_8",
            question: "Which crop produces groundnut oil (கடலை எண்ணெய்)?",
            questionTa: "கடலை எண்ணெய் தரும் இந்த நிலத்தடிப் பயிர் எது?",
            image: "🥜",
            audioText: "வேர்க்கடலை",
            hint: "Grows underneath the ground.",
            hintTa: "மண்ணிற்கு அடியில் விளையும் சுவையான பயிர்.",
            correctAnswer: "வேர்க்கடலை (Groundnut / Peanut)",
            options: ["வேர்க்கடலை (Groundnut / Peanut)", "எள்ளு (Sesame)", "கடுகு (Mustard)", "சூரியகாந்தி (Sunflower)"]
          }
        ]
      },
      {
        level: 5,
        title: "Green Master (விவசாய மேதை)",
        questions: [
          {
            id: "mc_9",
            question: "Which sacred tree's sap gives natural sweet 'Pathani' and palm sugar?",
            questionTa: "தமிழ்நாட்டின் மாநில மரம் மற்றும் பதநீர் தரும் மரம் எது?",
            image: "🌴",
            audioText: "பனை மரம்",
            hint: "Official state tree of Tamil Nadu.",
            hintTa: "தமிழ்நாட்டின் மாநில மரம்.",
            correctAnswer: "பனை மரம் (Palmyra Palm)",
            options: ["பனை மரம் (Palmyra Palm)", "தென்னை மரம் (Coconut Tree)", "ஆலமரம் (Banyan Tree)", "வேப்பமரம் (Neem Tree)"]
          }
        ]
      }
    ]
  },
  {
    id: "marutham_animals",
    sectionId: "marutham",
    title: "Match Animals with Names",
    titleTa: "விலங்குகளைப் பெயருடன் பொருத்துக",
    description: "Connect farm and village domestic animals with their authentic Tamil names.",
    type: "matching_pairs",
    icon: "🐂",
    levels: [
      {
        level: 1,
        title: "Village Companions (கிராமத்து நண்பர்கள்)",
        pairs: [
          { id: "p1", tamil: "காளை", english: "Bull / Ox", icon: "🐂", hint: "Helps the farmer plough the soil." },
          { id: "p2", tamil: "பசு", english: "Cow", icon: "🐄", hint: "Gives sweet and healthy milk." },
          { id: "p3", tamil: "ஆடு", english: "Goat", icon: "🐐", hint: "Loves eating tender green leaves." },
          { id: "p4", tamil: "சேவல்", english: "Rooster", icon: "🐓", hint: "Wakes the village with its crow." }
        ]
      },
      {
        level: 2,
        title: "Farm Friends (பண்ணைத் தோழர்கள்)",
        pairs: [
          { id: "p5", tamil: "குதிரை", english: "Horse", icon: "🐎", hint: "Runs fast across the fields." },
          { id: "p6", tamil: "வாத்து", english: "Duck", icon: "🦆", hint: "Swims gracefully in village ponds." },
          { id: "p7", tamil: "நாய்", english: "Dog", icon: "🐕", hint: "Faithful guardian of the farmhouse." },
          { id: "p8", tamil: "பூனை", english: "Cat", icon: "🐈", hint: "Keeps farm granaries safe from mice." }
        ]
      },
      {
        level: 3,
        title: "Birds of Marutham (வயல்வெளிப் பறவைகள்)",
        pairs: [
          { id: "p9", tamil: "கொக்கு", english: "Crane / Egret", icon: "🦩", hint: "White bird standing still in water." },
          { id: "p10", tamil: "மைனா", english: "Myna", icon: "🐦", hint: "Chirps melodiously in banyan trees." },
          { id: "p11", tamil: "கிளி", english: "Parrot", icon: "🦜", hint: "Green bird with a sweet red beak." },
          { id: "p12", tamil: "மயில்", english: "Peacock", icon: "🦚", hint: "Dances gracefully when rain clouds arrive." }
        ]
      },
      {
        level: 4,
        title: "Water Friends (நீர்நிலை உயிரினங்கள்)",
        pairs: [
          { id: "p13", tamil: "தவளை", english: "Frog", icon: "🐸", hint: "Croaks happily in monsoon rains." },
          { id: "p14", tamil: "நத்தை", english: "Snail", icon: "🐌", hint: "Carries its spiral shell slowly." },
          { id: "p15", tamil: "ஆமை", english: "Turtle", icon: "🐢", hint: "Slow and steady reptile in riverbanks." },
          { id: "p16", tamil: "மீன்", english: "Fish", icon: "🐟", hint: "Swims freely in irrigation canals." }
        ]
      },
      {
        level: 5,
        title: "Master Naturalist (இயற்கை மேதை)",
        pairs: [
          { id: "p17", tamil: "எருமை", english: "Buffalo", icon: "🐃", hint: "Loves bathing in village muddy ponds." },
          { id: "p18", tamil: "புறா", english: "Dove / Pigeon", icon: "🕊️", hint: "Nests peacefully under temple towers." },
          { id: "p19", tamil: "கழுதை", english: "Donkey", icon: "🫏", hint: "Carries laundry loads patiently." },
          { id: "p20", tamil: "தேனீ", english: "Honeybee", icon: "🐝", hint: "Collects sweet nectar from crop flowers." }
        ]
      }
    ]
  },
  {
    id: "marutham_fruits_veg",
    sectionId: "marutham",
    title: "Fruits & Vegetables",
    titleTa: "பழங்கள் மற்றும் காய்கறிகள்",
    description: "Learn vibrant Tamil names for healthy organic produce grown in farm gardens.",
    type: "multiple_choice",
    icon: "🥭",
    levels: [
      {
        level: 1,
        title: "Mukkani: Three Sacred Fruits (முக்கனி)",
        questions: [
          {
            id: "fv_1",
            question: "Which is the king of fruits, first of the Tamil 'Mukkani' (மா, பலா, வாழை)?",
            questionTa: "முக்கனிகளில் முதலாவதான 'மா' என்பது எந்தப் பழம்?",
            image: "🥭",
            audioText: "மாம்பழம்",
            hint: "Sweet, juicy and golden in summer.",
            hintTa: "கோடைக் காலத்தில் கிடைக்கும் இனிப்பான பழம்.",
            correctAnswer: "மாம்பழம் (Mango)",
            options: ["மாம்பழம் (Mango)", "ஆப்பிள் (Apple)", "கொய்யா (Guava)", "மாதுளை (Pomegranate)"]
          },
          {
            id: "fv_2",
            question: "Which spiky fruit is the second of the 'Mukkani' (பலா)?",
            questionTa: "முக்கனிகளில் இரண்டாவதான 'பலா' என்பது எந்தப் பழம்?",
            image: "🍈",
            audioText: "பலாப்பழம்",
            hint: "Large with thorny skin and sweet golden pods.",
            hintTa: "முள் போன்ற தோல் கொண்ட தேன் போன்ற சுவையான பழம்.",
            correctAnswer: "பலாப்பழம் (Jackfruit)",
            options: ["பலாப்பழம் (Jackfruit)", "அன்னாசி (Pineapple)", "தர்பூசணி (Watermelon)", "பப்பாளி (Papaya)"]
          },
          {
            id: "fv_3",
            question: "Which everyday fruit completes the 'Mukkani' (வாழை)?",
            questionTa: "முக்கனிகளில் மூன்றாவதான 'வாழை' என்பது எந்தப் பழம்?",
            image: "🍌",
            audioText: "வாழைப்பழம்",
            hint: "Easy to peel and gives instant energy.",
            hintTa: "தோலை உரித்து எளிதாக உண்ணும் ஆரோக்கியப் பழம்.",
            correctAnswer: "வாழைப்பழம் (Banana)",
            options: ["வாழைப்பழம் (Banana)", "திராட்சை (Grapes)", "ஆரஞ்சு (Orange)", "எலுமிச்சை (Lemon)"]
          }
        ]
      },
      {
        level: 2,
        title: "Garden Greens (தோட்டத்து காய்கறிகள்)",
        questions: [
          {
            id: "fv_4",
            question: "Which vegetable is known in Tamil as 'கத்தரிக்காய்'?",
            questionTa: "ஊதா நிறத்தில் பளபளக்கும் 'கத்தரிக்காய்' எது?",
            image: "🍆",
            audioText: "கத்தரிக்காய்",
            hint: "Traditional queen of Tamil sambar.",
            hintTa: "சாம்பாருக்கு சுவை சேர்க்கும் ஊதா நிறக் காய்.",
            correctAnswer: "கத்தரிக்காய் (Brinjal / Eggplant)",
            options: ["கத்தரிக்காய் (Brinjal / Eggplant)", "வெண்டைக்காய் (Lady's Finger)", "முருங்கைக்காய் (Drumstick)", "சுரைக்காய் (Bottle Gourd)"]
          },
          {
            id: "fv_5",
            question: "Identify the long green pod known as 'முருங்கைக்காய்':",
            questionTa: "இரும்புச்சத்து நிறைந்த இந்த நீண்ட காய் எது?",
            image: "🎋",
            audioText: "முருங்கைக்காய்",
            hint: "Famous Tamil nutrient-rich drumstick.",
            hintTa: "மரத்திலிருந்து பறிக்கப்படும் சுவையான காய்.",
            correctAnswer: "முருங்கைக்காய் (Drumstick)",
            options: ["முருங்கைக்காய் (Drumstick)", "அவரைக்காய் (Broad Beans)", "புடலங்காய் (Snake Gourd)", "பாகற்காய் (Bitter Gourd)"]
          }
        ]
      },
      {
        level: 3,
        title: "Nutritious Gourds (கொடி வகைகள்)",
        questions: [
          {
            id: "fv_6",
            question: "Which vegetable has a bitter taste but is great for health?",
            questionTa: "கசப்புச் சுவை கொண்டாலும் உடலுக்கு மிகுந்த நலம் தரும் காய் எது?",
            image: "🥒",
            audioText: "பாகற்காய்",
            hint: "Has wavy ridges and cleanses the blood.",
            hintTa: "மருத்துவ குணம் கொண்ட சுவையான காய்.",
            correctAnswer: "பாகற்காய் (Bitter Gourd)",
            options: ["பாகற்காய் (Bitter Gourd)", "வெள்ளரிக்காய் (Cucumber)", "சுரைக்காய் (Bottle Gourd)", "பூசணிக்காய் (Pumpkin)"]
          }
        ]
      },
      {
        level: 4,
        title: "Red & Tangy Veggies (வண்ணக் காய்கள்)",
        questions: [
          {
            id: "fv_7",
            question: "Which round red fruit-vegetable is essential for Tamil rasam?",
            questionTa: "சுவையான தக்காளி ரசம் வைக்கப் பயன்படும் சிவப்பு நிறப் பொருள் எது?",
            image: "🍅",
            audioText: "தக்காளி",
            hint: "Juicy, red, and slightly sour.",
            hintTa: "ரசம், சாம்பாரில் சேர்க்கப்படும் சிவப்பு நிறக் கனி.",
            correctAnswer: "தக்காளி (Tomato)",
            options: ["தக்காளி (Tomato)", "செம்பருத்தி (Hibiscus)", "மாதுளை (Pomegranate)", "ஆப்பிள் (Apple)"]
          }
        ]
      },
      {
        level: 5,
        title: "Harvest Feast (அறுவடை விருந்து)",
        questions: [
          {
            id: "fv_8",
            question: "Which sweet fruit with bright red jewel seeds is called 'மாதுளை'?",
            questionTa: "முத்து போன்ற சிவப்பு விதைகள் கொண்ட 'மாதுளை' எது?",
            image: "🍎",
            audioText: "மாதுளை",
            hint: "Boosts blood hemoglobin.",
            hintTa: "ரத்த விருத்திக்கு உதவும் சத்து பழம்.",
            correctAnswer: "மாதுளை (Pomegranate)",
            options: ["மாதுளை (Pomegranate)", "செர்ரி (Cherry)", "பேரிக்காய் (Pear)", "அத்திப்பழம் (Fig)"]
          }
        ]
      }
    ]
  },
  {
    id: "marutham_farming_puzzle",
    sectionId: "marutham",
    title: "Farming Puzzles",
    titleTa: "உழவு நிலைப் புதிர்கள்",
    description: "Arrange the chronological steps of Tamil paddy cultivation from soil to harvest feast.",
    type: "sequence_puzzle",
    icon: "🚜",
    levels: [
      {
        level: 1,
        title: "Steps of Farming: Part 1 (உழவு நிலைகள் - 1)",
        prompt: "Arrange the farming steps in the correct chronological order:",
        promptTa: "விவசாய நிலைகளை சரியான வரிசையில் அடுக்குக:",
        steps: [
          { id: "s1", text: "1. உழுதல் (Ploughing the soil)", order: 1, icon: "🐂" },
          { id: "s2", text: "2. விதைத்தல் (Sowing the seeds)", order: 2, icon: "🌱" },
          { id: "s3", text: "3. நீர்ப்பாய்ச்சுதல் (Irrigating / Watering)", order: 3, icon: "💧" },
          { id: "s4", text: "4. அறுவடை (Harvesting the golden crop)", order: 4, icon: "🌾" }
        ]
      },
      {
        level: 2,
        title: "From Seed to Sprout (விதையிலிருந்து முளை வரை)",
        prompt: "Arrange the lifecycle of a paddy plant:",
        promptTa: "பயிர் வளரும் வரிசையை ஒழுங்குபடுத்துக:",
        steps: [
          { id: "l1", text: "1. நெல் விதை (Paddy seed)", order: 1, icon: "🌾" },
          { id: "l2", text: "2. நாற்று முளைத்தல் (Sprouting green sapling)", order: 2, icon: "🌱" },
          { id: "l3", text: "3. நாற்று நடுதல் (Transplanting sapling)", order: 3, icon: "🌾" },
          { id: "l4", text: "4. கதிர் முற்றுதல் (Golden ripe ear of grain)", order: 4, icon: "✨" }
        ]
      },
      {
        level: 3,
        title: "Water Management (நீர் மேலாண்மை)",
        prompt: "Arrange the flow of water from river to field:",
        promptTa: "ஆற்றிலிருந்து வயலுக்கு நீர் வரும் வழியை வரிசைப்படுத்துக:",
        steps: [
          { id: "w1", text: "1. ஆறு (River)", order: 1, icon: "🏞️" },
          { id: "w2", text: "2. ஏரி / குளம் (Lake / Village reservoir)", order: 2, icon: "🌊" },
          { id: "w3", text: "3. பாசன வாய்க்கால் (Irrigation canal)", order: 3, icon: "🛶" },
          { id: "w4", text: "4. நெல் வயல் (Paddy field)", order: 4, icon: "🌾" }
        ]
      },
      {
        level: 4,
        title: "Post-Harvest Flow (அறுவடைக்குப் பின்)",
        prompt: "Arrange how harvested grain becomes rice:",
        promptTa: "அறுத்த நெல் உணவாகும் வழியை வரிசைப்படுத்துக:",
        steps: [
          { id: "p1", text: "1. கதிர் அடித்தல் (Threshing the sheaves)", order: 1, icon: "🌾" },
          { id: "p2", text: "2. தூற்றுதல் (Winnowing the chaff)", order: 2, icon: "🌬️" },
          { id: "p3", text: "3. களஞ்சியத்தில் சேமித்தல் (Storing in granary)", order: 3, icon: "🛖" },
          { id: "p4", text: "4. சோறு சமைத்தல் (Cooking warm rice)", order: 4, icon: "🍚" }
        ]
      },
      {
        level: 5,
        title: "Pongal Harvest Celebration (பொங்கல் விழா)",
        prompt: "Arrange the traditional Pongal preparation steps:",
        promptTa: "பொங்கல் திருநாள் படிநிலைகளை அடுக்குங்கள்:",
        steps: [
          { id: "f1", text: "1. வீட்டை சுத்தம் செய்தல் (Cleaning & White-washing)", order: 1, icon: "🧹" },
          { id: "f2", text: "2. வண்ணக் கோலமிடுதல் (Drawing vibrant Kolam)", order: 2, icon: "🌸" },
          { id: "f3", text: "3. புதுப்பானையில் பொங்கலிடுதல் (Cooking sweet Pongal)", order: 3, icon: "🏺" },
          { id: "f4", text: "4. கதிரவனுக்கு நன்றி கூறுதல் (Offering gratitude to Sun)", order: 4, icon: "☀️" }
        ]
      }
    ]
  },
  {
    id: "marutham_picture_id",
    sectionId: "marutham",
    title: "Picture Identification",
    titleTa: "படத்தை அடையாளம் காண்க",
    description: "Look at the high-definition rural tool or scenery and choose the correct Tamil name.",
    type: "picture_quiz",
    icon: "🖼️",
    levels: [
      {
        level: 1,
        title: "Farm Tools (வேளாண் கருவிகள்)",
        questions: [
          {
            id: "pid_1",
            image: "⛏️",
            question: "What is this essential digging tool called in Tamil?",
            questionTa: "மண் வெட்ட உதவும் இந்த வேளாண் கருவியின் பெயர் என்ன?",
            audioText: "மண்வெட்டி",
            hint: "Used by farmers to clear ridges and water furrows.",
            hintTa: "மண்ணை வெட்டி வரப்பு கட்ட உதவும் கருவி.",
            correctAnswer: "மண்வெட்டி (Spade / Hoe)",
            options: ["மண்வெட்டி (Spade / Hoe)", "அரிவாள் (Sickle)", "ஏர் (Plough)", "கடப்பாரை (Crowbar)"]
          },
          {
            id: "pid_2",
            image: "🪓",
            question: "What curved blade tool is used to harvest paddy crops?",
            questionTa: "நெற்கதிர்களை அறுக்கப் பயன்படும் வளைந்த கருவி எது?",
            audioText: "அரிவாள்",
            hint: "Sharp curved steel blade.",
            hintTa: "கதிர் அறுக்க உதவும் கூர்மையான கருவி.",
            correctAnswer: "அரிவாள் (Sickle)",
            options: ["அரிவாள் (Sickle)", "மண்வெட்டி (Spade)", "சுத்தியல் (Hammer)", "கத்தி (Knife)"]
          }
        ]
      },
      {
        level: 2,
        title: "Village Scenery (கிராமத்துக் காட்சிகள்)",
        questions: [
          {
            id: "pid_3",
            image: "🛖",
            question: "What is this traditional eco-friendly thatched house called?",
            questionTa: "வைக்கோல் வேய்ந்த இந்த பாரம்பரிய வீட்டின் பெயர் என்ன?",
            audioText: "குடில்",
            hint: "Cool in summer, made with mud and straw.",
            hintTa: "கிராமத்து எளிய மற்றும் குளிர்ந்த வீடு.",
            correctAnswer: "குடில் / குடிசை (Thatched Hut)",
            options: ["குடில் / குடிசை (Thatched Hut)", "அரண்மனை (Palace)", "மாடி வீடு (Mansion)", "கோபுரம் (Tower)"]
          }
        ]
      },
      {
        level: 3,
        title: "Heritage Transport (பாரம்பரிய வாகனம்)",
        questions: [
          {
            id: "pid_4",
            image: "🛞",
            question: "What is the wooden cart pulled by bulls called?",
            questionTa: "மாடுகள் இழுத்துச் செல்லும் பாரம்பரிய மர வண்டியின் பெயர் என்ன?",
            audioText: "மாட்டு வண்டி",
            hint: "Zero pollution, traditional village transport.",
            hintTa: "இரட்டை மாடுகள் பூட்டிய அழகிய வண்டி.",
            correctAnswer: "மாட்டு வண்டி (Bullock Cart)",
            options: ["மாட்டு வண்டி (Bullock Cart)", "குதிரை வண்டி (Chariot)", "மிதிவண்டி (Bicycle)", "கைவண்டி (Hand Cart)"]
          }
        ]
      },
      {
        level: 4,
        title: "Traditional Mill (செக்கு)",
        questions: [
          {
            id: "pid_5",
            image: "🪵",
            question: "What is the traditional cold-pressed oil mill made of wood called?",
            questionTa: "மரத்தால் செய்யப்பட்டு தூய எண்ணெய் பிழியும் இயந்திரம் எது?",
            audioText: "மரச்செக்கு",
            hint: "Used to extract sesame and groundnut oil naturally.",
            hintTa: "நாட்டு மாடுகள் சுற்றி வந்து எண்ணெய் ஆட்டும் கருவி.",
            correctAnswer: "மரச்செக்கு (Wood Cold-Press Mill)",
            options: ["மரச்செக்கு (Wood Cold-Press Mill)", "ஆட்டுக்கல் (Grinding Stone)", "உரல் (Mortar)", "ஏற்றம் (Well Pulley)"]
          }
        ]
      },
      {
        level: 5,
        title: "Scarecrow (சோளக்கொல்லை பொம்மை)",
        questions: [
          {
            id: "pid_6",
            image: "🎎",
            question: "What is placed in fields to protect crops from birds?",
            questionTa: "பறவைகளிடமிருந்து பயிர்களைக் காக்க வயலில் வைக்கப்படும் பொம்மை எது?",
            audioText: "சோளக்கொல்லை பொம்மை",
            hint: "Dressed in clothes to scare crows away.",
            hintTa: "பறவைகளை விரட்ட வைக்கப்படும் உருவம்.",
            correctAnswer: "சோளக்கொல்லை பொம்மை (Scarecrow)",
            options: ["சோளக்கொல்லை பொம்மை (Scarecrow)", "காவல் நாய் (Guard Dog)", "வேலி (Fence)", "வலை (Net)"]
          }
        ]
      }
    ]
  },
  {
    id: "marutham_memory",
    sectionId: "marutham",
    title: "Memory Matching",
    titleTa: "நினைவாற்றல் ஜோடிப் பொருத்தம்",
    description: "Flip cards and match pairs of Marutham crops and animals before time runs out.",
    type: "memory_cards",
    icon: "🧠",
    levels: [
      {
        level: 1,
        title: "4 Pairs: Warm Up (4 ஜோடிகள்)",
        cards: [
          { id: "m1", label: "நெல்", labelEn: "Paddy", icon: "🌾" },
          { id: "m2", label: "கரும்பு", labelEn: "Sugarcane", icon: "🎋" },
          { id: "m3", label: "பசு", labelEn: "Cow", icon: "🐄" },
          { id: "m4", label: "மயில்", labelEn: "Peacock", icon: "🦚" }
        ]
      },
      {
        level: 2,
        title: "6 Pairs: Village Garden (6 ஜோடிகள்)",
        cards: [
          { id: "m5", label: "மாம்பழம்", labelEn: "Mango", icon: "🥭" },
          { id: "m6", label: "வாழைப்பழம்", labelEn: "Banana", icon: "🍌" },
          { id: "m7", label: "காளை", labelEn: "Bull", icon: "🐂" },
          { id: "m8", label: "சேவல்", labelEn: "Rooster", icon: "🐓" },
          { id: "m9", label: "தக்காளி", labelEn: "Tomato", icon: "🍅" },
          { id: "m10", label: "மஞ்சள்", labelEn: "Turmeric", icon: "🟡" }
        ]
      },
      {
        level: 3,
        title: "6 Pairs: Farm Nature (இயற்கைத் தோட்டம்)",
        cards: [
          { id: "m11", label: "பலாப்பழம்", labelEn: "Jackfruit", icon: "🍈" },
          { id: "m12", label: "பருத்தி", labelEn: "Cotton", icon: "☁️" },
          { id: "m13", label: "வாத்து", labelEn: "Duck", icon: "🦆" },
          { id: "m14", label: "குதிரை", labelEn: "Horse", icon: "🐎" },
          { id: "m15", label: "இஞ்சி", labelEn: "Ginger", icon: "🫚" },
          { id: "m16", label: "கத்தரிக்காய்", labelEn: "Brinjal", icon: "🍆" }
        ]
      },
      {
        level: 4,
        title: "8 Pairs: Advanced Field Memory (8 ஜோடிகள்)",
        cards: [
          { id: "m17", label: "கொக்கு", labelEn: "Crane", icon: "🦩" },
          { id: "m18", label: "கிளி", labelEn: "Parrot", icon: "🦜" },
          { id: "m19", label: "தவளை", labelEn: "Frog", icon: "🐸" },
          { id: "m20", label: "ஆமை", labelEn: "Turtle", icon: "🐢" },
          { id: "m21", label: "வேர்க்கடலை", labelEn: "Groundnut", icon: "🥜" },
          { id: "m22", label: "பனை மரம்", labelEn: "Palm Tree", icon: "🌴" },
          { id: "m23", label: "தேனீ", labelEn: "Bee", icon: "🐝" },
          { id: "m24", label: "நத்தை", labelEn: "Snail", icon: "🐌" }
        ]
      },
      {
        level: 5,
        title: "8 Pairs: Marutham Mastermind (மருத மேதை)",
        cards: [
          { id: "m25", label: "கேழ்வரகு", labelEn: "Ragi", icon: "🥣" },
          { id: "m26", label: "திணை", labelEn: "Millet", icon: "🌾" },
          { id: "m27", label: "முருங்கை", labelEn: "Drumstick", icon: "🎋" },
          { id: "m28", label: "மாதுளை", labelEn: "Pomegranate", icon: "🍎" },
          { id: "m29", label: "மண்வெட்டி", labelEn: "Spade", icon: "⛏️" },
          { id: "m30", label: "அரிவாள்", labelEn: "Sickle", icon: "🪓" },
          { id: "m31", label: "மாட்டு வண்டி", labelEn: "Bullock Cart", icon: "🛞" },
          { id: "m32", label: "குடில்", labelEn: "Thatched Hut", icon: "🛖" }
        ]
      }
    ]
  }
];
