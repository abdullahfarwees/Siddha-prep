export interface Drug {
  id: string;
  tamilName: string;
  botanicalName: string;
  englishName: string;
  family: string;
  partUsed: string;
  suvai: string;
  thanmai: string;
  pirivu: string;
  seikai: string[];
  uses: string[];
  formulations: string[];
  image?: string;
}

export const drugs: Drug[] = [
  { id: 'd-001', tamilName: 'நெல்லி', botanicalName: 'Phyllanthus emblica', englishName: 'Indian Gooseberry / Amla', family: 'Euphorbiaceae', partUsed: 'Fruit', suvai: 'All 6 tastes (predominantly Sour)', thanmai: 'Thatpam (Cold)', pirivu: 'Inippu (Sweet)', seikai: ['Balances all three humours', 'Rejuvenative', 'Coolant'], uses: ['Eye diseases', 'Anaemia', 'Anti-ageing', 'Liver disorders', 'Hair health'], formulations: ['Nellikkai Legiyam', 'Brahma Rasayanam', 'Triphala Chooranam'] },
  { id: 'd-002', tamilName: 'கடுக்காய்', botanicalName: 'Terminalia chebula', englishName: 'Haritaki / Chebulic Myrobalan', family: 'Combretaceae', partUsed: 'Fruit', suvai: 'All tastes except Uppu', thanmai: 'Veppam (Hot)', pirivu: 'Inippu (Sweet)', seikai: ['Laxative', 'Astringent', 'Rejuvenative'], uses: ['Constipation', 'Skin diseases', 'Eye diseases', 'Rejuvenation', 'Piles'], formulations: ['Triphala', 'Agathiyar Kuzhambu', 'Kadukai Legiyam'] },
  { id: 'd-003', tamilName: 'தான்றிக்காய்', botanicalName: 'Terminalia bellirica', englishName: 'Beleric Myrobalan', family: 'Combretaceae', partUsed: 'Fruit', suvai: 'Thuvarppu (Astringent)', thanmai: 'Veppam (Hot)', pirivu: 'Inippu (Sweet)', seikai: ['Expectorant', 'Laxative', 'Anti-tussive'], uses: ['Cough', 'Asthma', 'Eye diseases', 'Hair health'], formulations: ['Triphala Chooranam'] },
  { id: 'd-004', tamilName: 'துளசி', botanicalName: 'Ocimum sanctum', englishName: 'Holy Basil', family: 'Lamiaceae', partUsed: 'Whole plant, leaves', suvai: 'Kaarppu (Pungent)', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Anti-kapha', 'Expectorant', 'Anti-pyretic', 'Anti-microbial'], uses: ['Cough', 'Cold', 'Fever', 'Skin diseases', 'Respiratory disorders'], formulations: ['Thulasi Kudineer', 'Thulasi Chooranam'] },
  { id: 'd-005', tamilName: 'வல்லாரை', botanicalName: 'Centella asiatica', englishName: 'Gotu Kola / Indian Pennywort', family: 'Apiaceae', partUsed: 'Whole plant', suvai: 'Kaippu (Bitter)', thanmai: 'Thatpam (Cold)', pirivu: 'Inippu (Sweet)', seikai: ['Brain tonic (Medhya)', 'Nervine tonic', 'Wound healer'], uses: ['Memory enhancement', 'Skin diseases', 'Nervous debility', 'Wound healing'], formulations: ['Vallarai Legiyam', 'Vallarai Ennai', 'Vallarai Chooranam'] },
  { id: 'd-006', tamilName: 'நிலவேம்பு', botanicalName: 'Andrographis paniculata', englishName: 'Creat / King of Bitters', family: 'Acanthaceae', partUsed: 'Whole plant', suvai: 'Kaippu (Bitter)', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Anti-pyretic', 'Anti-viral', 'Hepatoprotective', 'Anti-malarial'], uses: ['Fever (dengue, viral)', 'Liver disorders', 'Infections', 'Malaria'], formulations: ['Nilavembu Kudineer'] },
  { id: 'd-007', tamilName: 'கீழாநெல்லி', botanicalName: 'Phyllanthus niruri', englishName: 'Stonebreaker', family: 'Euphorbiaceae', partUsed: 'Whole plant', suvai: 'Kaippu, Thuvarppu', thanmai: 'Thatpam (Cold)', pirivu: 'Inippu (Sweet)', seikai: ['Hepatoprotective', 'Diuretic', 'Anti-lithiatic'], uses: ['Jaundice', 'Liver diseases', 'Urinary calculi', 'Urinary disorders'], formulations: ['Keezhanelli Chooranam', 'Keezhanelli Kudineer'] },
  { id: 'd-008', tamilName: 'ஆடாதொடை', botanicalName: 'Justicia adhatoda', englishName: 'Malabar Nut', family: 'Acanthaceae', partUsed: 'Leaves, root, flowers', suvai: 'Kaippu, Thuvarppu', thanmai: 'Thatpam (Cold)', pirivu: 'Kaarppu (Pungent)', seikai: ['Expectorant', 'Anti-asthmatic', 'Bronchodilator'], uses: ['Cough', 'Asthma', 'Bronchitis', 'Haemoptysis', 'Tuberculosis'], formulations: ['Adathodai Kudineer', 'Adathodai Manapagu', 'Adathodai Chooranam'] },
  { id: 'd-009', tamilName: 'வேம்பு', botanicalName: 'Azadirachta indica', englishName: 'Neem', family: 'Meliaceae', partUsed: 'All parts', suvai: 'Kaippu (Bitter)', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Anti-diabetic', 'Anti-microbial', 'Blood purifier', 'Anti-helminthic'], uses: ['Skin diseases', 'Diabetes', 'Fever', 'Worm infestation', 'Blood purification'], formulations: ['Vembu Kudineer', 'Vembu Ennai'] },
  { id: 'd-010', tamilName: 'மஞ்சள்', botanicalName: 'Curcuma longa', englishName: 'Turmeric', family: 'Zingiberaceae', partUsed: 'Rhizome', suvai: 'Kaippu, Kaarppu', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Anti-inflammatory', 'Wound healer', 'Anti-microbial', 'Cholagogue'], uses: ['Skin diseases', 'Wounds', 'Joint pain', 'Liver disorders', 'Cosmetic use'], formulations: ['Manjal Poochu', 'Kasthuri Manjal'] },
  { id: 'd-011', tamilName: 'சீந்தில்', botanicalName: 'Tinospora cordifolia', englishName: 'Guduchi / Heart-leaved Moonseed', family: 'Menispermaceae', partUsed: 'Stem', suvai: 'Kaippu (Bitter)', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Immunomodulator', 'Anti-pyretic', 'Anti-diabetic', 'Hepatoprotective'], uses: ['Chronic fever', 'Diabetes', 'Immune deficiency', 'Liver diseases', 'General weakness'], formulations: ['Seenthil Kudineer', 'Seenthil Sarkkurai'] },
  { id: 'd-012', tamilName: 'சோற்றுக்கற்றாழை', botanicalName: 'Aloe vera / Aloe barbadensis', englishName: 'Aloe Vera', family: 'Liliaceae', partUsed: 'Leaves (gel)', suvai: 'Kaippu (Bitter)', thanmai: 'Thatpam (Cold)', pirivu: 'Inippu (Sweet)', seikai: ['Laxative', 'Wound healer', 'Anti-inflammatory', 'Emmenagogue'], uses: ['Constipation', 'Burns', 'Skin care', 'Menstrual disorders', 'Liver disorders'], formulations: ['Kumari Legiyam', 'Kumari Thylam'] },
  { id: 'd-013', tamilName: 'இஞ்சி / சுக்கு', botanicalName: 'Zingiber officinale', englishName: 'Ginger (Fresh: Inji / Dried: Chukku)', family: 'Zingiberaceae', partUsed: 'Rhizome', suvai: 'Kaarppu (Pungent)', thanmai: 'Veppam (Hot)', pirivu: 'Inippu (Sweet)', seikai: ['Carminative', 'Digestive', 'Anti-emetic', 'Anti-inflammatory'], uses: ['Indigestion', 'Cold', 'Cough', 'Vomiting', 'Joint pain', 'Flatulence'], formulations: ['Chukku Kaapi', 'Trikadugu Chooranam'] },
  { id: 'd-014', tamilName: 'மிளகு', botanicalName: 'Piper nigrum', englishName: 'Black Pepper', family: 'Piperaceae', partUsed: 'Fruit', suvai: 'Kaarppu (Pungent)', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Carminative', 'Anti-kapha', 'Bio-enhancer', 'Anti-pyretic'], uses: ['Cold', 'Cough', 'Fever', 'Indigestion', 'Sinusitis'], formulations: ['Trikadugu Chooranam', 'Milagu Kudineer'] },
  { id: 'd-015', tamilName: 'திப்பிலி', botanicalName: 'Piper longum', englishName: 'Long Pepper', family: 'Piperaceae', partUsed: 'Fruit, Root', suvai: 'Inippu, Kaarppu', thanmai: 'Veppam (Hot)', pirivu: 'Inippu (Sweet)', seikai: ['Rejuvenative', 'Carminative', 'Expectorant', 'Bio-enhancer'], uses: ['Asthma', 'Cough', 'Tuberculosis', 'Hepato-splenomegaly', 'Anaemia'], formulations: ['Trikadugu Chooranam', 'Thippili Rasayanam'] },
  { id: 'd-016', tamilName: 'அமுக்கிரா', botanicalName: 'Withania somnifera', englishName: 'Ashwagandha / Indian Ginseng', family: 'Solanaceae', partUsed: 'Root', suvai: 'Kaippu, Kaarppu', thanmai: 'Veppam (Hot)', pirivu: 'Inippu (Sweet)', seikai: ['Adaptogenic', 'Aphrodisiac', 'Nervine tonic', 'Anti-stress'], uses: ['Weakness', 'Nervous debility', 'Stress', 'Infertility', 'Arthritis'], formulations: ['Amukkara Chooranam', 'Amukkara Legiyam'] },
  { id: 'd-017', tamilName: 'தண்ணீர்விட்டான் கிழங்கு', botanicalName: 'Asparagus racemosus', englishName: 'Shatavari', family: 'Liliaceae', partUsed: 'Root tuber', suvai: 'Inippu, Kaippu', thanmai: 'Thatpam (Cold)', pirivu: 'Inippu (Sweet)', seikai: ['Galactagogue', 'Rejuvenative', 'Coolant', 'Nutritive'], uses: ['Lactation', 'Female health', 'Acid peptic disease', 'Infertility', 'General weakness'], formulations: ['Sathavari Legiyam', 'Sathavari Kudineer'] },
  { id: 'd-018', tamilName: 'வாதநாராயணன்', botanicalName: 'Delonix elata', englishName: 'Vatanarayana', family: 'Caesalpiniaceae', partUsed: 'Root, Leaves', suvai: 'Kaippu (Bitter)', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Anti-rheumatic', 'Anti-inflammatory', 'Analgesic'], uses: ['Rheumatism', 'Joint pain', 'Arthritis', 'Paralysis', 'Vaatha diseases'], formulations: ['Vatanarayana Ennai', 'Vatanarayana Thylam'] },
  { id: 'd-019', tamilName: 'நொச்சி', botanicalName: 'Vitex negundo', englishName: 'Five-leaved Chaste Tree', family: 'Verbenaceae', partUsed: 'Leaves, Root', suvai: 'Kaippu, Kaarppu', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Anti-inflammatory', 'Analgesic', 'Anti-spasmodic'], uses: ['Headache', 'Joint pain', 'Sinusitis', 'Inflammation', 'Respiratory diseases'], formulations: ['Notchi Kudineer', 'Notchi Thylam'] },
  { id: 'd-020', tamilName: 'கற்பூரவல்லி', botanicalName: 'Coleus amboinicus', englishName: 'Indian Borage', family: 'Lamiaceae', partUsed: 'Leaves', suvai: 'Kaarppu (Pungent)', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Expectorant', 'Carminative', 'Anti-spasmodic'], uses: ['Cough in children', 'Cold', 'Asthma', 'Indigestion'], formulations: ['Karpooravalli Chooranam'] },
  { id: 'd-021', tamilName: 'சிறுகண்பீளை', botanicalName: 'Aerva lanata', englishName: 'Mountain Knotgrass', family: 'Amaranthaceae', partUsed: 'Whole plant', suvai: 'Kaippu (Bitter)', thanmai: 'Thatpam (Cold)', pirivu: 'Inippu (Sweet)', seikai: ['Diuretic', 'Anti-lithiatic', 'Anti-diabetic'], uses: ['Kidney stones', 'Urinary disorders', 'Diabetes', 'Cough'], formulations: ['Sirukanpeelai Chooranam'] },
  { id: 'd-022', tamilName: 'அருகம்புல்', botanicalName: 'Cynodon dactylon', englishName: 'Bermuda Grass', family: 'Poaceae', partUsed: 'Whole plant', suvai: 'Inippu, Thuvarppu', thanmai: 'Thatpam (Cold)', pirivu: 'Inippu (Sweet)', seikai: ['Haemostatic', 'Coolant', 'Diuretic'], uses: ['Bleeding disorders', 'Skin diseases', 'Dysentery', 'Eye diseases'], formulations: ['Arugampul Chooranam'] },
  { id: 'd-023', tamilName: 'ஆவாரை', botanicalName: 'Senna auriculata', englishName: 'Avaram Senna', family: 'Caesalpiniaceae', partUsed: 'Flower, Bark, Leaves', suvai: 'Kaippu, Thuvarppu', thanmai: 'Thatpam (Cold)', pirivu: 'Inippu (Sweet)', seikai: ['Anti-diabetic', 'Anti-microbial', 'Coolant'], uses: ['Diabetes', 'Urinary disorders', 'Skin diseases', 'Body heat'], formulations: ['Aavarampoo Chooranam', 'Aavarampoo Kudineer'] },
  { id: 'd-024', tamilName: 'வெள்ளைப்பூண்டு', botanicalName: 'Allium sativum', englishName: 'Garlic', family: 'Liliaceae', partUsed: 'Bulb', suvai: 'Kaarppu (Pungent)', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Carminative', 'Anti-hypertensive', 'Anti-microbial', 'Anti-helminthic'], uses: ['Hypertension', 'High cholesterol', 'Joint pain', 'Worm infestation', 'Ear pain'], formulations: ['Poondu Legiyam', 'Poondu Thylam'] },
  { id: 'd-025', tamilName: 'வெந்தயம்', botanicalName: 'Trigonella foenum-graecum', englishName: 'Fenugreek', family: 'Fabaceae', partUsed: 'Seeds', suvai: 'Kaippu (Bitter)', thanmai: 'Veppam (Hot)', pirivu: 'Kaarppu (Pungent)', seikai: ['Galactagogue', 'Anti-diabetic', 'Digestive', 'Anti-inflammatory'], uses: ['Diabetes', 'Lactation', 'Arthritis', 'Indigestion', 'Body pain'], formulations: ['Venthaya Chooranam', 'Venthaya Kudineer'] },
];

export function searchDrugs(query: string): Drug[] {
  const q = query.toLowerCase();
  return drugs.filter(d =>
    d.tamilName.toLowerCase().includes(q) ||
    d.botanicalName.toLowerCase().includes(q) ||
    d.englishName.toLowerCase().includes(q) ||
    d.family.toLowerCase().includes(q) ||
    d.uses.some(u => u.toLowerCase().includes(q)) ||
    d.seikai.some(s => s.toLowerCase().includes(q))
  );
}

export function getDrugById(id: string): Drug | undefined {
  return drugs.find(d => d.id === id);
}

export function getDrugsBySuvai(suvai: string): Drug[] {
  return drugs.filter(d => d.suvai.toLowerCase().includes(suvai.toLowerCase()));
}

export function getDrugsByThanmai(thanmai: string): Drug[] {
  return drugs.filter(d => d.thanmai.toLowerCase().includes(thanmai.toLowerCase()));
}
