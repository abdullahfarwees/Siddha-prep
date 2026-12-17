export interface Module {
  id: number;
  name: string;
  tamilName: string;
  marks: number;
  icon: string;
  color: string;
  description: string;
}

export const modules: Module[] = [
  { id: 1, name: 'Siddha Fundamentals & History', tamilName: 'சித்த மருத்துவ அடிப்படை தத்துவங்களும் வரலாறும்', marks: 6, icon: '📜', color: '#8B5CF6', description: 'Pathi-Pasu-Paasam, 96 Thathuvam, Siddhars, Philosophy' },
  { id: 2, name: 'Biochemistry', tamilName: 'உயிர் வேதியியல்', marks: 6, icon: '🧬', color: '#3B82F6', description: 'Carbohydrates, Lipids, Proteins, Metabolism, Vitamins' },
  { id: 3, name: 'Medicinal Botany', tamilName: 'மருத்துவ தாவர இயல்', marks: 6, icon: '🌿', color: '#10B981', description: 'Plant Taxonomy, Pharmacognosy, Phytochemistry' },
  { id: 4, name: 'Anatomy', tamilName: 'உடல் கூறுகள்', marks: 8, icon: '🫀', color: '#EF4444', description: 'Osteology, Myology, Angiology, Nervous System, All Systems' },
  { id: 5, name: 'Siddha & Modern Physiology', tamilName: 'உடல் தத்துவம்', marks: 8, icon: '⚡', color: '#F59E0B', description: 'Panchabhootham, Mukkutram, Udal Thathukkal, Modern Physiology' },
  { id: 6, name: 'Gunapadam I - Plants', tamilName: 'குணபாடம் - மூலிகை வகுப்பு', marks: 8, icon: '🌱', color: '#22C55E', description: '129+ Medicinal Plants, Suvai, Thanmai, Pirivu, Seikai' },
  { id: 7, name: 'Gunapadam II - Minerals & Animals', tamilName: 'குணபாடம் - தாது சீவ வகுப்பு', marks: 8, icon: '💎', color: '#6366F1', description: 'Drug Preparation, Pharmacy, Standardization, Regulations' },
  { id: 8, name: 'Noi Naadal - Pathology', tamilName: 'நோய் நாடல்', marks: 6, icon: '🔍', color: '#EC4899', description: 'Envagai Thervu, Naadi, Neerkuri, Neikuri, Diagnosis' },
  { id: 9, name: 'Community Medicine', tamilName: 'நோய் அணுகாவிதி ஒழுக்கம்', marks: 6, icon: '🏥', color: '#14B8A6', description: 'Preventive Medicine, Environmental Health, Diet, Lifestyle' },
  { id: 10, name: 'Forensic Medicine & Toxicology', tamilName: 'சட்டம் சார்ந்த மருத்துவம் & நஞ்சு மருத்துவம்', marks: 6, icon: '⚖️', color: '#78716C', description: 'Medico-legal, Medical Law, Poisons, Drug Dependence' },
  { id: 11, name: 'Maruthuvam - Medicine', tamilName: 'மருத்துவம்', marks: 8, icon: '💊', color: '#0EA5E9', description: '35+ Disease Categories, Causes, Treatments, Complications' },
  { id: 12, name: 'Varmam, Pura & Sirappu', tamilName: 'வர்மம், புற & சிறப்பு மருத்துவம்', marks: 8, icon: '🤲', color: '#D946EF', description: 'Varmam Therapy, External Therapy, Bone & Joint Disorders' },
  { id: 13, name: 'Surgery & Specialties', tamilName: 'அறுவை, தோல் மருத்துவம்', marks: 8, icon: '🔪', color: '#F43F5E', description: 'Surgery, Ophthalmology, ENT, Dentistry, Dermatology' },
  { id: 14, name: 'OB/GYN & Paediatrics', tamilName: 'சூல், மகளிர் & குழந்தை மருத்துவம்', marks: 8, icon: '👶', color: '#FB923C', description: 'Pregnancy, Labour, Gynaecology, Child Health' },
];
