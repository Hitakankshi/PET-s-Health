export const validatePetForm = (data) => {
  const errors = {};

  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'Pet name is required';
  }

  if (!data.type) {
    errors.type = 'Pet type is required';
  }

  if (data.age !== undefined && data.age !== '') {
    const age = parseFloat(data.age);
    if (isNaN(age) || age < 0 || age > 50) {
      errors.age = 'Age must be between 0 and 50';
    }
  }

  if (data.weight !== undefined && data.weight !== '') {
    const weight = parseFloat(data.weight);
    if (isNaN(weight) || weight <= 0 || weight > 200) {
      errors.weight = 'Weight must be between 0 and 200 kg';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateReminderForm = (data) => {
  const errors = {};

  if (!data.petId) {
    errors.petId = 'Please select a pet';
  }

  if (!data.title || data.title.trim().length === 0) {
    errors.title = 'Title is required';
  }

  if (!data.dateTime) {
    errors.dateTime = 'Date and time are required';
  } else if (new Date(data.dateTime) <= new Date()) {
    errors.dateTime = 'Date must be in the future';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateEmergencyContact = (data) => {
  const errors = {};

  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'Name is required';
  }

  if (!data.phone || data.phone.trim().length === 0) {
    errors.phone = 'Phone number is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
