export type Service = {
	name: string;
	slug: string;
	category: 'clinic' | 'lab';
	desc: string;
	image: string;
	gallery: string[];
	detail: string;
	highlights: string[];
	procedure: string[];
};

// General clinic + on-site medical lab imagery (Unsplash, free to use)
const IMG = {
	consult: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=60',
	doctor: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=60',
	stethoscope: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=60',
	lab: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=60',
	pharmacy: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=60',
	medicine: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=60',
	care: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=800&q=60',
	hospital: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=60'
};

export const CLINIC: Service[] = [
	{
		name: 'General consultations',
		slug: 'general-consultations',
		category: 'clinic',
		desc: 'Thorough outpatient review, diagnosis and treatment plan for everyday illness and concerns.',
		image: IMG.consult,
		gallery: [IMG.doctor, IMG.stethoscope],
		detail: 'Our general consultation is the starting point for most care. A clinician takes your history, examines you, orders tests where needed and explains your diagnosis and treatment options in plain language.',
		highlights: ['Full clinical review', 'Clear diagnosis', 'Treatment plan', 'Referral when needed'],
		procedure: ['History & vitals', 'Examination', 'Tests if needed', 'Treatment & advice']
	},
	{
		name: 'General check-ups',
		slug: 'general-checkups',
		category: 'clinic',
		desc: 'Routine adult health checks with vitals, screening and personalised prevention advice.',
		image: IMG.stethoscope,
		gallery: [IMG.consult, IMG.care],
		detail: 'Regular check-ups catch hypertension, diabetes and other silent conditions early. We check blood pressure, weight, blood sugar and risk factors, then agree a practical prevention plan with you.',
		highlights: ['Blood pressure & BMI', 'Blood sugar screening', 'Risk assessment', 'Prevention plan'],
		procedure: ['Vitals & history', 'Screening tests', 'Risk review', 'Follow-up booked']
	},
	{
		name: 'Child health & immunisation',
		slug: 'child-health-immunisation',
		category: 'clinic',
		desc: 'Growth monitoring, immunisations and prompt treatment for common childhood illness.',
		image: IMG.care,
		gallery: [IMG.doctor, IMG.consult],
		detail: 'We follow the national immunisation schedule, track growth and development, and treat malaria, respiratory infections, diarrhoea and malnutrition promptly with child-friendly care.',
		highlights: ['Routine immunisations', 'Growth monitoring', 'Sick-child care', 'Parent guidance'],
		procedure: ['Weight & chart review', 'Vaccination or exam', 'Treatment', 'Return date given']
	},
	{
		name: 'Antenatal & postnatal care',
		slug: 'antenatal-postnatal-care',
		category: 'clinic',
		desc: 'Pregnancy check-ups, birth planning and postnatal reviews for mother and baby.',
		image: IMG.doctor,
		gallery: [IMG.care, IMG.hospital],
		detail: 'Focused antenatal visits monitor blood pressure, anaemia, foetal growth and danger signs. After delivery we review mother and newborn, support breastfeeding and plan family planning.',
		highlights: ['Scheduled ANC visits', 'Danger-sign screening', 'Birth planning', 'Postnatal reviews'],
		procedure: ['Vitals & urine tests', 'Examination & foetal check', 'Supplements & advice', 'Next visit booked']
	},
	{
		name: 'Hypertension & diabetes care',
		slug: 'hypertension-diabetes-care',
		category: 'clinic',
		desc: 'Ongoing management of blood pressure and blood sugar with reviews and lifestyle support.',
		image: IMG.consult,
		gallery: [IMG.stethoscope, IMG.medicine],
		detail: 'Chronic care works best with continuity. We keep your treatment record, review readings, adjust medication, check for complications and coach you on diet, exercise and adherence.',
		highlights: ['Regular reviews', 'Medication management', 'Complication screening', 'Lifestyle coaching'],
		procedure: ['Readings & labs', 'Clinician review', 'Prescription refill', 'Next review date']
	},
	{
		name: 'Malaria testing & treatment',
		slug: 'malaria-testing-treatment',
		category: 'clinic',
		desc: 'Rapid testing and effective antimalarial treatment with follow-up for fever illness.',
		image: IMG.lab,
		gallery: [IMG.consult, IMG.medicine],
		detail: 'Fever is tested before treatment. We confirm malaria with rapid tests or microscopy, give the correct ACT dose by weight, and advise when to return if fever persists.',
		highlights: ['Test before treatment', 'Weight-based dosing', 'Severe-case referral', 'Prevention advice'],
		procedure: ['Fever assessment', 'Rapid test', 'Treatment & fluids advice', 'Follow-up if needed']
	},
	{
		name: 'HIV counselling & treatment support',
		slug: 'hiv-counselling-treatment',
		category: 'clinic',
		desc: 'Confidential testing, counselling and ongoing ART support in a private setting.',
		image: IMG.care,
		gallery: [IMG.consult, IMG.lab],
		detail: 'We offer private HIV testing with pre- and post-test counselling, linkage to ART, adherence support and routine monitoring in line with national guidelines.',
		highlights: ['Confidential testing', 'Counselling', 'ART linkage & refills', 'Adherence support'],
		procedure: ['Counselling & consent', 'Test', 'Results & plan', 'Linkage & follow-up']
	},
	{
		name: 'TB screening & support',
		slug: 'tb-screening-support',
		category: 'clinic',
		desc: 'Screening for prolonged cough, sputum referral and treatment adherence support.',
		image: IMG.hospital,
		gallery: [IMG.lab, IMG.consult],
		detail: 'Anyone coughing for two weeks or more is screened for TB. We arrange sputum testing, start notification and referral pathways, and support patients through the full course of treatment.',
		highlights: ['Symptom screening', 'Sputum referral', 'Contact advice', 'Adherence follow-up'],
		procedure: ['Symptom check', 'Sputum collection', 'Referral & notification', 'Treatment support']
	},
	{
		name: 'Wound care & minor procedures',
		slug: 'wound-care-minor-procedures',
		category: 'clinic',
		desc: 'Cleaning, dressing, suturing of minor cuts and incision care with sterile technique.',
		image: IMG.doctor,
		gallery: [IMG.lab, IMG.care],
		detail: 'From cleaning and dressing to suturing minor lacerations, abscess review and removal of stitches, we use sterile technique, local anaesthesia where needed and clear after-care instructions.',
		highlights: ['Sterile technique', 'Local anaesthesia', 'Dressing & review', 'Tetanus check'],
		procedure: ['Assessment', 'Cleaning/anaesthesia', 'Suture or dress', 'Review date']
	},
	{
		name: 'Family planning',
		slug: 'family-planning',
		category: 'clinic',
		desc: 'Confidential contraceptive counselling and methods tailored to your needs.',
		image: IMG.consult,
		gallery: [IMG.care, IMG.pharmacy],
		detail: 'We discuss short- and long-acting options, side effects and suitability, then provide pills, injectables or referrals for implants and IUCD with respectful, private counselling.',
		highlights: ['Private counselling', 'Method choice', 'Side-effect advice', 'Resupply & review'],
		procedure: ['Counselling', 'Eligibility check', 'Method provided', 'Follow-up plan']
	},
	{
		name: 'Emergency assessment & stabilisation',
		slug: 'emergency-stabilisation',
		category: 'clinic',
		desc: 'Prompt triage, first aid and stabilisation with referral to higher care when needed.',
		image: IMG.hospital,
		gallery: [IMG.doctor, IMG.stethoscope],
		detail: 'Emergencies are triaged immediately. We secure the airway, stop bleeding, give fluids and oxygen where indicated, and arrange safe referral to the hospital with a referral note.',
		highlights: ['Immediate triage', 'First aid & fluids', 'Referral notes', 'Ambulance liaison'],
		procedure: ['Triage', 'Stabilise', 'Investigate', 'Refer or observe']
	},
	{
		name: 'Health screening packages',
		slug: 'health-screening-packages',
		category: 'clinic',
		desc: 'Bundled checks for blood pressure, sugar, cholesterol, HIV and lifestyle risks.',
		image: IMG.stethoscope,
		gallery: [IMG.lab, IMG.consult],
		detail: 'Screening packages combine vitals, point-of-care tests and lab work into one visit with a written summary and action plan — ideal for annual reviews, employment or insurance medicals.',
		highlights: ['One-visit bundle', 'Written summary', 'Insurance medicals', 'Action plan'],
		procedure: ['Vitals', 'Point-of-care tests', 'Lab sampling', 'Results & advice']
	}
];

