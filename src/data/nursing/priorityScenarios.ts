export type PriorityPrinciple =
  | 'ABC'
  | 'Maslow'
  | 'Acute vs chronic'
  | 'Safety'
  | 'Triage'
  | 'ADPIE';

export interface PriorityScenario {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  answer: number;
  rationale: string;
  principle: PriorityPrinciple;
  reference: string;
}

export const PRIORITY_SCENARIOS: PriorityScenario[] = [
  {
    id: 'pri-01',
    prompt: 'A nurse receives shift report on four post-operative clients. Which client should the nurse see first?',
    options: [
      'A client 4 hours post-thyroidectomy who has inspiratory stridor and a hoarse voice',
      'A client 1 day post-appendectomy reporting incisional pain of 6/10',
      'A client 2 days post-cholecystectomy who has not passed flatus yet',
      'A client 6 hours post-herniorrhaphy with mild nausea after sipping water',
    ],
    answer: 0,
    rationale:
      'Inspiratory stridor after thyroidectomy indicates laryngeal edema, hematoma compression, or vocal cord paralysis threatening airway patency. Airway always takes top priority.',
    principle: 'ABC',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 52',
  },
  {
    id: 'pri-02',
    prompt: 'A client receiving IV ceftriaxone suddenly develops wheezing, lip swelling, and a hoarse voice. What is the nurse’s priority action?',
    options: [
      'Document the reaction and complete an incident report',
      'Stop the infusion and administer intramuscular epinephrine',
      'Administer oral diphenhydramine and reassess in 15 minutes',
      'Slow the IV infusion rate and apply a cool compress',
    ],
    answer: 1,
    rationale:
      'Wheezing, angioedema, and hoarseness indicate anaphylaxis with impending airway closure. Stopping the allergen and giving IM epinephrine (vastus lateralis) reverses bronchospasm and shock.',
    principle: 'ABC',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 38',
  },
  {
    id: 'pri-03',
    prompt: 'While repositioning a client with a chest tube, the tube accidentally pulls completely out of the chest wall. What should the nurse do immediately?',
    options: [
      'Reinsert the chest tube using sterile gloves',
      'Clamp the chest tube and leave the insertion site open to air',
      'Cover the site with sterile occlusive gauze taped on three sides',
      'Submerge the chest tube tip in a bottle of sterile water',
    ],
    answer: 2,
    rationale:
      'Taping sterile occlusive (petroleum) gauze on three sides creates a one-way flutter valve that lets trapped air escape during exhalation while preventing air from entering, avoiding tension pneumothorax.',
    principle: 'ABC',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 25',
  },
  {
    id: 'pri-04',
    prompt: 'A trauma client develops severe dyspnea, absent breath sounds on the right, jugular vein distention, and tracheal deviation to the left. Which intervention is the priority?',
    options: [
      'Obtain a 12-lead ECG to evaluate for myocardial contusion',
      'Administer 2 L/min oxygen via nasal cannula and elevate the head',
      'Prepare the client for an immediate bronchoscopy',
      'Prepare for immediate needle decompression and chest tube insertion',
    ],
    answer: 3,
    rationale:
      'Absent unilateral breath sounds, JVD, and contralateral tracheal deviation are classic signs of tension pneumothorax, which rapidly causes obstructive shock and requires immediate needle decompression.',
    principle: 'ABC',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 23',
  },
  {
    id: 'pri-05',
    prompt: 'Which psychiatric client requires the nurse’s most immediate safety intervention?',
    options: [
      'A severely depressed client who suddenly appears calm, energetic, and gives away personal belongings',
      'A client with schizophrenia who is pacing the hallway and talking to an unseen person',
      'A client with obsessive-compulsive disorder washing hands for the fourth time this hour',
      'A client with generalized anxiety disorder asking repeated questions about discharge',
    ],
    answer: 0,
    rationale:
      'A sudden lift in mood and giving away valued possessions in a severely depressed client often signals that a suicide plan has been finalized and energy is available to carry it out. Constant 1:1 observation is required.',
    principle: 'Safety',
    reference: "Videbeck's Psychiatric-Mental Health Nursing, 9th ed.",
  },
  {
    id: 'pri-06',
    prompt: 'In the emergency department, four burn clients arrive simultaneously. Which client should the nurse assess first?',
    options: [
      'A client with partial-thickness burns over 15% of the lower extremities',
      'A client with facial burns, singed nasal hairs, and carbonaceous sputum',
      'A client with superficial burns on both forearms reporting severe pain',
      'A client with a circumferential burn on the left hand who has palpable radial pulses',
    ],
    answer: 1,
    rationale:
      'Facial burns, singed nasal hairs, and soot in the sputum indicate inhalation injury. Rapid airway edema can occlude the airway, making early intubation evaluation the top priority.',
    principle: 'ABC',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 62',
  },
  {
    id: 'pri-07',
    prompt: 'Before administering scheduled digoxin 0.25 mg PO to a client with heart failure, what is the nurse’s priority action?',
    options: [
      'Measure the client’s radial pulse for 15 seconds',
      'Check the client’s morning capillary blood glucose',
      'Auscultate the client’s apical pulse for one full minute',
      'Ask the client if they have eaten breakfast',
    ],
    answer: 2,
    rationale:
      'Assessment precedes intervention (ADPIE). Digoxin slows AV conduction; the nurse must auscultate the apical pulse for 1 full minute and hold the dose if the heart rate is < 60 bpm.',
    principle: 'ADPIE',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 29',
  },
  {
    id: 'pri-08',
    prompt: 'Which medical-surgical client should the nurse evaluate first?',
    options: [
      'A client with chronic COPD whose baseline SpO₂ is 90% on 2 L/min nasal cannula',
      'A client with osteoarthritis requesting acetaminophen for chronic knee stiffness',
      'A client with a stage 2 sacral pressure injury due for a dressing change',
      'A client with hypertension reporting sudden substernal chest pain radiating to the left arm',
    ],
    answer: 3,
    rationale:
      'Sudden substernal chest pain radiating to the left arm is an acute presentation of possible myocardial infarction, which takes priority over stable chronic conditions.',
    principle: 'Acute vs chronic',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 27',
  },
  {
    id: 'pri-09',
    prompt: 'During a mass-casualty disaster using START triage, which client should receive a RED (Immediate) tag?',
    options: [
      'An adult with a respiratory rate of 34/min and a capillary refill of 3 seconds',
      'An adult with a closed forearm fracture who is able to walk to the waiting area',
      'An adult with an open tibia fracture, respiratory rate 18/min, and radial pulse present',
      'An adult who remains apneic and pulseless after manual airway opening',
    ],
    answer: 0,
    rationale:
      'Under START triage, respiratory rate > 30/min or capillary refill > 2 seconds indicates immediate life-threatening instability (RED tag). Walking wounded are GREEN; stable fractures are YELLOW; apneic despite airway positioning is BLACK.',
    principle: 'Triage',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 72',
  },
  {
    id: 'pri-10',
    prompt: 'Which client need should the nurse address first based on Maslow’s hierarchy?',
    options: [
      'A client feeling anxious about performing wound care at home tomorrow',
      'A post-operative client with acute urinary retention and 800 mL on bladder scan',
      'A client asking for assistance to call family members after surgery',
      'A client requesting a warm blanket because the room feels chilly',
    ],
    answer: 1,
    rationale:
      'Acute urinary retention threatens physiologic elimination and risks bladder distension or autonomic stress, taking priority over comfort, belonging, and learning needs.',
    principle: 'Maslow',
    reference: 'Kozier & Erb’s Fundamentals of Nursing, 11th ed.',
  },
  {
    id: 'pri-11',
    prompt: 'A client with Guillain-Barré syndrome reports ascending weakness now reaching the chest. Which assessment finding requires immediate action?',
    options: [
      'Tingling in both feet and loss of ankle reflexes',
      'Blood pressure of 136/84 mmHg and heart rate of 88 bpm',
      'Shallow respirations with a declining forced vital capacity',
      'Mild difficulty swallowing thick liquids at breakfast',
    ],
    answer: 2,
    rationale:
      'Ascending paralysis in Guillain-Barré syndrome can rapidly paralyze the diaphragm and intercostal muscles. Declining vital capacity and shallow breathing signal impending respiratory failure.',
    principle: 'ABC',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 65',
  },
  {
    id: 'pri-12',
    prompt: 'Five days after abdominal surgery, a client coughs and feels a "pop," with loops of bowel protruding from the incision. What is the nurse’s first action?',
    options: [
      'Gently push the bowel loops back into the abdominal cavity',
      'Place the client in high-Fowler’s position with legs extended',
      'Apply dry sterile gauze firmly over the incision with tape',
      'Cover the bowel with sterile normal saline-moistened gauze and flex the knees',
    ],
    answer: 3,
    rationale:
      'Wound evisceration requires keeping exposed viscera moist with sterile saline-soaked dressings and flexing the knees in low-Fowler’s to reduce abdominal tension while notifying the surgeon STAT. Never reinsert protruding organs.',
    principle: 'Safety',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 19',
  },
  {
    id: 'pri-13',
    prompt: 'A provider orders IV potassium chloride 20 mEq in 100 mL normal saline over 2 hours for hypokalemia. What must the nurse verify before starting the infusion?',
    options: [
      'Urine output is at least 30 mL/hr',
      'Serum sodium is above 140 mEq/L',
      'The client has eaten a potassium-rich meal',
      'The infusion pump is set to deliver as an IV push',
    ],
    answer: 0,
    rationale:
      'Potassium is excreted primarily by the kidneys. Confirming adequate renal function (urine output ≥ 30 mL/hr) before infusing IV KCl prevents life-threatening hyperkalemia. KCl is never given IV push.',
    principle: 'ADPIE',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 13',
  },
  {
    id: 'pri-14',
    prompt: 'Which client on the medical-surgical unit should the nurse assess first during morning rounds?',
    options: [
      'A client with chronic Alzheimer’s disease who is oriented only to person',
      'An older adult 2 days post-hip arthroplasty with new-onset confusion and restlessness',
      'A client with chronic kidney disease awaiting scheduled afternoon hemodialysis',
      'A client with chronic low back pain rating discomfort at 5/10',
    ],
    answer: 1,
    rationale:
      'Acute onset of confusion and restlessness after hip surgery is a red flag for acute hypoxia, pulmonary embolism, fat embolism, or sepsis, unlike stable chronic baseline conditions.',
    principle: 'Acute vs chronic',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 42',
  },
  {
    id: 'pri-15',
    prompt: 'Four clients present to the emergency department. Whom should the triage nurse prioritize first?',
    options: [
      'A 24-year-old with a swollen, bruised ankle after a basketball game',
      'A 40-year-old with a mild earache and temperature of 37.6°C',
      'A 58-year-old with crushing substernal chest pain and diaphoresis',
      'A 65-year-old requesting a refill of maintenance blood pressure medication',
    ],
    answer: 2,
    rationale:
      'Crushing substernal chest pain with diaphoresis indicates suspected acute coronary syndrome (STEMI/NSTEMI), requiring immediate ECG and cardiac intervention.',
    principle: 'Triage',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 27',
  },
  {
    id: 'pri-16',
    prompt: 'A client in the neurology ward begins having a generalized tonic-clonic seizure. What is the nurse’s priority action?',
    options: [
      'Insert a padded tongue blade between the client’s teeth',
      'Restrain the client’s arms and legs to prevent fractures',
      'Leave the bedside immediately to call the rapid response team',
      'Turn the client onto their side and protect the head from injury',
    ],
    answer: 3,
    rationale:
      'During an active seizure, safety and airway protection come first: turn the client to a side-lying position to prevent aspiration, loosen tight clothing, and cushion the head. Never force anything into the mouth or restrain limbs.',
    principle: 'Safety',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 61',
  },
  {
    id: 'pri-17',
    prompt: 'A nurse is caring for four clients with respiratory conditions. Which client requires immediate intervention?',
    options: [
      'A client with acute asthma whose loud wheezing suddenly stops and breath sounds become absent',
      'A client with pneumonia coughing up rust-colored sputum with SpO₂ 94%',
      'A client with chronic bronchitis using pursed-lip breathing during ambulation',
      'A client with a resolving pleural effusion reporting mild pleuritic discomfort',
    ],
    answer: 0,
    rationale:
      'Sudden disappearance of wheezing accompanied by absent breath sounds ("silent chest") in an acute asthma attack indicates severe bronchospasm with minimal air movement and impending respiratory arrest.',
    principle: 'ABC',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 24',
  },
  {
    id: 'pri-18',
    prompt: 'A client with type 1 diabetes is awake, diaphoretic, and shaky, with a capillary blood glucose of 48 mg/dL (2.7 mmol/L). What should the nurse do first?',
    options: [
      'Provide diabetic foot-care teaching before lunch arrives',
      'Administer 15 g of a fast-acting oral carbohydrate such as fruit juice',
      'Administer the scheduled morning dose of NPH insulin',
      'Ask the client to lie down and recheck blood glucose in 1 hour',
    ],
    answer: 1,
    rationale:
      'Acute hypoglycemia threatens cerebral glucose supply (physiologic priority). Because the client is awake and able to swallow, give 15 g of fast-acting oral carbohydrate immediately and recheck in 15 minutes.',
    principle: 'Maslow',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 51',
  },
  {
    id: 'pri-19',
    prompt: 'A pregnant client receiving IV magnesium sulfate for severe preeclampsia has a respiratory rate of 10/min and absent deep tendon reflexes. What is the nurse’s first action?',
    options: [
      'Increase the IV infusion rate to flush the kidneys',
      'Recheck the blood pressure in 30 minutes',
      'Stop the magnesium sulfate infusion immediately',
      'Place the client flat on her back and encourage coughing',
    ],
    answer: 2,
    rationale:
      'Bradypnea (< 12/min) and loss of deep tendon reflexes indicate magnesium sulfate toxicity. The nurse must immediately stop the infusion and prepare calcium gluconate as the antidote.',
    principle: 'ADPIE',
    reference: 'Pillitteri Maternal & Child Health Nursing, 9th ed.',
  },
  {
    id: 'pri-20',
    prompt: 'Which pediatric client should the nurse see first?',
    options: [
      'A 6-year-old with atopic dermatitis scratching dry patches on the elbows',
      'A 4-year-old with a mild clear rhinorrhea and temperature of 37.5°C',
      'A 2-year-old scheduled for a routine MMR booster immunization',
      'A 3-year-old sitting upright, drooling, with inspiratory stridor and high fever',
    ],
    answer: 3,
    rationale:
      'Tripod positioning, drooling, high fever, and stridor indicate acute epiglottitis, which can progress rapidly to complete airway obstruction. Keep the child calm and prepare for emergency airway management.',
    principle: 'Acute vs chronic',
    reference: 'Pillitteri Maternal & Child Health Nursing, 9th ed.',
  },
  {
    id: 'pri-21',
    prompt: 'An unconscious adult rescued from a motorcycle crash with suspected cervical spine injury is not breathing. How should the nurse open the airway?',
    options: [
      'Use a jaw-thrust maneuver without tilting the head',
      'Perform a head-tilt, chin-lift maneuver',
      'Place a pillow under the neck to extend the trachea',
      'Insert a nasogastric tube before ventilating',
    ],
    answer: 0,
    rationale:
      'When cervical spine injury is suspected, the jaw-thrust maneuver opens the airway while maintaining neutral cervical spine alignment and preventing secondary spinal cord injury.',
    principle: 'Safety',
    reference: 'AHA BLS / Brunner & Suddarth, 15th ed., Ch. 71',
  },
  {
    id: 'pri-22',
    prompt: 'Which obstetric client in the triage area should the nurse evaluate first?',
    options: [
      'A client at 10 weeks gestation with morning nausea and vomiting',
      'A client at 34 weeks gestation with painless, bright red vaginal bleeding',
      'A client at 32 weeks gestation reporting irregular painless uterine tightening',
      'A client at 28 weeks gestation arriving for a routine oral glucose tolerance test',
    ],
    answer: 1,
    rationale:
      'Painless bright red vaginal bleeding in the third trimester is classic for placenta previa and places both mother and fetus at risk for acute hemorrhage. Do not perform a digital vaginal exam.',
    principle: 'Triage',
    reference: 'Pillitteri Maternal & Child Health Nursing, 9th ed.',
  },
  {
    id: 'pri-23',
    prompt: 'A mechanically ventilated client’s high-pressure alarm sounds continuously and SpO₂ drops to 86%. What should the nurse do first?',
    options: [
      'Silence the alarm and document the SpO₂ reading',
      'Increase the PEEP setting on the ventilator panel',
      'Assess the client and check the endotracheal tube for secretions or kinks',
      'Disconnect the ventilator and leave to notify the respiratory therapist',
    ],
    answer: 2,
    rationale:
      'A high-pressure alarm indicates increased airway resistance (mucus plug, biting the tube, kinked tubing, or bronchospasm). Assess the client and clear any obstruction immediately; bag-valve-mask ventilate if distress persists.',
    principle: 'ABC',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 25',
  },
  {
    id: 'pri-24',
    prompt: 'Ten minutes after starting a unit of packed red blood cells, a client develops chills, fever (38.8°C), and flank pain. What is the nurse’s first action?',
    options: [
      'Administer acetaminophen and slow the transfusion rate',
      'Obtain a urine specimen and wait for lab results',
      'Flush the existing blood tubing with 5% dextrose in water',
      'Stop the blood transfusion immediately and keep the vein open with 0.9% NaCl',
    ],
    answer: 3,
    rationale:
      'Fever, chills, and flank pain indicate a suspected acute hemolytic transfusion reaction. Stopping the transfusion immediately prevents further incompatible blood from entering circulation.',
    principle: 'ADPIE',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 33',
  },
  {
    id: 'pri-25',
    prompt: 'Applying Maslow’s hierarchy, which client concern should the nurse address first?',
    options: [
      'A post-operative client with acute incisional pain (9/10) and BP 168/96 mmHg',
      'A client asking for help choosing low-sodium items on tomorrow’s menu',
      'A client requesting assistance to wash their hair before visitors arrive',
      'A client expressing boredom after 3 days on bed rest',
    ],
    answer: 0,
    rationale:
      'Severe acute pain elevates sympathetic tone and impairs deep breathing and recovery, placing physiologic comfort/stabilization ahead of routine education, grooming, or diversional needs.',
    principle: 'Maslow',
    reference: 'Kozier & Erb’s Fundamentals of Nursing, 11th ed.',
  },
  {
    id: 'pri-26',
    prompt: 'A client with a T4 spinal cord injury suddenly develops a pounding headache, BP 210/118 mmHg, bradycardia, and flushing above the injury level. What should the nurse do first?',
    options: [
      'Place the client in Trendelenburg position to improve cerebral flow',
      'Sit the client upright in high-Fowler’s position and check for bladder distension',
      'Administer IV atropine for the bradycardia',
      'Apply a warm blanket over the client’s lower extremities',
    ],
    answer: 1,
    rationale:
      'Autonomic dysreflexia is a hypertensive emergency in spinal cord injury above T6. Raising the head of the bed immediately lowers blood pressure while the nurse checks for the most common trigger: a kinked catheter or full bladder.',
    principle: 'Safety',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 63',
  },
  {
    id: 'pri-27',
    prompt: 'Which client on the vascular unit should the nurse assess first?',
    options: [
      'A client with chronic venous insufficiency with 2+ bilateral ankle edema',
      'A client with controlled hypertension due for morning antihypertensive teaching',
      'A client with deep vein thrombosis who suddenly develops dyspnea and pleuritic chest pain',
      'A client with peripheral arterial disease reporting calf cramping after walking 50 meters',
    ],
    answer: 2,
    rationale:
      'Sudden dyspnea and pleuritic chest pain in a client with DVT strongly suggest an acute pulmonary embolism, which is immediately life-threatening compared with chronic vascular findings.',
    principle: 'Acute vs chronic',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 30',
  },
  {
    id: 'pri-28',
    prompt: 'At a mass-casualty incident, which victim should be assigned a BLACK (Expectant) tag?',
    options: [
      'A victim with a respiratory rate of 28/min and a strong radial pulse',
      'A victim with an open femur fracture and intact distal pulses',
      'A victim with superficial facial lacerations who is walking and crying',
      'A victim who has no spontaneous respirations even after opening the airway',
    ],
    answer: 3,
    rationale:
      'In START disaster triage, a victim who remains apneic after manual airway repositioning is tagged BLACK (Expectant/Deceased) so limited rescuers can save viable red-tagged victims.',
    principle: 'Triage',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 72',
  },
  {
    id: 'pri-29',
    prompt: 'A client arrives in the emergency department with sudden right-sided weakness and slurred speech that began 45 minutes ago. What is the priority diagnostic action before thrombolytic therapy?',
    options: [
      'Obtain a STAT non-contrast CT scan of the head',
      'Schedule an outpatient carotid duplex ultrasound',
      'Administer oral aspirin 325 mg immediately',
      'Perform a lumbar puncture to check cerebrospinal fluid',
    ],
    answer: 0,
    rationale:
      'A STAT non-contrast head CT is mandatory first to differentiate ischemic from hemorrhagic stroke; giving thrombolytics or aspirin to a hemorrhagic stroke client would be fatal.',
    principle: 'ADPIE',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 62',
  },
  {
    id: 'pri-30',
    prompt: 'A client hospitalized with active pulmonary tuberculosis must be transported to radiology for a chest X-ray. Which infection-control measure is essential?',
    options: [
      'Place an N95 respirator on the client during transport',
      'Place a surgical mask on the client while staff wear N95 respirators',
      'Transport the client without a mask if the hallway is empty',
      'Keep the client on droplet precautions only',
    ],
    answer: 1,
    rationale:
      'Active TB requires airborne precautions. During essential transport, the client wears a standard surgical mask to contain respiratory droplets at the source, while healthcare staff wear fit-tested N95 respirators.',
    principle: 'Safety',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 23',
  },
  {
    id: 'pri-31',
    prompt: 'Two hours after a tonsillectomy, a child is swallowing frequently and repeatedly clearing the throat. What is the nurse’s priority action?',
    options: [
      'Offer red gelatin to soothe the throat',
      'Encourage the child to cough forcefully to clear mucus',
      'Inspect the posterior pharynx with a penlight for active bleeding',
      'Administer an oral analgesic and reassess in 1 hour',
    ],
    answer: 2,
    rationale:
      'Frequent swallowing and throat clearing after tonsillectomy are early signs of post-operative hemorrhage, which can compromise the airway. Inspect the throat immediately and notify the surgeon.',
    principle: 'ABC',
    reference: 'Pillitteri Maternal & Child Health Nursing, 9th ed.',
  },
  {
    id: 'pri-32',
    prompt: 'An agitated, malnourished client with severe alcohol use disorder requires IV dextrose for hypoglycemia. What must the nurse administer before or with the dextrose?',
    options: [
      'Oral lactulose',
      'IV furosemide',
      'Oral diazepam',
      'IV thiamine (vitamin B₁)',
    ],
    answer: 3,
    rationale:
      'Clients with chronic alcohol use disorder are severely thiamine-depleted. Infusing dextrose without thiamine precipitates acute Wernicke’s encephalopathy.',
    principle: 'Maslow',
    reference: "Videbeck's Psychiatric-Mental Health Nursing, 9th ed.",
  },
  {
    id: 'pri-33',
    prompt: 'Which orthopedic client should the nurse assess first?',
    options: [
      'A client 24 hours post-femur fracture with sudden dyspnea, confusion, and petechiae on the chest',
      'A client with chronic gout reporting mild toe stiffness in the morning',
      'A client 3 days post-wrist casting who has warm fingers and intact capillary refill',
      'A client scheduled for routine physical therapy after total knee replacement',
    ],
    answer: 0,
    rationale:
      'Dyspnea, altered mental status, and chest/axillary petechiae within 24–72 hours of a long-bone fracture are hallmark signs of fat embolism syndrome, an acute respiratory emergency.',
    principle: 'Acute vs chronic',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 42',
  },
  {
    id: 'pri-34',
    prompt: 'A client taking lithium carbonate has a serum lithium level of 1.8 mEq/L, coarse hand tremors, vomiting, and diarrhea. What should the nurse do first?',
    options: [
      'Administer the scheduled lithium dose with extra water',
      'Hold the lithium dose and notify the prescribing provider',
      'Restrict all sodium and fluid intake for 24 hours',
      'Reassure the client that these are harmless initial side effects',
    ],
    answer: 1,
    rationale:
      'Therapeutic lithium is 0.6–1.2 mEq/L; 1.8 mEq/L with coarse tremors and GI distress indicates lithium toxicity. Hold the drug immediately and notify the provider. Never restrict sodium/fluids, as hyponatremia worsens toxicity.',
    principle: 'Safety',
    reference: "Videbeck's Psychiatric-Mental Health Nursing, 9th ed.",
  },
  {
    id: 'pri-35',
    prompt: 'After spontaneous rupture of membranes, the nurse palpates a pulsating umbilical cord in the vagina. What is the nurse’s immediate priority action?',
    options: [
      'Attempt to push the cord back into the uterus',
      'Place the client supine with a pillow under her head',
      'Lift the fetal presenting part off the cord with a sterile gloved hand',
      'Document the fetal heart rate and recheck in 10 minutes',
    ],
    answer: 2,
    rationale:
      'Umbilical cord prolapse causes acute fetal hypoxia. The nurse must immediately insert a sterile gloved hand to elevate the presenting part off the cord while placing the mother in knee-chest or Trendelenburg position.',
    principle: 'Triage',
    reference: 'Pillitteri Maternal & Child Health Nursing, 9th ed.',
  },
  {
    id: 'pri-36',
    prompt: 'A client in diabetic ketoacidosis (DKA) has blood glucose 480 mg/dL, pH 7.18, and serum potassium 3.2 mEq/L. What is the priority before starting an IV regular insulin drip?',
    options: [
      'Administer sodium bicarbonate IV push immediately',
      'Restrict IV fluids until blood glucose falls below 250 mg/dL',
      'Start the insulin infusion at double the usual rate',
      'Infuse IV 0.9% NaCl and initiate potassium replacement as ordered',
    ],
    answer: 3,
    rationale:
      'Insulin drives potassium into cells, which would worsen existing hypokalemia (3.2 mEq/L) and trigger fatal cardiac arrhythmias. Fluid resuscitation and potassium correction must precede insulin when K⁺ < 3.3 mEq/L.',
    principle: 'ADPIE',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 51',
  },
  {
    id: 'pri-37',
    prompt: 'An unresponsive adult has no pulse and no breathing, and the cardiac monitor shows ventricular fibrillation. What is the priority intervention as soon as the defibrillator is ready?',
    options: [
      'Deliver an unsynchronized defibrillation shock immediately',
      'Administer IV atropine 1 mg before chest compressions',
      'Perform synchronized cardioversion at 50 joules',
      'Continue CPR without shocking because VF is non-shockable',
    ],
    answer: 0,
    rationale:
      'Ventricular fibrillation (and pulseless VT) are shockable rhythms. Immediate unsynchronized defibrillation combined with high-quality CPR offers the highest chance of restoring perfusing rhythm.',
    principle: 'ABC',
    reference: 'AHA ACLS Guidelines',
  },
  {
    id: 'pri-38',
    prompt: 'A client receiving chemotherapy has an absolute neutrophil count (ANC) of 300/mm³ and develops a temperature of 38.5°C (101.3°F). What is the nurse’s priority action?',
    options: [
      'Give acetaminophen and recheck the temperature in 4 hours',
      'Obtain blood cultures and notify the provider immediately for empiric IV antibiotics',
      'Encourage oral fluids and place the client in a cool bath',
      'Wait for a complete blood count tomorrow morning before calling',
    ],
    answer: 1,
    rationale:
      'Neutropenic fever (ANC < 500/mm³ with fever ≥ 38.0°C) is an oncologic emergency that can rapidly progress to septic shock. Obtain cultures and initiate broad-spectrum IV antibiotics STAT.',
    principle: 'Safety',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 16',
  },
  {
    id: 'pri-39',
    prompt: 'Which renal client should the nurse assess first?',
    options: [
      'A client with chronic kidney disease asking about low-phosphorus foods',
      'A client with a mature AV fistula awaiting scheduled afternoon hemodialysis',
      'A peritoneal dialysis client with cloudy dialysate effluent and abdominal pain',
      'A client with stage 2 CKD whose serum creatinine is stable at 1.4 mg/dL',
    ],
    answer: 2,
    rationale:
      'Cloudy dialysate effluent accompanied by abdominal pain is the cardinal sign of acute peritonitis, a serious complication of peritoneal dialysis requiring prompt culture and antibiotic therapy.',
    principle: 'Acute vs chronic',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 54',
  },
  {
    id: 'pri-40',
    prompt: 'A post-operative client has a surgical dressing saturated with bright red blood, BP 84/52 mmHg, and HR 122 bpm. What is the nurse’s priority action?',
    options: [
      'Document the vital signs and recheck in 30 minutes',
      'Remove the entire surgical dressing to count the sutures',
      'Place the client in high-Fowler’s position to ease breathing',
      'Reinforce the dressing, open/increase IV crystalloids, and notify the surgeon STAT',
    ],
    answer: 3,
    rationale:
      'Hypotension, tachycardia, and active bleeding indicate hypovolemic shock (circulation priority). Reinforce—do not strip—the dressing, support intravascular volume with IV fluids, and alert the surgeon immediately.',
    principle: 'Maslow',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 14',
  },
];
