export interface Diagnosis {
  condition: string;
  category: string;
  priority: 'critical' | 'high' | 'moderate' | 'low';
}

export interface PatientInfo {
  age?: string;
  gender?: string;
  duration?: string;
}

export interface AnalysisResult {
  differentialDiagnoses: Diagnosis[];
  criticalSteps: string[];
  riskLevel: 'high' | 'medium' | 'low';
  patientInfo?: PatientInfo;
  warnings?: string[];
}

interface SymptomPatterns {
  cardiac: string[];
  neurological: string[];
  respiratory: string[];
  metabolic: string[];
  trauma: string[];
  infectious: string[];
}

const symptomKeywords: SymptomPatterns = {
  cardiac: [
    'chest pain', 'chest pressure', 'chest tightness', 'cardiac', 'heart',
    'angina', 'palpitations', 'irregular heartbeat', 'mi', 'myocardial',
    'crushing pain', 'radiating pain', 'jaw pain', 'left arm pain'
  ],
  neurological: [
    'dizzy', 'dizziness', 'vertigo', 'stroke', 'weakness', 'numbness',
    'confusion', 'disoriented', 'slurred speech', 'facial droop',
    'paralysis', 'seizure', 'headache', 'vision changes', 'altered mental status'
  ],
  respiratory: [
    'shortness of breath', 'breathless', 'dyspnea', 'wheezing', 'asthma',
    'cough', 'chest tightness', 'difficulty breathing', 'sob', 'respiratory',
    'choking', 'gasping', 'cyanosis', 'blue lips', 'shallow breathing'
  ],
  metabolic: [
    'sweating', 'diaphoresis', 'pale', 'clammy', 'blood sugar', 'diabetic',
    'hypoglycemia', 'hyperglycemia', 'nausea', 'vomiting', 'dehydrated',
    'thirsty', 'weak', 'fatigue', 'shaking', 'tremors'
  ],
  trauma: [
    'fall', 'fell', 'injury', 'trauma', 'accident', 'bleeding', 'fracture',
    'hit', 'struck', 'collision', 'wound', 'laceration', 'contusion'
  ],
  infectious: [
    'fever', 'temperature', 'hot', 'chills', 'infection', 'sepsis',
    'rash', 'swelling', 'red', 'warm to touch', 'discharge'
  ]
};

function extractPatientInfo(notes: string): PatientInfo {
  const info: PatientInfo = {};

  const ageMatch = notes.match(/(\d+)[\s-]*(year|yr|y\.o\.|yo)/i);
  if (ageMatch) {
    info.age = `${ageMatch[1]} years`;
  }

  const genderMatch = notes.match(/\b(male|female|man|woman|boy|girl|m|f)\b/i);
  if (genderMatch) {
    const gender = genderMatch[1].toLowerCase();
    if (['male', 'man', 'boy', 'm'].includes(gender)) {
      info.gender = 'Male';
    } else if (['female', 'woman', 'girl', 'f'].includes(gender)) {
      info.gender = 'Female';
    }
  }

  const durationMatch = notes.match(/(\d+)\s*(hour|hr|minute|min|day|week)s?\s*(ago|before)?/i);
  if (durationMatch) {
    info.duration = `${durationMatch[1]} ${durationMatch[2]}${durationMatch[1] !== '1' ? 's' : ''} ago`;
  }

  return info;
}

function detectSymptoms(notes: string): string[] {
  const notesLower = notes.toLowerCase();
  const detectedSymptoms: string[] = [];

  Object.entries(symptomKeywords).forEach(([category, keywords]) => {
    const hasSymptom = keywords.some(keyword => notesLower.includes(keyword));
    if (hasSymptom) {
      detectedSymptoms.push(category);
    }
  });

  return detectedSymptoms;
}