export const LAB: Service[] = [
	{
		name: 'Full blood count (FBC)',
		slug: 'full-blood-count',
		category: 'lab',
		desc: 'Checks anaemia, infection and platelet levels from a small blood sample.',
		image: IMG.lab,
		gallery: [IMG.consult, IMG.medicine],
		detail: 'FBC helps diagnose anaemia, infections and bleeding risks. Results guide treatment for fatigue, fever, pregnancy and pre-procedure checks.',
		highlights: ['Anaemia check', 'Infection clues', 'Quick results', 'Clinician review'],
		procedure: ['Sample collection', 'Analysis', 'Result review', 'Treatment advice']
	},
	{
		name: 'Malaria diagnostics',
		slug: 'malaria-diagnostics',
		category: 'lab',
		desc: 'Rapid diagnostic tests and microscopy to confirm malaria before treatment.',
		image: IMG.lab,
		gallery: [IMG.consult, IMG.care],
		detail: 'Our lab confirms malaria with quality rapid tests and microscopy where indicated, so treatment is given only when needed and severe cases are flagged early.',
		highlights: ['RDT & microscopy', 'Same-visit results', 'Parasite density', 'Treatment linkage'],
		procedure: ['Sample', 'Test', 'Result', 'Treatment']
	},
	{
		name: 'HIV & STI screening',
		slug: 'hiv-sti-screening',
		category: 'lab',
		desc: 'Private rapid HIV tests plus screening for common sexually transmitted infections.',
		image: IMG.care,
		gallery: [IMG.lab, IMG.consult],
		detail: 'Confidential rapid testing with counselling, plus syphilis and other STI screening on request, with same-day treatment and partner advice.',
		highlights: ['Confidential', 'Rapid results', 'Counselling included', 'Treatment on site'],
		procedure: ['Consent & sample', 'Rapid test', 'Results & counselling', 'Treatment/follow-up']
	},
	{
		name: 'Blood sugar & HbA1c',
		slug: 'blood-sugar-hba1c',
		category: 'lab',
		desc: 'Fasting glucose and HbA1c to diagnose and monitor diabetes accurately.',
		image: IMG.lab,
		gallery: [IMG.medicine, IMG.consult],
		detail: 'Point-of-care glucose plus lab HbA1c shows both current and 3-month sugar control, guiding diagnosis, medication and lifestyle changes.',
		highlights: ['Fasting & random glucose', 'HbA1c monitoring', 'Diabetes diagnosis', 'Control tracking'],
		procedure: ['Sample', 'Glucose + HbA1c', 'Clinician review', 'Plan adjustment']
	},
	{
		name: 'Urinalysis & stool analysis',
		slug: 'urinalysis-stool-analysis',
		category: 'lab',
		desc: 'Detects urinary infections, kidney clues, parasites and intestinal infections.',
		image: IMG.lab,
		gallery: [IMG.doctor, IMG.consult],
		detail: 'Dipstick and microscopy of urine and stool samples help diagnose UTIs, kidney issues, worms and diarrhoeal causes quickly.',
		highlights: ['UTI detection', 'Kidney clues', 'Parasite checks', 'Fast turnaround'],
		procedure: ['Sample provided', 'Dipstick & microscopy', 'Result', 'Treatment']
	},
	{
		name: 'Pregnancy & antenatal labs',
		slug: 'pregnancy-antenatal-labs',
		category: 'lab',
		desc: 'Pregnancy confirmation plus haemoglobin, blood group, HIV and syphilis screening.',
		image: IMG.care,
		gallery: [IMG.lab, IMG.doctor],
		detail: 'Antenatal labs follow national protocol: pregnancy test, haemoglobin, blood group, HIV, syphilis and urine checks to keep mother and baby safe.',
		highlights: ['Early confirmation', 'ANC panel', 'Anaemia check', 'PMTCT linkage'],
		procedure: ['Sample', 'Panel testing', 'Results explained', 'ANC entry']
	},
	{
		name: 'Cholesterol & lipid panel',
		slug: 'cholesterol-lipid-panel',
		category: 'lab',
		desc: 'Measures cholesterol and triglycerides to assess heart-disease risk.',
		image: IMG.medicine,
		gallery: [IMG.lab, IMG.stethoscope],
		detail: 'Fasting lipid profiles guide prevention and treatment for hypertension, diabetes and family history of heart disease, with diet and medication advice.',
		highlights: ['Heart-risk check', 'Fasting sample', 'Trend tracking', 'Diet advice'],
		procedure: ['Fasting sample', 'Lipid analysis', 'Risk review', 'Plan']
	},
	{
		name: 'Pharmacy & prescriptions',
		slug: 'pharmacy-prescriptions',
		category: 'lab',
		desc: 'Quality medicines dispensed on site with clear dosage and safety counselling.',
		image: IMG.pharmacy,
		gallery: [IMG.medicine, IMG.consult],
		detail: 'Our dispensary stocks essential medicines. Every prescription is checked, labelled and explained — dose, timing, side effects and storage — before you leave.',
		highlights: ['Essential stock', 'Labelled clearly', 'Dosage counselling', 'Chronic refills'],
		procedure: ['Prescription check', 'Dispensing', 'Counselling', 'Adherence advice']
	}
];

export const ALL_SERVICES: Service[] = [...CLINIC, ...LAB];

export function getServiceBySlug(slug: string): Service | undefined {
	return ALL_SERVICES.find((s) => s.slug === slug);
}
