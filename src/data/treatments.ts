/**
 * Treatment content. One entry = one page at /treatments/<slug>.
 * Written in plain language for patients. No prices (team decision).
 * TODO: the doctor should read and approve every entry before launch.
 */

export type Treatment = {
  slug: string;
  name: string;
  /** Short name used in WhatsApp messages and cards. */
  short: string;
  /** 3–5 word line for cards. */
  tagline: string;
  icon: string;
  summary: string;
  /** SEO title phrase, e.g. "Root Canal Treatment in Jammu". */
  seoTitle: string;
  whatItIs: string[];
  signs: string[];
  steps: { title: string; text: string }[];
  visits: string;
  timePerVisit: string;
  aftercare: string[];
  faqs: { q: string; a: string }[];
};

export const treatments: Treatment[] = [
  {
    slug: 'dental-checkup-cleaning',
    name: 'Dental Checkup & Cleaning',
    short: 'Checkup & Cleaning',
    tagline: 'Exam, scaling and polishing',
    icon: 'sparkle',
    summary: 'A full examination and professional cleaning to remove tartar, stains and the early signs of gum disease.',
    seoTitle: 'Dental Checkup & Teeth Cleaning in Jammu',
    whatItIs: [
      'A checkup is a complete look at your teeth, gums, tongue and bite. If needed, a small digital X-ray shows problems between teeth or under old fillings that cannot be seen by eye.',
      'Cleaning (scaling and polishing) removes hardened tartar that brushing cannot. It keeps gums healthy and is the simplest way to prevent cavities, bad breath and bleeding gums.',
    ],
    signs: ['It has been more than six months since your last visit', 'Gums bleed when you brush', 'Bad breath that does not go away', 'Yellow or brown deposits near the gum line', 'Sensitivity to cold or sweet'],
    steps: [
      { title: 'Talk', text: 'We ask about any pain, medical conditions and medicines you take.' },
      { title: 'Examine', text: 'The dentist checks each tooth and your gums, and takes an X-ray only if it is needed.' },
      { title: 'Clean', text: 'An ultrasonic scaler removes tartar, then teeth are polished smooth.' },
      { title: 'Plan', text: 'You get a clear explanation of what is healthy and what, if anything, needs attention.' },
    ],
    visits: 'Usually 1 visit',
    timePerVisit: '30–45 minutes',
    aftercare: ['Mild sensitivity for a day or two is normal', 'Brush twice a day with a soft brush and fluoride toothpaste', 'Return every 6 months for a checkup'],
    faqs: [
      { q: 'Does cleaning damage the enamel?', a: 'No. Scaling removes tartar sitting on the tooth, not the enamel itself. Teeth may feel slightly sensitive for a short time because the tartar that covered them is gone.' },
      { q: 'Why do my gums bleed during cleaning?', a: 'Bleeding usually means the gums are inflamed because of tartar. Once the tartar is removed and you brush well, the bleeding normally settles within a week or two.' },
      { q: 'How often should I get a checkup?', a: 'Every six months for most people. The dentist may suggest a different interval based on your gums and history.' },
    ],
  },
  {
    slug: 'root-canal-treatment',
    name: 'Root Canal Treatment',
    short: 'Root Canal (RCT)',
    tagline: 'Save an infected tooth comfortably',
    icon: 'root',
    summary: 'Saves a badly decayed or infected tooth by cleaning out the infection from inside the root, without removing the tooth.',
    seoTitle: 'Root Canal Treatment (RCT) in Jammu',
    whatItIs: [
      'Inside every tooth is soft tissue called the pulp. When deep decay or a crack lets bacteria reach it, the pulp becomes infected and painful.',
      'In a root canal treatment the infected pulp is removed, the canals are cleaned and shaped, and then sealed. The tooth stays in your mouth and keeps working. Most treated teeth are covered with a crown afterwards for strength.',
    ],
    signs: ['Strong toothache, especially at night', 'Pain that lingers after hot or cold food', 'Pain when biting', 'Swelling or a pimple on the gum near a tooth', 'A tooth that has turned dark'],
    steps: [
      { title: 'Numb the area', text: 'Local anaesthesia makes the procedure comfortable. Most patients say it feels like a filling.' },
      { title: 'Clean the canals', text: 'The infected pulp is removed and the canals are cleaned with fine rotary instruments.' },
      { title: 'Seal', text: 'The canals are filled and sealed to stop bacteria getting back in.' },
      { title: 'Protect', text: 'A crown is usually placed to protect the tooth from breaking.' },
    ],
    visits: '1 to 3 visits, depending on the infection',
    timePerVisit: '45–90 minutes',
    aftercare: ['Some soreness for 2–3 days is normal; take medicines as advised', 'Avoid chewing hard food on that side until the crown is placed', 'Brush and floss as usual'],
    faqs: [
      { q: 'Is root canal treatment painful?', a: 'With modern anaesthesia and rotary instruments, the treatment itself is usually no more uncomfortable than a filling. It relieves the pain the infection was causing.' },
      { q: 'Can it be done in a single visit?', a: 'Often, yes. If there is a lot of infection or swelling, the dentist may split it into two or three visits so the tooth can settle in between.' },
      { q: 'Why not just remove the tooth?', a: 'Keeping your natural tooth is almost always better for chewing and for the bone. Replacing a removed tooth with an implant or bridge takes more time and cost.' },
      { q: 'Do I need a crown after RCT?', a: 'Back teeth almost always need one, because a treated tooth becomes more brittle. The dentist will tell you what suits your tooth.' },
    ],
  },
  {
    slug: 'dental-implants',
    name: 'Dental Implants',
    short: 'Dental Implants',
    tagline: 'Fixed, natural-looking new teeth',
    icon: 'implant',
    summary: 'A fixed, natural-looking replacement for one or more missing teeth, anchored in the jawbone like a real root.',
    seoTitle: 'Dental Implants in Jammu',
    whatItIs: [
      'An implant is a small titanium post placed in the jawbone where a tooth is missing. Over a few months the bone bonds to it, and a crown is fixed on top.',
      'Implants do not need support from neighbouring teeth, do not come out like dentures, and help preserve the jawbone.',
    ],
    signs: ['One or more missing teeth', 'Loose or uncomfortable dentures', 'A tooth that cannot be saved and needs removal', 'Difficulty chewing on one side'],
    steps: [
      { title: 'Assess', text: 'Examination and an X-ray or scan check the bone and your general health.' },
      { title: 'Place the implant', text: 'Under local anaesthesia, the implant post is placed in the bone.' },
      { title: 'Healing', text: 'The bone bonds with the implant, usually over 2 to 4 months.' },
      { title: 'Fix the crown', text: 'A custom crown matched to your teeth is attached to the implant.' },
    ],
    visits: '3 to 5 visits over 2–4 months',
    timePerVisit: '30–90 minutes',
    aftercare: ['Soft food for a few days after placement', 'Do not smoke, as it slows healing', 'Clean around the implant like a natural tooth', 'Regular checkups keep the implant healthy'],
    faqs: [
      { q: 'Am I too old for implants?', a: 'Age alone is rarely a barrier. What matters is the bone and your general health, including conditions like diabetes being under control.' },
      { q: 'How long does an implant last?', a: 'With good cleaning and regular checkups, implants can last for many years, often decades.' },
      { q: 'Does the procedure hurt?', a: 'It is done under local anaesthesia. Most people describe mild soreness for a few days, manageable with ordinary painkillers.' },
    ],
  },
  {
    slug: 'braces-aligners',
    name: 'Braces & Clear Aligners',
    short: 'Braces & Aligners',
    tagline: 'Straighter teeth, braces or clear',
    icon: 'braces',
    summary: 'Straightens crowded, gapped or crooked teeth and corrects the bite, with metal, ceramic or clear removable aligners.',
    seoTitle: 'Braces & Clear Aligners in Jammu',
    whatItIs: [
      'Braces use small brackets and a wire to move teeth gradually into the right position. Ceramic braces are tooth-coloured and less visible.',
      'Clear aligners are a series of transparent trays you change every one to two weeks. They are nearly invisible and can be removed to eat and brush.',
    ],
    signs: ['Crowded or overlapping teeth', 'Gaps between teeth', 'Upper teeth sticking out', 'Teeth that do not meet properly when biting'],
    steps: [
      { title: 'Consultation', text: 'Photos, X-rays and an examination to understand your bite.' },
      { title: 'Plan', text: 'You see the options and expected duration before deciding.' },
      { title: 'Treatment', text: 'Braces are fitted, or the first aligners are given. Regular adjustment visits follow.' },
      { title: 'Retainers', text: 'After treatment, retainers keep teeth in their new position.' },
    ],
    visits: 'A visit every 4–6 weeks during treatment',
    timePerVisit: '20–45 minutes',
    aftercare: ['Avoid hard and sticky food with braces', 'Wear aligners about 22 hours a day', 'Wear retainers as advised after treatment'],
    faqs: [
      { q: 'How long does treatment take?', a: 'Commonly 12 to 24 months, depending on how much the teeth need to move. You will get an estimate at the consultation.' },
      { q: 'Is there an age limit?', a: 'No. Children, teenagers and adults can all be treated. The ideal time for a first check in children is around age 7–8.' },
      { q: 'Braces or aligners: which is better?', a: 'Both work well for many cases. Aligners are less visible and removable; braces suit some complex movements better. The dentist will advise based on your teeth.' },
    ],
  },
  {
    slug: 'crowns-bridges',
    name: 'Crowns & Bridges',
    short: 'Crowns & Bridges',
    tagline: 'Restore broken or missing teeth',
    icon: 'crown',
    summary: 'Caps that restore broken or weak teeth, and fixed bridges that replace missing teeth using the teeth on either side.',
    seoTitle: 'Dental Crowns & Bridges in Jammu',
    whatItIs: [
      'A crown is a cap that covers a damaged tooth completely, restoring its shape, strength and appearance. Crowns can be metal-ceramic, full ceramic or zirconia.',
      'A bridge replaces a missing tooth by attaching an artificial tooth to crowns on the teeth next to the gap. It is fixed and does not come out.',
    ],
    signs: ['A tooth that is broken or heavily filled', 'After root canal treatment', 'A missing tooth with healthy teeth on both sides', 'Discoloured or misshapen teeth'],
    steps: [
      { title: 'Prepare', text: 'The tooth is shaped under local anaesthesia so the crown fits over it.' },
      { title: 'Measure', text: 'An impression or scan is taken and the shade is matched to your teeth.' },
      { title: 'Temporary', text: 'A temporary crown protects the tooth while the final one is made.' },
      { title: 'Fix', text: 'The final crown or bridge is checked for fit and bite, then cemented.' },
    ],
    visits: 'Usually 2 visits',
    timePerVisit: '30–60 minutes',
    aftercare: ['Avoid sticky food while the temporary crown is on', 'Clean under a bridge with floss threaders or a water flosser', 'Avoid biting very hard objects'],
    faqs: [
      { q: 'Which crown material is best?', a: 'Zirconia and full-ceramic crowns look the most natural; metal-ceramic is strong and economical. The best choice depends on the tooth and your preference.' },
      { q: 'Bridge or implant?', a: 'A bridge is quicker but needs the neighbouring teeth to be shaped. An implant does not touch other teeth. The dentist will explain which suits you.' },
    ],
  },
  {
    slug: 'tooth-extraction',
    name: 'Tooth Extraction & Wisdom Teeth',
    short: 'Extraction / Wisdom Tooth',
    tagline: 'Gentle removal, quick recovery',
    icon: 'extract',
    summary: 'Gentle removal of teeth that cannot be saved, including impacted wisdom teeth that cause pain or swelling.',
    seoTitle: 'Tooth Extraction & Wisdom Tooth Removal in Jammu',
    whatItIs: [
      'Removing a tooth is always the last option, used when a tooth is too damaged or loose to save, or when it is crowding other teeth.',
      'Wisdom teeth often do not have enough room to come out fully. They can get stuck (impacted), trap food, and cause repeated pain or swelling. Removing them prevents these problems.',
    ],
    signs: ['Pain or swelling at the back of the jaw', 'A wisdom tooth partly through the gum', 'A broken tooth that cannot be restored', 'A very loose tooth'],
    steps: [
      { title: 'X-ray', text: 'An X-ray shows the position of the roots, especially for wisdom teeth.' },
      { title: 'Numb', text: 'Local anaesthesia makes the area completely numb.' },
      { title: 'Remove', text: 'The tooth is removed gently. Impacted teeth may need a small cut in the gum and a few stitches.' },
      { title: 'Recover', text: 'You get written aftercare instructions and medicines if needed.' },
    ],
    visits: '1 visit, plus a review if stitches were placed',
    timePerVisit: '20–60 minutes',
    aftercare: ['Bite on the gauze for 30–45 minutes', 'No spitting, rinsing or straws for 24 hours', 'Cold, soft food on the first day', 'Do not smoke for at least 3 days'],
    faqs: [
      { q: 'Should all wisdom teeth be removed?', a: 'No. Wisdom teeth that are fully out, healthy and easy to clean can stay. Removal is advised when they cause pain, infection or damage to nearby teeth.' },
      { q: 'How long does recovery take?', a: 'Simple extractions usually heal comfortably in a few days. Wisdom tooth surgery may cause swelling for 3–5 days.' },
    ],
  },
  {
    slug: 'teeth-whitening',
    name: 'Teeth Whitening & Smile Design',
    short: 'Teeth Whitening',
    tagline: 'Brighter smile in one visit',
    icon: 'smile',
    summary: 'Professional whitening, veneers and small cosmetic fixes to brighten teeth and improve the shape of your smile.',
    seoTitle: 'Teeth Whitening & Smile Design in Jammu',
    whatItIs: [
      'Professional whitening lightens stains from tea, coffee, tobacco and age using a whitening gel applied safely by the dentist.',
      'Smile design can also include tooth-coloured bonding to close small gaps or repair chips, and veneers, thin shells that cover the front of teeth to change their colour or shape.',
    ],
    signs: ['Yellow or stained teeth', 'Small chips or gaps', 'Uneven tooth shape or size', 'An important event coming up'],
    steps: [
      { title: 'Check', text: 'Teeth and gums are checked first; cleaning is done if needed.' },
      { title: 'Shade', text: 'The current shade is recorded and a realistic result is discussed.' },
      { title: 'Treat', text: 'Gums are protected and the whitening gel is applied in short sessions.' },
      { title: 'Maintain', text: 'You get tips to keep the result for longer.' },
    ],
    visits: '1 to 2 visits',
    timePerVisit: '45–90 minutes',
    aftercare: ['Avoid tea, coffee and coloured food for 48 hours', 'Temporary sensitivity is normal', 'Avoid tobacco to keep the shade'],
    faqs: [
      { q: 'Is whitening safe for my teeth?', a: 'Yes, when done under a dentist’s supervision with the correct concentration. It does not harm enamel. Some short-term sensitivity is common.' },
      { q: 'Will crowns or fillings whiten too?', a: 'No. Whitening only works on natural teeth. Old fillings or crowns may need replacing to match the new shade.' },
    ],
  },
  {
    slug: 'kids-dentistry',
    name: "Kids' Dentistry",
    short: "Kids' Dentistry",
    tagline: 'Gentle care for little smiles',
    icon: 'child',
    summary: 'Friendly, patient care for children: checkups, fillings, fluoride, sealants and guidance for parents.',
    seoTitle: "Children's Dentist in Jammu",
    whatItIs: [
      'Milk teeth matter. They help children chew, speak clearly, and hold space for permanent teeth. Decay in milk teeth can cause pain and affect the teeth that follow.',
      'We keep children’s visits short, explain everything in simple words, and go at the child’s pace so they grow up comfortable at the dentist.',
    ],
    signs: ['First visit by the first birthday or when the first tooth appears', 'Black spots or holes in teeth', 'Child complains of pain while eating', 'Thumb sucking beyond age 4', 'Crooked teeth coming in'],
    steps: [
      { title: 'Meet', text: 'A relaxed introduction so the child gets to know the clinic.' },
      { title: 'Check', text: 'A gentle examination of the teeth and bite.' },
      { title: 'Protect', text: 'Fluoride varnish and pit-and-fissure sealants help prevent cavities.' },
      { title: 'Guide', text: 'Parents get advice on brushing, diet and habits.' },
    ],
    visits: 'Every 6 months for checkups',
    timePerVisit: '20–40 minutes',
    aftercare: ['Brush twice daily with a rice-grain smear of fluoride toothpaste (under 3) or a pea-size amount (3+)', 'Limit sweets and sticky snacks between meals', 'No milk bottle in bed at night'],
    faqs: [
      { q: 'Do milk teeth really need fillings?', a: 'Yes. Untreated cavities in milk teeth can cause pain, infection and early loss of the tooth, which can affect how permanent teeth come in.' },
      { q: 'My child is scared. What should I do?', a: 'Tell us beforehand. We start with a short, no-treatment visit, use simple words and let the child see and touch the instruments.' },
    ],
  },
  {
    slug: 'dentures',
    name: 'Dentures',
    short: 'Dentures',
    tagline: 'Comfortable, secure replacements',
    icon: 'denture',
    summary: 'Comfortable complete or partial dentures, and implant-supported dentures that stay firmly in place.',
    seoTitle: 'Dentures in Jammu',
    whatItIs: [
      'Dentures are removable replacements for missing teeth. Complete dentures replace all teeth in a jaw; partial dentures fill gaps when some natural teeth remain.',
      'Implant-supported dentures clip onto two or more implants, so they do not slip while eating or speaking.',
    ],
    signs: ['Several or all teeth missing', 'Difficulty chewing or speaking', 'Old dentures that are loose or painful', 'Sunken appearance of cheeks and lips'],
    steps: [
      { title: 'Measure', text: 'Impressions of the gums and jaw relations are recorded.' },
      { title: 'Try-in', text: 'You try a wax version to check fit, bite and appearance before the final one is made.' },
      { title: 'Deliver', text: 'The final denture is fitted and adjusted.' },
      { title: 'Adjust', text: 'Follow-up visits fix any sore spots as you get used to it.' },
    ],
    visits: '4 to 5 visits',
    timePerVisit: '20–45 minutes',
    aftercare: ['Remove and clean dentures every day', 'Take them out at night to rest the gums', 'Get them checked once a year'],
    faqs: [
      { q: 'How long does it take to get used to dentures?', a: 'Most people adjust within a few weeks. Start with soft food cut into small pieces, and speaking practice helps.' },
      { q: 'Can loose dentures be fixed?', a: 'Often they can be relined to fit better. If they keep slipping, implant-supported dentures are a lasting solution.' },
    ],
  },
];

/** "What brings you in?" groups on the homepage: treatments by the patient's problem. */
export const concerns = [
  { label: 'Tooth pain', hint: 'Toothache, sensitivity, swelling', slugs: ['root-canal-treatment', 'tooth-extraction', 'dental-checkup-cleaning'] },
  { label: 'Missing teeth', hint: 'Gaps, loose dentures', slugs: ['dental-implants', 'crowns-bridges', 'dentures'] },
  { label: 'Crooked teeth', hint: 'Crowding, gaps, bite', slugs: ['braces-aligners'] },
  { label: 'Brighter smile', hint: 'Stains, chips, shape', slugs: ['teeth-whitening', 'dental-checkup-cleaning', 'crowns-bridges'] },
  { label: 'For my child', hint: 'First visit, cavities, habits', slugs: ['kids-dentistry'] },
  { label: 'Bleeding gums', hint: 'Bad breath, tartar', slugs: ['dental-checkup-cleaning'] },
];

export function getTreatment(slug: string) {
  return treatments.find((t) => t.slug === slug);
}