function generateDiagnoses(symptoms: string[], age?: string): Diagnosis[] {
  const diagnoses: Diagnosis[] = [];
  const ageNum = age ? parseInt(age) : 0;

  if (symptoms.includes('cardiac')) {
    diagnoses.push({
      condition: 'Acute Myocardial Infarction (MI)',
      category: 'Cardiac',
      priority: 'critical'
    });
    diagnoses.push({
      condition: 'Unstable Angina',
      category: 'Cardiac',
      priority: 'critical'
    });
    diagnoses.push({
      condition: 'Cardiac Arrhythmia',
      category: 'Cardiac',
      priority: 'high'
    });
  }

  if (symptoms.includes('neurological')) {
    if (symptoms.includes('cardiac') || ageNum > 50) {
      diagnoses.push({
        condition: 'Acute Cerebrovascular Accident (Stroke)',
        category: 'Neurological',
        priority: 'critical'
      });
    }
    diagnoses.push({
      condition: 'Transient Ischemic Attack (TIA)',
      category: 'Neurological',
      priority: 'high'
    });
    diagnoses.push({
      condition: 'Vestibular Disorder / Vertigo',
      category: 'Neurological',
      priority: 'moderate'
    });
  }

  if (symptoms.includes('respiratory')) {
    if (symptoms.includes('cardiac')) {
      diagnoses.push({
        condition: 'Pulmonary Embolism',
        category: 'Respiratory/Cardiac',
        priority: 'critical'
      });
    }
    diagnoses.push({
      condition: 'Acute Asthma Exacerbation',
      category: 'Respiratory',
      priority: 'high'
    });
    diagnoses.push({
      condition: 'Pneumonia',
      category: 'Respiratory',
      priority: 'moderate'
    });
  }

  if (symptoms.includes('metabolic')) {
    diagnoses.push({
      condition: 'Hypoglycemia',
      category: 'Metabolic',
      priority: 'high'
    });
    diagnoses.push({
      condition: 'Dehydration / Electrolyte Imbalance',
      category: 'Metabolic',
      priority: 'moderate'
    });
  }

  if (symptoms.includes('trauma')) {
    diagnoses.push({
      condition: 'Traumatic Injury',
      category: 'Trauma',
      priority: 'high'
    });
  }

  if (symptoms.includes('infectious')) {
    if (symptoms.includes('neurological') || symptoms.includes('cardiac')) {
      diagnoses.push({
        condition: 'Sepsis',
        category: 'Infectious',
        priority: 'critical'
      });
    } else {
      diagnoses.push({
        condition: 'Systemic Infection',
        category: 'Infectious',
        priority: 'moderate'
      });
    }
  }

  if (diagnoses.length === 0) {
    diagnoses.push({
      condition: 'Undifferentiated Illness - Requires Clinical Assessment',
      category: 'General',
      priority: 'moderate'
    });
  }

  return diagnoses.sort((a, b) => {
    const priorityOrder = { critical: 0, high: 1, moderate: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
}

function generateCriticalSteps(symptoms: string[], diagnoses: Diagnosis[]): string[] {
  const steps: string[] = [];
  const hasCritical = diagnoses.some(d => d.priority === 'critical');

  if (hasCritical) {
    steps.push('Activate emergency response protocol - Call for advanced life support immediately');
  }

  if (symptoms.includes('cardiac')) {
    steps.push('Administer aspirin 325mg (if not contraindicated), obtain 12-lead ECG, provide supplemental oxygen');
    steps.push('Establish IV access, monitor vital signs continuously, prepare for rapid transport to cardiac center');
  } else if (symptoms.includes('neurological')) {
    steps.push('Perform stroke assessment (FAST protocol), check blood glucose, note exact time of symptom onset');
    steps.push('Maintain airway, monitor vitals every 5 minutes, prepare for immediate transport to stroke center');
  } else if (symptoms.includes('respiratory')) {
    steps.push('Assess airway-breathing-circulation (ABC), check pulse oximetry, administer oxygen to maintain SpO2 >94%');
    steps.push('Position patient upright, consider bronchodilator if wheezing present, prepare for assisted ventilation if needed');
  } else if (symptoms.includes('trauma')) {
    steps.push('Control any external bleeding, assess for spinal injury, immobilize as needed');
    steps.push('Check circulation-sensation-movement in all extremities, monitor for shock, rapid transport');
  } else {
    steps.push('Complete primary survey (ABCDE), obtain full vital signs including temperature and blood glucose');
    steps.push('Take detailed history (SAMPLE), perform focused physical examination, monitor patient status');
  }

  if (symptoms.includes('metabolic')) {
    if (!steps.some(s => s.includes('blood glucose'))) {
      steps.push('Check blood glucose level immediately, prepare glucose/dextrose if hypoglycemic (<70 mg/dL)');
    }
  }

  steps.push('Document all findings, interventions, and times; maintain continuous communication with receiving facility');

  return steps.slice(0, 5);
}

function assessRiskLevel(diagnoses: Diagnosis[], age?: string): 'high' | 'medium' | 'low' {
  const hasCritical = diagnoses.some(d => d.priority === 'critical');
  const hasMultipleHigh = diagnoses.filter(d => d.priority === 'high').length >= 2;
  const ageNum = age ? parseInt(age) : 0;

  if (hasCritical || (hasMultipleHigh && ageNum > 65)) {
    return 'high';
  }

  if (hasMultipleHigh || diagnoses.some(d => d.priority === 'high')) {
    return 'medium';
  }

  return 'low';
}

function generateWarnings(symptoms: string[], patientInfo: PatientInfo): string[] {
  const warnings: string[] = [];
  const ageNum = patientInfo.age ? parseInt(patientInfo.age) : 0;

  if (ageNum > 65 && (symptoms.includes('cardiac') || symptoms.includes('neurological'))) {
    warnings.push('ELDERLY PATIENT: Increased risk for adverse outcomes - consider rapid transport to appropriate facility');
  }

  if (symptoms.includes('cardiac') && symptoms.includes('respiratory')) {
    warnings.push('MULTIPLE SYSTEM INVOLVEMENT: Consider pulmonary embolism, acute heart failure, or cardiogenic shock');
  }

  if (symptoms.includes('neurological') && symptoms.includes('metabolic')) {
    warnings.push('Metabolic causes can mimic stroke - verify blood glucose before assuming CVA');
  }

  return warnings;
}

export function analyzePatient(notes: string): AnalysisResult {
  const patientInfo = extractPatientInfo(notes);
  const symptoms = detectSymptoms(notes);
  const diagnoses = generateDiagnoses(symptoms, patientInfo.age);
  const criticalSteps = generateCriticalSteps(symptoms, diagnoses);
  const riskLevel = assessRiskLevel(diagnoses, patientInfo.age);
  const warnings = generateWarnings(symptoms, patientInfo);

  return {
    differentialDiagnoses: diagnoses,
    criticalSteps,
    riskLevel,
    patientInfo: Object.keys(patientInfo).length > 0 ? patientInfo : undefined,
    warnings: warnings.length > 0 ? warnings : undefined
  };
}
