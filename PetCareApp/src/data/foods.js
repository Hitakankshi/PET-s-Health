export const foodDatabase = {
  safeFoods: {
    dog: [
      {
        name: 'Chicken',
        benefits: ['High-quality protein', 'Essential amino acids', 'Supports muscle health'],
        serving: 'Cooked, boneless, skinless',
        notes: 'Remove all bones to prevent choking',
        calories: '165 per 100g'
      },
      {
        name: 'Rice',
        benefits: ['Easy to digest', 'Good for upset stomach', 'Energy source'],
        serving: 'Cooked plain, white or brown',
        notes: 'Good for dogs with digestive issues',
        calories: '130 per 100g'
      },
      {
        name: 'Pumpkin',
        benefits: ['High fiber', 'Aids digestion', 'Rich in vitamins'],
        serving: 'Pureed, plain, no spices',
        notes: 'Canned or cooked fresh, no sugar added',
        calories: '26 per 100g'
      },
      {
        name: 'Carrots',
        benefits: ['Low calorie', 'Vitamin A', 'Dental health'],
        serving: 'Raw or cooked, cut into pieces',
        notes: 'Good low-calorie treat option',
        calories: '41 per 100g'
      },
      {
        name: 'Blueberries',
        benefits: ['Antioxidants', 'Vitamin C', 'Fiber'],
        serving: 'Fresh or frozen, a few at a time',
        notes: 'Great low-calorie treat',
        calories: '57 per 100g'
      },
      {
        name: 'Sweet Potato',
        benefits: ['Fiber', 'Vitamin A', 'Potassium'],
        serving: 'Cooked, plain, no seasoning',
        notes: 'Remove skin, cook thoroughly',
        calories: '86 per 100g'
      },
      {
        name: 'Green Beans',
        benefits: ['Low calorie', 'Fiber', 'Vitamins'],
        serving: 'Fresh, frozen, or canned (no salt)',
        notes: 'Good filler for overweight dogs',
        calories: '31 per 100g'
      },
      {
        name: 'Salmon',
        benefits: ['Omega-3 fatty acids', 'Protein', 'Healthy skin and coat'],
        serving: 'Cooked, boneless, no seasoning',
        notes: 'Fully cook to avoid parasites',
        calories: '208 per 100g'
      },
      {
        name: 'Apples',
        benefits: ['Vitamins A & C', 'Fiber', 'Low fat'],
        serving: 'Sliced, no seeds or core',
        notes: 'Remove all seeds - they contain cyanide',
        calories: '52 per 100g'
      },
      {
        name: 'Eggs',
        benefits: ['Complete protein', 'Riboflavin', 'Selenium'],
        serving: 'Cooked (scrambled or boiled)',
        notes: 'Cook thoroughly, no raw eggs',
        calories: '155 per 100g'
      }
    ],
    cat: [
      {
        name: 'Cooked Chicken',
        benefits: ['High protein', 'Essential amino acids'],
        serving: 'Plain, boneless, skinless',
        notes: 'No seasoning or spices',
        calories: '165 per 100g'
      },
      {
        name: 'Salmon',
        benefits: ['Omega-3 fatty acids', 'Protein'],
        serving: 'Cooked, plain, boneless',
        notes: 'Fully cooked only',
        calories: '208 per 100g'
      },
      {
        name: 'Pumpkin',
        benefits: ['Fiber', 'Aids digestion'],
        serving: 'Plain pureed, small amount',
        notes: 'Good for hairball control',
        calories: '26 per 100g'
      },
      {
        name: 'Cooked Eggs',
        benefits: ['Protein', 'Taurine'],
        serving: 'Scrambled or boiled, plain',
        notes: 'Fully cooked only',
        calories: '155 per 100g'
      },
      {
        name: 'Blueberries',
        benefits: ['Antioxidants', 'Low calorie'],
        serving: 'A few berries at a time',
        notes: 'Good occasional treat',
        calories: '57 per 100g'
      }
    ],
    bird: [
      {
        name: 'Apples',
        benefits: ['Vitamins', 'Fiber'],
        serving: 'Small pieces, no seeds',
        notes: 'Remove all seeds',
        calories: '52 per 100g'
      },
      {
        name: 'Carrots',
        benefits: ['Vitamin A', 'Crunch texture'],
        serving: 'Shredded or small pieces',
        notes: 'Good for beak health',
        calories: '41 per 100g'
      },
      {
        name: 'Leafy Greens',
        benefits: ['Vitamins', 'Minerals'],
        serving: 'Small amounts of spinach, kale',
        notes: 'Wash thoroughly',
        calories: '23 per 100g'
      },
      {
        name: 'Cooked Brown Rice',
        benefits: ['Energy', 'Fiber'],
        serving: 'Small amount mixed with food',
        notes: 'Plain, no salt or seasoning',
        calories: '111 per 100g'
      }
    ]
  },
  toxicFoods: {
    dog: [
      {
        name: 'Chocolate',
        danger: 'Theobromine and caffeine poisoning',
        symptoms: ['Vomiting', 'Diarrhea', 'Seizures', 'Rapid heart rate', 'Death'],
        severity: 'Critical',
        notes: 'Dark chocolate and baking chocolate most dangerous',
        action: 'Contact vet immediately if ingested'
      },
      {
        name: 'Onions & Garlic',
        danger: 'Hemolytic anemia - destroys red blood cells',
        symptoms: ['Weakness', 'Pale gums', 'Vomiting', 'Elevated heart rate', 'Collapse'],
        severity: 'High',
        notes: 'All forms dangerous: raw, cooked, powdered, dehydrated',
        action: 'Seek veterinary care immediately'
      },
      {
        name: 'Grapes & Raisins',
        danger: 'Kidney failure',
        symptoms: ['Vomiting', 'Lethargy', 'Loss of appetite', 'Kidney failure', 'Death'],
        severity: 'Critical',
        notes: 'Even small amounts can be toxic',
        action: 'Emergency vet visit immediately'
      },
      {
        name: 'Xylitol',
        danger: 'Rapid insulin release, hypoglycemia, liver failure',
        symptoms: ['Vomiting', 'Loss of coordination', 'Seizures', 'Liver failure', 'Death'],
        severity: 'Critical',
        notes: 'Found in sugar-free gum, candy, baked goods, toothpaste',
        action: 'EMERGENCY - Vet immediately'
      },
      {
        name: 'Avocado',
        danger: 'Persin toxicity',
        symptoms: ['Vomiting', 'Diarrhea', 'Difficulty breathing', 'Fluid buildup'],
        severity: 'Moderate to High',
        notes: 'All parts including pit, skin, and plant',
        action: 'Monitor closely, contact vet'
      },
      {
        name: 'Macadamia Nuts',
        danger: 'Toxic compound (unknown)',
        symptoms: ['Weakness', 'Depression', 'Vomiting', 'Tremors', 'Hyperthermia'],
        severity: 'Moderate',
        notes: 'Usually not fatal but very uncomfortable',
        action: 'Contact vet for monitoring'
      },
      {
        name: 'Alcohol',
        danger: 'Ethanol poisoning',
        symptoms: ['Vomiting', 'Disorientation', 'Coma', 'Seizures', 'Death'],
        severity: 'Critical',
        notes: 'Even small amounts dangerous',
        action: 'Emergency vet immediately'
      },
      {
        name: 'Caffeine',
        danger: 'Stimulant toxicity',
        symptoms: ['Restlessness', 'Rapid breathing', 'Heart palpitations', 'Muscle tremors', 'Seizures'],
        severity: 'High',
        notes: 'Coffee, tea, energy drinks, some medications',
        action: 'Contact vet immediately'
      },
      {
        name: 'Bones (Cooked)',
        danger: 'Splintering, choking, internal injuries',
        symptoms: ['Choking', 'Internal bleeding', 'Blockage', 'Mouth injuries'],
        severity: 'High',
        notes: 'Cooked bones splinter easily',
        action: 'Never feed cooked bones'
      },
      {
        name: 'Raw Dough with Yeast',
        danger: 'Ethanol production, stomach expansion',
        symptoms: ['Bloating', 'Disorientation', 'Seizures', 'Alcohol poisoning'],
        severity: 'Critical',
        notes: 'Dough expands in warm stomach',
        action: 'Emergency vet immediately'
      }
    ],
    cat: [
      {
        name: 'Onions & Garlic',
        danger: 'Hemolytic anemia',
        symptoms: ['Weakness', 'Pale gums', 'Vomiting', 'Elevated heart rate'],
        severity: 'High',
        notes: 'All forms dangerous',
        action: 'Seek veterinary care'
      },
      {
        name: 'Chocolate',
        danger: 'Theobromine poisoning',
        symptoms: ['Vomiting', 'Diarrhea', 'Seizures', 'Rapid heart rate'],
        severity: 'Critical',
        notes: 'More sensitive than dogs',
        action: 'Contact vet immediately'
      },
      {
        name: 'Grapes & Raisins',
        danger: 'Kidney failure',
        symptoms: ['Vomiting', 'Lethargy', 'Loss of appetite'],
        severity: 'Critical',
        notes: 'Highly toxic to cats',
        action: 'Emergency vet visit'
      },
      {
        name: 'Raw Fish',
        danger: 'Thiamine deficiency, parasites',
        symptoms: ['Neurological issues', 'Digestive problems'],
        severity: 'Moderate',
        notes: 'Cook fish thoroughly',
        action: 'Avoid feeding raw fish'
      },
      {
        name: 'Milk & Dairy',
        danger: 'Lactose intolerance',
        symptoms: ['Diarrhea', 'Stomach upset', 'Gas'],
        severity: 'Low to Moderate',
        notes: 'Most cats are lactose intolerant',
        action: 'Avoid dairy products'
      }
    ],
    bird: [
      {
        name: 'Avocado',
        danger: 'Persin toxicity - highly toxic to birds',
        symptoms: ['Respiratory distress', 'Weakness', 'Sudden death'],
        severity: 'Critical',
        notes: 'All parts toxic to birds',
        action: 'Never feed avocado to birds'
      },
      {
        name: 'Chocolate',
        danger: 'Theobromine and caffeine',
        symptoms: ['Vomiting', 'Diarrhea', 'Seizures', 'Death'],
        severity: 'Critical',
        notes: 'Highly toxic to birds',
        action: 'Emergency vet immediately'
      },
      {
        name: 'Caffeine',
        danger: 'Cardiac stimulation',
        symptoms: ['Hyperactivity', 'Cardiac arrhythmia', 'Death'],
        severity: 'Critical',
        notes: 'Coffee, tea, soda all dangerous',
        action: 'Emergency vet immediately'
      },
      {
        name: 'Onions & Garlic',
        danger: 'Hemolytic anemia',
        symptoms: ['Weakness', 'Lethargy', 'Breathing difficulty'],
        severity: 'High',
        notes: 'All forms dangerous',
        action: 'Contact vet immediately'
      },
      {
        name: 'Salt',
        danger: 'Electrolyte imbalance',
        symptoms: ['Excessive thirst', 'Kidney damage', 'Neurological issues'],
        severity: 'High',
        notes: 'Birds very sensitive to salt',
        action: 'Avoid all salty foods'
      }
    ]
  }
};

export const getSafeFoods = (petType) => {
  return foodDatabase.safeFoods[petType] || [];
};

export const getToxicFoods = (petType) => {
  return foodDatabase.toxicFoods[petType] || [];
};

export const searchFoods = (query, petType) => {
  const safe = foodDatabase.safeFoods[petType] || [];
  const toxic = foodDatabase.toxicFoods[petType] || [];
  const allFoods = [
    ...safe.map(f => ({ ...f, type: 'safe' })),
    ...toxic.map(f => ({ ...f, type: 'toxic' }))
  ];
  
  return allFoods.filter(food => 
    food.name.toLowerCase().includes(query.toLowerCase())
  );
};

export const isFoodSafe = (foodName, petType) => {
  const safe = foodDatabase.safeFoods[petType] || [];
  const toxic = foodDatabase.toxicFoods[petType] || [];
  
  const isSafe = safe.some(f => f.name.toLowerCase() === foodName.toLowerCase());
  const isToxic = toxic.some(f => f.name.toLowerCase() === foodName.toLowerCase());
  
  if (isToxic) return 'toxic';
  if (isSafe) return 'safe';
  return 'unknown';
};
