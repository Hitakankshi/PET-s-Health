export const STORAGE_KEYS = {
  PETS: '@petcare_pets',
  REMINDERS: '@petcare_reminders',
  ACTIVE_PET_ID: '@petcare_active_pet',
  EMERGENCY_CONTACTS: '@petcare_emergency_contacts',
  SCAN_HISTORY: '@petcare_scan_history',
};

export const PET_TYPES = ['dog', 'cat', 'bird', 'other'];

export const REMINDER_TYPES = [
  { value: 'vaccination', label: 'Vaccination', icon: 'medkit-outline' },
  { value: 'medicine', label: 'Medicine', icon: 'medical-outline' },
  { value: 'feeding', label: 'Feeding', icon: 'restaurant-outline' },
  { value: 'vet_checkup', label: 'Vet Checkup', icon: 'fitness-outline' },
  { value: 'grooming', label: 'Grooming', icon: 'cut-outline' },
  { value: 'other', label: 'Other', icon: 'ellipsis-horizontal-outline' },
];

export const SEVERITY_LEVELS = {
  low: { label: 'Low', color: '#66BB6A' },
  moderate: { label: 'Moderate', color: '#FFA726' },
  high: { label: 'High', color: '#FF7043' },
  critical: { label: 'Critical', color: '#EF5350' },
};

export const FOOD_SAFETY = {
  safe: { label: 'Safe', color: '#66BB6A', icon: 'checkmark-circle' },
  caution: { label: 'Caution', color: '#FFA726', icon: 'warning' },
  unsafe: { label: 'Unsafe', color: '#EF5350', icon: 'close-circle' },
};
