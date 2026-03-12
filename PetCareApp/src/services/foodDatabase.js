import { foods } from '../data/foods';
import { dietPlans } from '../data/dietPlans';

export const getFoodsByPetType = (petType) => {
  return foods[petType] || foods.other;
};

export const searchFoods = (query, petType) => {
  const petFoods = getFoodsByPetType(petType);
  const q = query.toLowerCase().trim();
  if (!q) return petFoods;
  return petFoods.filter(
    (f) =>
      f.name.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q) ||
      f.description.toLowerCase().includes(q)
  );
};

export const getFoodsByCategory = (category, petType) => {
  const petFoods = getFoodsByPetType(petType);
  if (!category || category === 'all') return petFoods;
  return petFoods.filter((f) => f.category === category);
};

export const getFoodsBySafety = (safety, petType) => {
  const petFoods = getFoodsByPetType(petType);
  if (!safety || safety === 'all') return petFoods;
  return petFoods.filter((f) => f.safety === safety);
};

export const getFoodById = (id, petType) => {
  const petFoods = getFoodsByPetType(petType);
  return petFoods.find((f) => f.id === id);
};

export const getDietPlan = (petType, age) => {
  const plans = dietPlans[petType] || dietPlans.other;

  if (petType === 'dog') {
    if (age < 1) return plans.find((p) => p.stage === 'Puppy');
    if (age < 7) return plans.find((p) => p.stage === 'Adult');
    return plans.find((p) => p.stage === 'Senior');
  }

  if (petType === 'cat') {
    if (age < 1) return plans.find((p) => p.stage === 'Kitten');
    if (age < 7) return plans.find((p) => p.stage === 'Adult');
    return plans.find((p) => p.stage === 'Senior');
  }

  return plans[0]; // bird and other have single general plan
};

export const getCategories = (petType) => {
  const petFoods = getFoodsByPetType(petType);
  const cats = [...new Set(petFoods.map((f) => f.category))];
  return ['all', ...cats];
};
