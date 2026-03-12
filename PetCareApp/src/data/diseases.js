export const diseases = [
  {
    id: 'skin_infection',
    name: 'Skin Infection',
    symptoms: ['redness', 'swelling', 'itching', 'hair loss', 'scabs'],
    severity: 'moderate',
    description: 'Bacterial or fungal infection of the skin causing inflammation and discomfort.',
    suggestedActions: [
      'Clean the infected area with mild antiseptic',
      'Prevent pet from scratching or licking the area',
      'Apply veterinarian-recommended topical ointment',
      'Visit a veterinarian if swelling increases or spreads',
      'Keep the area dry and clean'
    ],
    relatedVetSpecialty: 'dermatology',
    urgency: 'Schedule vet visit within 2-3 days'
  },
  {
    id: 'eye_infection',
    name: 'Eye Infection',
    symptoms: ['redness', 'discharge', 'swelling', 'squinting', 'cloudiness'],
    severity: 'high',
    description: 'Infection or inflammation of the eye that can affect vision if untreated.',
    suggestedActions: [
      'Gently clean discharge with damp cotton ball',
      'Prevent pet from scratching the eye',
      'Use prescribed eye drops if available',
      'Visit veterinarian immediately',
      'Keep environment clean and dust-free'
    ],
    relatedVetSpecialty: 'ophthalmology',
    urgency: 'Visit vet within 24 hours'
  },
  {
    id: 'ear_infection',
    name: 'Ear Infection',
    symptoms: ['head shaking', 'ear scratching', 'discharge', 'odor', 'redness'],
    severity: 'moderate',
    description: 'Infection of the ear canal, common in dogs with floppy ears.',
    suggestedActions: [
      'Clean outer ear gently with vet-approved solution',
      'Do not insert anything into ear canal',
      'Keep ears dry',
      'Visit veterinarian for proper diagnosis',
      'Follow prescribed medication regimen'
    ],
    relatedVetSpecialty: 'general',
    urgency: 'Schedule vet visit within 2-3 days'
  },
  {
    id: 'wound_injury',
    name: 'Wound or Injury',
    symptoms: ['bleeding', 'swelling', 'limping', 'pain', 'open cut'],
    severity: 'high',
    description: 'Physical injury ranging from minor cuts to serious wounds.',
    suggestedActions: [
      'Apply gentle pressure to stop bleeding',
      'Clean wound with clean water',
      'Apply antiseptic if available',
      'Cover with clean bandage',
      'Visit vet immediately for deep wounds'
    ],
    relatedVetSpecialty: 'emergency',
    urgency: 'Immediate vet visit for deep wounds'
  },
  {
    id: 'parasites_external',
    name: 'External Parasites',
    symptoms: ['excessive scratching', 'visible insects', 'hair loss', 'skin irritation', 'restlessness'],
    severity: 'moderate',
    description: 'Fleas, ticks, or mites causing skin irritation and discomfort.',
    suggestedActions: [
      'Use vet-approved flea/tick treatment',
      'Comb pet with fine-tooth flea comb',
      'Wash bedding in hot water',
      'Treat home environment if infestation',
      'Schedule vet visit for severe cases'
    ],
    relatedVetSpecialty: 'general',
    urgency: 'Schedule vet visit within 1 week'
  },
  {
    id: 'hot_spot',
    name: 'Hot Spot (Acute Moist Dermatitis)',
    symptoms: ['red moist patch', 'hair loss', 'constant licking', 'swelling', 'pain'],
    severity: 'moderate',
    description: 'Localized area of skin inflammation and infection caused by excessive licking or scratching.',
    suggestedActions: [
      'Prevent pet from licking the area (use cone if needed)',
      'Clean with mild antiseptic',
      'Keep area dry',
      'Apply topical antibiotic if available',
      'Visit vet if not improving in 24 hours'
    ],
    relatedVetSpecialty: 'dermatology',
    urgency: 'Schedule vet visit within 2-3 days'
  },
  {
    id: 'allergic_reaction',
    name: 'Allergic Reaction',
    symptoms: ['hives', 'swelling', 'redness', 'itching', 'difficulty breathing'],
    severity: 'critical',
    description: 'Immune system response to allergens that can range from mild to life-threatening.',
    suggestedActions: [
      'Remove suspected allergen if identified',
      'Apply cool compress to affected areas',
      'Give antihistamine if vet previously recommended',
      'EMERGENCY: Visit vet immediately if breathing difficulty',
      'Monitor for worsening symptoms'
    ],
    relatedVetSpecialty: 'emergency',
    urgency: 'Immediate vet visit if severe'
  },
  {
    id: 'dental_issues',
    name: 'Dental or Gum Problems',
    symptoms: ['bad breath', 'red gums', 'drooling', 'difficulty eating', 'pawing at mouth'],
    severity: 'moderate',
    description: 'Oral health issues including gingivitis, tooth decay, or gum disease.',
    suggestedActions: [
      'Check mouth for foreign objects',
      'Offer soft food temporarily',
      'Do not give human pain medication',
      'Schedule dental checkup with vet',
      'Begin regular teeth brushing routine'
    ],
    relatedVetSpecialty: 'dental',
    urgency: 'Schedule vet visit within 1 week'
  },
  {
    id: 'abscess',
    name: 'Abscess',
    symptoms: ['swollen lump', 'pain', 'fever', 'lethargy', 'pus drainage'],
    severity: 'high',
    description: 'Localized collection of pus caused by bacterial infection, often from bites or wounds.',
    suggestedActions: [
      'Do not attempt to drain at home',
      'Keep area clean and dry',
      'Prevent pet from licking/scratching',
      'Visit veterinarian immediately',
      'May require surgical drainage and antibiotics'
    ],
    relatedVetSpecialty: 'general',
    urgency: 'Visit vet within 24 hours'
  },
  {
    id: 'mange',
    name: 'Mange',
    symptoms: ['intense itching', 'hair loss', 'scaly skin', 'crusty patches', 'skin thickening'],
    severity: 'moderate',
    description: 'Skin disease caused by microscopic mites burrowing into the skin.',
    suggestedActions: [
      'Isolate pet from other animals',
      'Visit vet for proper diagnosis (skin scrape)',
      'Follow prescribed medication strictly',
      'Wash all bedding and toys',
      'Treat all pets in household if recommended'
    ],
    relatedVetSpecialty: 'dermatology',
    urgency: 'Schedule vet visit within 2-3 days'
  }
];

export const getDiseaseById = (id) => {
  return diseases.find(disease => disease.id === id);
};

export const getDiseasesBySymptoms = (symptoms) => {
  return diseases.filter(disease => 
    disease.symptoms.some(symptom => 
      symptoms.includes(symptom)
    )
  );
};

export const getDiseasesBySeverity = (severity) => {
  return diseases.filter(disease => disease.severity === severity);
};
