import { diseases } from '../data/diseases';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getRandomItems = (arr, count) => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

const getRandomInRange = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const severityOrder = ['low', 'moderate', 'high', 'critical'];

export const analyzeImage = async (imageUri, petType = 'dog') => {
  // Simulate AI processing time (2-4 seconds)
  const processingTime = getRandomInRange(2000, 4000);
  await delay(processingTime);

  // 15% chance of returning healthy
  if (Math.random() < 0.15) {
    return {
      isHealthy: true,
      conditions: [],
      message: 'No issues detected - your pet looks healthy!',
    };
  }

  // Filter diseases relevant to this pet type
  const relevantDiseases = diseases.filter(
    (d) => d.commonIn.includes(petType) || d.commonIn.includes('other')
  );

  // Pick 1-3 random conditions
  const numConditions = getRandomInRange(1, Math.min(3, relevantDiseases.length));
  const selectedDiseases = getRandomItems(relevantDiseases, numConditions);

  const conditions = selectedDiseases.map((disease) => {
    const severityIdx = getRandomInRange(0, disease.severityRange.length - 1);
    const severity = disease.severityRange[severityIdx];
    const descIdx = getRandomInRange(0, disease.descriptions.length - 1);
    const confidence = getRandomInRange(60, 98);

    return {
      name: disease.name,
      severity,
      confidence,
      description: disease.descriptions[descIdx],
      suggestedActions: disease.suggestedActions,
      requiresVet: disease.requiresVet,
      category: disease.category,
    };
  });

  // Sort by severity (most severe first)
  conditions.sort(
    (a, b) => severityOrder.indexOf(b.severity) - severityOrder.indexOf(a.severity)
  );

  return {
    isHealthy: false,
    conditions,
    message: `${conditions.length} potential condition${conditions.length > 1 ? 's' : ''} detected`,
  };
};
