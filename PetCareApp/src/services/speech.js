import * as Speech from 'expo-speech';

// Text-to-Speech Service
export const speak = async (text, options = {}) => {
  try {
    await Speech.speak(text, {
      language: 'en-US',
      pitch: 1.0,
      rate: 1.0,
      onStart: () => {
        console.log('Speech started');
      },
      onDone: () => {
        console.log('Speech done');
      },
      onError: (error) => {
        console.error('Speech error:', error);
      },
      ...options,
    });
  } catch (err) {
    console.error('Speak error:', err);
  }
};

// Stop speaking
export const stop = async () => {
  try {
    await Speech.stop();
  } catch (err) {
    console.error('Stop error:', err);
  }
};

// Check if speaking
export const isSpeaking = async () => {
  try {
    return await Speech.isSpeakingAsync();
  } catch (err) {
    console.error('IsSpeaking error:', err);
    return false;
  }
};

// Speak disease scan results
export const speakScanResults = (results) => {
  if (!results || results.length === 0) {
    speak('No health issues detected in this scan. However, if you notice any concerning symptoms, please consult a veterinarian.');
    return;
  }

  let message = `Found ${results.length} potential issue${results.length > 1 ? 's' : ''}. `;
  
  results.forEach((result, index) => {
    message += `${index + 1}. ${result.disease.name}. `;
    message += `Confidence level: ${result.confidence} percent. `;
    message += `${result.disease.severity} severity. `;
    
    if (index < results.length - 1) {
      message += 'Next issue: ';
    }
  });

  speak(message);
};

// Speak food information
export const speakFoodInfo = (food, type) => {
  if (type === 'safe') {
    speak(`${food.name} is safe for your pet. Benefits include: ${food.benefits.join(', ')}. Serving suggestion: ${food.serving}`);
  } else {
    speak(`Warning! ${food.name} is toxic to your pet. It can cause ${food.danger}. Symptoms include: ${food.symptoms.join(', ')}. If ingested, contact your vet immediately.`);
  }
};

// Speak emergency instructions
export const speakEmergencyInstructions = () => {
  const message = 'This is an emergency situation. Please call your nearest emergency veterinary clinic immediately or go to the closest animal hospital. Do not delay seeking professional help.';
  speak(message);
};

// Speak first aid instructions
export const speakFirstAid = (instructions) => {
  const message = `First aid steps: ${instructions.join('. ')}. Remember, these are temporary measures. Always consult a veterinarian for proper treatment.`;
  speak(message);
};

// Announce navigation
export const announceNavigation = (destination) => {
  speak(`Navigating to ${destination}`);
};

// Cancel all speech
export const cancelAllSpeech = async () => {
  try {
    await Speech.stop();
  } catch (err) {
    console.error('Cancel error:', err);
  }
};

// Get available voices
export const getVoices = async () => {
  try {
    return await Speech.getAvailableVoicesAsync();
  } catch (err) {
    console.error('GetVoices error:', err);
    return [];
  }
};

// Set voice parameters
export const setVoiceParameters = (pitch, rate) => {
  // Note: expo-speech doesn't support changing voice parameters dynamically
  // This would need to be implemented in future versions
  console.log('Pitch:', pitch, 'Rate:', rate);
};

// Quick phrases for common scenarios
export const quickPhrases = {
  welcome: 'Welcome to Pet Care App. How can I help you today?',
  scanning: 'Analyzing image with AI. Please wait...',
  noIssues: 'Good news! No health issues detected.',
  issuesFound: 'Potential health issues detected. Please review the results carefully.',
  emergencyFound: 'Emergency situation detected. Immediate veterinary attention required.',
  foodSafe: 'This food is safe for your pet.',
  foodToxic: 'Warning! This food is toxic to your pet.',
  vetContacted: 'Opening phone dialer to contact veterinarian.',
  directionsOpened: 'Opening maps for directions to veterinary clinic.',
};
