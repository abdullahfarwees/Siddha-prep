export interface Disease {
  id: string;
  module: number;
  tamilName: string;
  englishName: string;
  category: string;
  nidanam: string[];
  kurikunam: string[];
  maruthuvam: string[];
  pathiyam: string[];
  apathiyam: string[];
}

export const diseases: Disease[] = [
  { id: 'dis-001', module: 11, tamilName: 'வாத சுரம்', englishName: 'Vaatha Fever', category: 'Suuram (Fever)', nidanam: ['Excessive physical exertion', 'Exposure to cold wind', 'Irregular diet', 'Suppression of natural urges'], kurikunam: ['Body pain', 'Shivering', 'Joint pain', 'Loss of appetite', 'Constipation', 'Irregular pulse'], maruthuvam: ['Nilavembu Kudineer', 'Chukku Kashayam', 'Thirikatugu Chooranam', 'Warm oil massage'], pathiyam: ['Light diet', 'Warm water', 'Rest', 'Easily digestible foods'], apathiyam: ['Cold foods', 'Heavy meals', 'Physical exertion', 'Cold water bath'] },
  { id: 'dis-002', module: 11, tamilName: 'பித்த சுரம்', englishName: 'Pittha Fever', category: 'Suuram (Fever)', nidanam: ['Excessive sun exposure', 'Spicy food', 'Anger', 'Alcohol consumption'], kurikunam: ['High temperature', 'Burning sensation', 'Yellowish skin', 'Excessive thirst', 'Sweating', 'Loose stools'], maruthuvam: ['Parangipattai Kudineer', 'Sandalwood paste external', 'Vilvam Kudineer', 'Coolant foods'], pathiyam: ['Tender coconut water', 'Buttermilk', 'Cool environment', 'Light food'], apathiyam: ['Spicy food', 'Sun exposure', 'Hot foods', 'Anger'] },
  { id: 'dis-003', module: 11, tamilName: 'கப சுரம்', englishName: 'Kapha Fever', category: 'Suuram (Fever)', nidanam: ['Cold exposure', 'Sweet and oily foods', 'Daytime sleeping', 'Sedentary lifestyle'], kurikunam: ['Heaviness of body', 'Nasal congestion', 'Excessive salivation', 'Loss of taste', 'Cough', 'Mild temperature'], maruthuvam: ['Thirikatugu Chooranam', 'Thippili Rasayanam', 'Steam inhalation', 'Warm Kudineer'], pathiyam: ['Hot water', 'Light food', 'Warm environment', 'Pepper rasam'], apathiyam: ['Cold foods', 'Sweet foods', 'Curd', 'Daytime sleeping'] },
  { id: 'dis-004', module: 11, tamilName: 'குன்ம நோய்', englishName: 'Gunmam (Gastric disorders)', category: 'Digestive', nidanam: ['Irregular eating', 'Stale food', 'Excessive hunger', 'Stress and worry'], kurikunam: ['Severe abdominal pain', 'Bloating', 'Belching', 'Loss of appetite', 'Nausea'], maruthuvam: ['Thirikadugu Chooranam', 'Inji Legiyam', 'Brahmanandha Bairavam', 'Vaayu Neekkum Chooranam'], pathiyam: ['Regular meals', 'Warm food', 'Easily digestible diet', 'Buttermilk'], apathiyam: ['Stale food', 'Heavy meals', 'Fasting', 'Worry and stress'] },
  { id: 'dis-005', module: 11, tamilName: 'சூலை நோய்', englishName: 'Soolai (Rheumatic conditions)', category: 'Musculoskeletal', nidanam: ['Cold exposure', 'Excessive physical strain', 'Aggravated Vaatham', 'Irregular lifestyle'], kurikunam: ['Severe joint pain', 'Swelling of joints', 'Restricted movement', 'Morning stiffness', 'Cracking sound in joints'], maruthuvam: ['Kunthirikkam Thylam external', 'Mukkutram correction', 'Vatanarayana Thylam', 'Kottam Chooranam'], pathiyam: ['Hot fomentation', 'Warm diet', 'Light exercise', 'Oil massage'], apathiyam: ['Cold exposure', 'Heavy foods', 'Curd', 'Sedentary lifestyle'] },
  { id: 'dis-006', module: 11, tamilName: 'மேக நோய்', englishName: 'Mega Noi (Urinary disorders / Prameha)', category: 'Urogenital', nidanam: ['Excessive sweet foods', 'Sedentary life', 'Hereditary', 'Excessive sexual activity'], kurikunam: ['Frequent urination', 'Turbid urine', 'Excessive thirst', 'Weakness', 'Body weight changes'], maruthuvam: ['Aavarampoo Chooranam', 'Seenthil Sarkkurai', 'Parangi Pattai Chooranam', 'Sirukanpeelai Chooranam'], pathiyam: ['Bitter gourd', 'Fenugreek', 'Regular exercise', 'Measured diet'], apathiyam: ['Sweet foods', 'Rice excess', 'Sedentary life', 'Alcohol'] },
  { id: 'dis-007', module: 11, tamilName: 'பாண்டு நோய்', englishName: 'Paandu (Anaemia)', category: 'Blood', nidanam: ['Iron-deficient diet', 'Worm infestation', 'Excessive bleeding', 'Chronic diseases'], kurikunam: ['Pallor', 'Fatigue', 'Breathlessness', 'Palpitation', 'Swelling of feet', 'Pale conjunctiva'], maruthuvam: ['Annabedhi Chendooram', 'Ayakantha Chendooram', 'Nellikkai Legiyam', 'Iron-rich diet'], pathiyam: ['Green leafy vegetables', 'Dates', 'Jaggery', 'Nelli fruit', 'Pomegranate'], apathiyam: ['Tea/Coffee immediately after meals', 'Stale food', 'Excessive salt'] },
  { id: 'dis-008', module: 11, tamilName: 'காமாலை', englishName: 'Kaamalai (Jaundice)', category: 'Hepatic', nidanam: ['Aggravated Pitham', 'Contaminated food/water', 'Excessive alcohol', 'Liver diseases'], kurikunam: ['Yellowish discoloration of eyes, skin, urine', 'Loss of appetite', 'Nausea', 'Fatigue', 'Pale stools'], maruthuvam: ['Keezhanelli Chooranam', 'Karisalai Legiyam', 'Kalyana Ksharam', 'Vilvam preparations'], pathiyam: ['Sugarcane juice', 'Tender coconut', 'Light diet', 'Buttermilk', 'Rest'], apathiyam: ['Oily foods', 'Spicy foods', 'Alcohol', 'Heavy meals', 'Physical exertion'] },
  { id: 'dis-009', module: 11, tamilName: 'கிரந்தி', englishName: 'Kiranthi (Syphilitic conditions)', category: 'Skin/STI', nidanam: ['Unsafe sexual contact', 'Contaminated blood', 'Mother to child transmission'], kurikunam: ['Skin ulcers', 'Rashes', 'Bone pain', 'Lymph node swelling', 'Progressive systemic involvement'], maruthuvam: ['Parangipattai Chooranam', 'Rasa Mezhugu', 'Kurosani Omam preparations', 'Wound care'], pathiyam: ['Light nutritious diet', 'Personal hygiene', 'Adequate rest'], apathiyam: ['Spicy food', 'Alcohol', 'Sexual activity during treatment'] },
  { id: 'dis-010', module: 11, tamilName: 'வெண்குட்டம்', englishName: 'Vengushtam (Vitiligo/Leucoderma)', category: 'Skin', nidanam: ['Aggravated Vaatham and Pitham', 'Incompatible foods (fish + milk)', 'Genetic predisposition', 'Stress'], kurikunam: ['White patches on skin', 'No pain or itching', 'Gradual spread', 'Hair in affected area turns white'], maruthuvam: ['Karumbu Mezhugu', 'Psoralea (Karpogam) preparations', 'Vembu Ennai external', 'Purgation therapy'], pathiyam: ['Copper vessel water', 'Red foods (pomegranate, beets)', 'Sun exposure (moderate)'], apathiyam: ['Sour foods', 'Fish + milk combination', 'Excessive vitamin C', 'Stress'] },
  { id: 'dis-011', module: 14, tamilName: 'வெள்ளைப்படுதல்', englishName: 'Vellaippaduthal (Leucorrhoea)', category: 'Gynaecology', nidanam: ['Poor hygiene', 'Hormonal imbalance', 'Infections', 'Weakness'], kurikunam: ['White vaginal discharge', 'Low backache', 'Weakness', 'Itching', 'Lower abdominal pain'], maruthuvam: ['Asoka Pattai Chooranam', 'Maadhulai Thol Chooranam', 'Chandrakala Rasa', 'Sitz bath'], pathiyam: ['Personal hygiene', 'Nutritious diet', 'Iron-rich foods', 'Rest'], apathiyam: ['Spicy food', 'Tight clothing', 'Excessive physical strain'] },
  { id: 'dis-012', module: 11, tamilName: 'இரத்த மூலம்', englishName: 'Iratha Mulam (Bleeding Piles)', category: 'Anorectal', nidanam: ['Chronic constipation', 'Prolonged sitting', 'Spicy food', 'Sedentary lifestyle', 'Pregnancy'], kurikunam: ['Bleeding during defecation', 'Mass per rectum', 'Pain', 'Itching around anus', 'Constipation'], maruthuvam: ['Kadukai Legiyam', 'Aadutheenda Paalai Chooranam', 'Abhaya Arishtam', 'Kshara application', 'Sitz bath'], pathiyam: ['High fibre diet', 'Adequate water', 'Regular exercise', 'Green vegetables'], apathiyam: ['Spicy food', 'Prolonged sitting', 'Straining at stool', 'Alcohol'] },
];

export function getDiseasesByModule(module: number): Disease[] {
  return diseases.filter(d => d.module === module);
}

export function getDiseasesByCategory(category: string): Disease[] {
  return diseases.filter(d => d.category.toLowerCase().includes(category.toLowerCase()));
}

export function searchDiseases(query: string): Disease[] {
  const q = query.toLowerCase();
  return diseases.filter(d =>
    d.tamilName.toLowerCase().includes(q) ||
    d.englishName.toLowerCase().includes(q) ||
    d.category.toLowerCase().includes(q) ||
    d.kurikunam.some(k => k.toLowerCase().includes(q)) ||
    d.maruthuvam.some(m => m.toLowerCase().includes(q))
  );
}

export function getDiseaseById(id: string): Disease | undefined {
  return diseases.find(d => d.id === id);
}
