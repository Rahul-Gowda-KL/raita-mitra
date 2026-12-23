// Verified official-source reference catalog of Karnataka State and Central Government
// schemes applicable to Karnataka farmers and allied-sector beneficiaries.
//
// IMPORTANT DATA INTEGRITY RULES:
// - Zero invented benefit amounts, deadlines, or eligibility rules.
// - Where rates vary by district/season/notification, we explicitly direct users
//   to verify current figures on the official government portal linked for each scheme.
// - All legal eligibility wording carries a verification reminder.

export const VERIFIED_LAST_DATE = '2026-12-23';

export const VERIFIED_SCHEMES = [
  {
    id: 'pm-kisan',
    featured: true,
    level: 'central',
    categoryId: 'agriculture-crops',
    beneficiaries: ['farmers', 'small-marginal', 'women-farmers'],
    name: {
      en: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
      kn: 'ಪಿಎಂ-ಕಿಸಾನ್ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ)',
    },
    shortTitle: {
      en: 'PM-KISAN Income Support',
      kn: 'ಪಿಎಂ-ಕಿಸಾನ್ ಆದಾಯ ನೆರವು',
    },
    department: {
      en: 'Ministry of Agriculture & Farmers Welfare, Government of India',
      kn: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: '₹6,000 / year (3 × ₹2,000)',
      kn: 'ವರ್ಷಕ್ಕೆ ₹6,000 (3 ಕಂತುಗಳಲ್ಲಿ ತಲಾ ₹2,000)',
    },
    overview: {
      en: 'Central sector direct income support scheme providing financial assistance to eligible landholding farmer families across India, including Karnataka, to meet agricultural and household input needs.',
      kn: 'ಕರ್ನಾಟಕ ಸೇರಿದಂತೆ ದೇಶಾದ್ಯಂತ ಅರ್ಹ ಭೂಮಾಲೀಕ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಕೃಷಿ ವೆಚ್ಚಗಳನ್ನು ನಿರ್ವಹಿಸಲು ನೇರ ಆದಾಯ ಬೆಂಬಲ ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        '₹6,000 per year transferred in three equal four-monthly installments of ₹2,000 each.',
        'Paid directly into the Aadhaar-seeded bank account via Direct Benefit Transfer (DBT).',
      ],
      kn: [
        'ವರ್ಷಕ್ಕೆ ₹6,000 ಮೊತ್ತವನ್ನು ನಾಲ್ಕು ತಿಂಗಳಿಗೊಮ್ಮೆ ₹2,000 ರಂತೆ ಮೂರು ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ ನೀಡಲಾಗುತ್ತದೆ.',
        'ನೇರ ನಗದು ವರ್ಗಾವಣೆ (DBT) ಮೂಲಕ ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.',
      ],
    },
    eligibility: {
      en: [
        'Cultivable landholding farmer families whose names appear in state land records (RTC/Pahani in Karnataka).',
        'Mandatory e-KYC and Aadhaar-bank account seeding required to receive installments.',
        'Institutional landholders, serving/retired government employees (above specified exclusion thresholds), and income-tax payers are excluded—verify exact exclusion rules on pmkisan.gov.in.',
      ],
      kn: [
        'ರಾಜ್ಯ ಭೂ ದಾಖಲೆಗಳಲ್ಲಿ (ಕರ್ನಾಟಕದಲ್ಲಿ RTC/ಪಹಣಿ) ಹೆಸರು ಹೊಂದಿರುವ ಕೃಷಿ ಭೂಮಾಲೀಕ ರೈತ ಕುಟುಂಬಗಳು.',
        'ಕಂತುಗಳನ್ನು ಪಡೆಯಲು e-KYC ಮತ್ತು ಆಧಾರ್-ಬ್ಯಾಂಕ್ ಖಾತೆ ಜೋಡಣೆ ಕಡ್ಡಾಯ.',
        'ಸರ್ಕಾರಿ ಉದ್ಯೋಗಿಗಳು (ನಿಗದಿತ ವಿನಾಯಿತಿ ಹೊರತುಪಡಿಸಿ), ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು ಮುಂತಾದವರು ಅನರ್ಹರು—ನಿಖರ ನಿಯಮಗಳನ್ನು pmkisan.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Land Record (RTC / Pahani)', 'FRUITS ID (Karnataka)', 'Aadhaar-linked Bank Passbook', 'Active Mobile Number for e-KYC'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಭೂ ದಾಖಲೆ (RTC / ಪಹಣಿ)', 'ಫ್ರೂಟ್ಸ್ (FRUITS) ಗುರುತಿನ ಸಂಖ್ಯೆ', 'ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'e-KYC ಗಾಗಿ ಸಕ್ರಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ'],
    },
    steps: {
      en: [
        'Visit the official portal pmkisan.gov.in or your nearest CSC / Raitha Samparka Kendra (RSK).',
        'Select "New Farmer Registration" and enter your Aadhaar number and state (Karnataka).',
        'Fill in land survey details matching your RTC/Pahani and FRUITS ID.',
        'Complete e-KYC using Aadhaar OTP or biometric verification at a CSC.',
        'Track approval and installment status using "Know Your Status" on pmkisan.gov.in.',
      ],
      kn: [
        'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ pmkisan.gov.in ಅಥವಾ ಸಮೀಪದ CSC / ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರಕ್ಕೆ (RSK) ಭೇಟಿ ನೀಡಿ.',
        '"New Farmer Registration" ಆಯ್ಕೆಮಾಡಿ, ಆಧಾರ್ ಸಂಖ್ಯೆ ಮತ್ತು ಕರ್ನಾಟಕ ರಾಜ್ಯವನ್ನು ನಮೂದಿಸಿ.',
        'ನಿಮ್ಮ ಪಹಣಿ (RTC) ಮತ್ತು FRUITS ID ಯೊಂದಿಗೆ ಹೊಂದಾಣಿಕೆಯಾಗುವ ಭೂ ಸರ್ವೆ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.',
        'ಆಧಾರ್ OTP ಅಥವಾ CSC ಕೇಂದ್ರದಲ್ಲಿ ಬಯೋಮೆಟ್ರಿಕ್ ಮೂಲಕ e-KYC ಪೂರ್ಣಗೊಳಿಸಿ.',
        'pmkisan.gov.in ನಲ್ಲಿ "Know Your Status" ಮೂಲಕ ಅರ್ಜಿ ಮತ್ತು ಕಂತುಗಳ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://pmkisan.gov.in',
    sourceUrl: 'https://pmkisan.gov.in',
    sourceLabel: 'pmkisan.gov.in (Official Central Portal)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['pm kisan', 'income support', '6000', 'dbt', 'ಪಿಎಂ ಕಿಸಾನ್', 'ರೈತ ಸಮ್ಮಾನ್', 'ಆದಾಯ ನೆರವು'],
  },
  {
    id: 'raitha-siri',
    featured: true,
    level: 'state',
    categoryId: 'agriculture-crops',
    beneficiaries: ['farmers', 'small-marginal', 'women-farmers', 'sc-st'],
    name: {
      en: 'Raitha Siri Scheme (Minor Millet Incentive)',
      kn: 'ರೈತ ಸಿರಿ ಯೋಜನೆ (ಸಿರಿಧಾನ್ಯ ಪ್ರೋತ್ಸಾಹಧನ)',
    },
    shortTitle: {
      en: 'Raitha Siri (Siridhanya)',
      kn: 'ರೈತ ಸಿರಿ (ಸಿರಿಧಾನ್ಯ)',
    },
    department: {
      en: 'Department of Agriculture, Government of Karnataka',
      kn: 'ಕೃಷಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: '₹10,000 / hectare (max 2 ha)',
      kn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ ₹10,000 (ಗರಿಷ್ಠ 2 ಹೆಕ್ಟೇರ್)',
    },
    overview: {
      en: 'Karnataka State incentive encouraging farmers to grow water-saving minor millets (Siridhanya) such as Foxtail millet (Navane), Little millet (Same), and Kodo millet (Harka) to support climate-resilient farming.',
      kn: 'ನೀರಾವರಿ ಕೊರತೆಯನ್ನು ಎದುರಿಸಲು ಮತ್ತು ಸಿರಿಧಾನ್ಯಗಳ (ನವಣೆ, ಸಾಮೆ, ಹಾರಕ ಮುಂತಾದವು) ಬೇಸಾಯವನ್ನು ಉತ್ತೇಜಿಸಲು ಕರ್ನಾಟಕ ಸರ್ಕಾರ ನೀಡುವ ಪ್ರೋತ್ಸಾಹಧನ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        '₹10,000 per hectare financial assistance, typically capped at up to 2 hectares per farmer (up to ₹20,000 total).',
        'Disbursed directly into the beneficiary’s Aadhaar-linked bank account through DBT.',
      ],
      kn: [
        'ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ ₹10,000 ಆರ್ಥಿಕ ನೆರವು, ಸಾಮಾನ್ಯವಾಗಿ ರೈತರಿಗೆ ಗರಿಷ್ಠ 2 ಹೆಕ್ಟೇರ್‌ವರೆಗೆ (ಗರಿಷ್ಠ ₹20,000).',
        'DBT ಮೂಲಕ ನೇರವಾಗಿ ಫಲಾನುಭವಿಯ ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ವರ್ಗಾವಣೆಯಾಗುತ್ತದೆ.',
      ],
    },
    eligibility: {
      en: [
        'Resident farmer of Karnataka cultivating notified minor millets (Siridhanya).',
        'Cultivated millet crop must be recorded in the official Government Crop Survey (Bele Samikshe).',
        'Must hold a valid FRUITS Farmer ID (FID). Farmers receiving duplicate millet demonstration grants in the same year may be excluded—verify seasonal guidelines at your RSK.',
      ],
      kn: [
        'ನಿಗದಿತ ಸಿರಿಧಾನ್ಯಗಳನ್ನು ಬೆಳೆಯುವ ಕರ್ನಾಟಕದ ರೈತರು.',
        'ಬೆಳೆದ ಸಿರಿಧಾನ್ಯ ಬೆಳೆ ಅಧಿಕೃತ ಬೆಳೆ ಸಮೀಕ್ಷೆಯಲ್ಲಿ (Bele Samikshe) ದಾಖಲಾಗಿರಬೇಕು.',
        'ಮಾನ್ಯವಾದ FRUITS ಗುರುತಿನ ಸಂಖ್ಯೆ (FID) ಹೊಂದಿರಬೇಕು. ಒಂದೇ ವರ್ಷದಲ್ಲಿ ಇತರ ಸಿರಿಧಾನ್ಯ ಅನುದಾನ ಪಡೆದವರ ನಿಯಮಗಳನ್ನು RSK ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ.',
      ],
    },
    documents: {
      en: ['FRUITS Farmer ID (FID)', 'Aadhaar Card', 'RTC / Pahani land record', 'Bele Samikshe (Crop Survey) record', 'Aadhaar-linked Bank Passbook'],
      kn: ['FRUITS ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ (FID)', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'RTC / ಪಹಣಿ ಭೂ ದಾಖಲೆ', 'ಬೆಳೆ ಸಮೀಕ್ಷೆ ದಾಖಲೆ', 'ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    steps: {
      en: [
        'Ensure your land and bank account are registered on the FRUITS portal (fruits.karnataka.gov.in).',
        'Verify your minor millet sowing details are accurately captured in the Karnataka Crop Survey (Bele Samikshe).',
        'Check seasonal notification and eligibility with your local Raitha Samparka Kendra (RSK).',
        'DBT disbursement is processed by the Agriculture Department after verification.',
      ],
      kn: [
        'ನಿಮ್ಮ ಭೂಮಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ FRUITS ಪೋರ್ಟಲ್‌ನಲ್ಲಿ (fruits.karnataka.gov.in) ನೋಂದಾಯಿತವಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿ.',
        'ಸಿರಿಧಾನ್ಯ ಬಿತ್ತನೆ ವಿವರಗಳು ಕರ್ನಾಟಕ ಬೆಳೆ ಸಮೀಕ್ಷೆಯಲ್ಲಿ ಸರಿಯಾಗಿ ದಾಖಲಾಗಿರುವುದನ್ನು ಪರಿಶೀಲಿಸಿ.',
        'ಸಮೀಪದ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದಲ್ಲಿ (RSK) ಪ್ರಸಕ್ತ ಸಾಲಿನ ಅಧಿಸೂಚನೆಯನ್ನು ದೃಢೀಕರಿಸಿ.',
        'ಪರಿಶೀಲನೆಯ ನಂತರ ಕೃಷಿ ಇಲಾಖೆಯು ನೇರ DBT ಮೂಲಕ ಹಣ ಜಮೆ ಮಾಡುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://raitamitra.karnataka.gov.in',
    sourceUrl: 'https://raitamitra.karnataka.gov.in',
    sourceLabel: 'raitamitra.karnataka.gov.in (Dept. of Agriculture, Karnataka)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['raitha siri', 'millet', 'siridhanya', 'navane', 'same', 'harka', 'ರೈತ ಸಿರಿ', 'ಸಿರಿಧಾನ್ಯ', 'ನವಣೆ', 'ಸಾಮೆ'],
  },
  {
    id: 'pashu-bhagya',
    featured: true,
    level: 'state',
    categoryId: 'animal-husbandry',
    beneficiaries: ['livestock-owners', 'dairy-farmers', 'small-marginal', 'sc-st', 'women-farmers'],
    name: {
      en: 'Pashu Bhagya Scheme',
      kn: 'ಪಶು ಭಾಗ್ಯ ಯೋಜನೆ',
    },
    shortTitle: {
      en: 'Pashu Bhagya Livestock Support',
      kn: 'ಪಶು ಭಾಗ್ಯ ಜಾನುವಾರು ನೆರವು',
    },
    department: {
      en: 'Department of Animal Husbandry & Veterinary Services, Karnataka',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಮತ್ತು ಪಶುವೈದ್ಯಕೀಯ ಸೇವಾ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: '25%–50% subsidy (loans up to ₹1.20 lakh)',
      kn: 'ಶೇ. 25%–50% ಸಹಾಯಧನ (₹1.20 ಲಕ್ಷದವರೆಗೆ ಸಾಲ)',
    },
    overview: {
      en: 'Flagship Karnataka livestock initiative helping small and marginal farmers purchase dairy cows, buffaloes, sheep, goats, pigs, or poultry units to diversify farm income.',
      kn: 'ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರು ಹಾಲು ನೀಡುವ ಹಸು, ಎಮ್ಮೆ, ಕುರಿ, ಮೇಕೆ, ಹಂದಿ ಅಥವಾ ಕೋಳಿ ಘಟಕಗಳನ್ನು ಖರೀದಿಸಿ ಆದಾಯ ಹೆಚ್ಚಿಸಿಕೊಳ್ಳಲು ನೆರವಾಗುವ ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Back-ended capital subsidy of up to 50% for SC/ST beneficiaries and 25% for general small & marginal farmers on eligible commercial bank loans up to ₹1.20 lakh.',
        'Short-term cooperative bank loans up to ₹50,000 at 0% interest for fodder, feed, and maintenance (subject to active state notifications).',
      ],
      kn: [
        '₹1.20 ಲಕ್ಷದವರೆಗಿನ ಅರ್ಹ ಬ್ಯಾಂಕ್ ಸಾಲಗಳ ಮೇಲೆ SC/ST ಫಲಾನುಭವಿಗಳಿಗೆ ಶೇ. 50% ಮತ್ತು ಸಾಮಾನ್ಯ ಸಣ್ಣ/ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ ಶೇ. 25% ಸಹಾಯಧನ.',
        'ಮೇವು ಮತ್ತು ನಿರ್ವಹಣೆಗಾಗಿ ಸಹಕಾರಿ ಬ್ಯಾಂಕ್‌ಗಳ ಮೂಲಕ ₹50,000 ವರೆಗೆ ಶೂನ್ಯ ಬಡ್ಡಿ (0%) ಅಲ್ಪಾವಧಿ ಸಾಲ (ಪ್ರಸಕ್ತ ರಾಜ್ಯ ಅಧಿಸೂಚನೆಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ).',
      ],
    },
    eligibility: {
      en: [
        'Small/marginal farmers and rural agricultural labourers residing in Karnataka.',
        'Priority is often given to women SHGs, SC/ST families and rural youth—confirm annual district targets with the Taluk Veterinary Hospital.',
      ],
      kn: [
        'ಕರ್ನಾಟಕದಲ್ಲಿ ವಾಸಿಸುವ ಸಣ್ಣ/ಅತಿ ಸಣ್ಣ ರೈತರು ಮತ್ತು ಕೃಷಿ ಕಾರ್ಮಿಕರು.',
        'ಮಹಿಳಾ ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳು, SC/ST ಕುಟುಂಬಗಳು ಮತ್ತು ಗ್ರಾಮೀಣ ಯುವಕರಿಗೆ ಆದ್ಯತೆ—ಪ್ರಸಕ್ತ ಜಿಲ್ಲಾ ಗುರಿಗಳನ್ನು ತಾಲ್ಲೂಕು ಪಶುವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ದೃಢೀಕರಿಸಿ.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Ration Card', 'Bank Passbook', 'Caste Certificate (if SC/ST)', 'Land / Residence Proof', 'Passport-size Photo'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಪಡಿತರ ಚೀಟಿ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ (ಅನ್ವಯಿಸಿದರೆ)', 'ಭೂಮಿ / ವಾಸಸ್ಥಳ ದಾಖಲೆ', 'ಪಾಸ್‌ಪೋರ್ಟ್ ಗಾತ್ರದ ಭಾವಚಿತ್ರ'],
    },
    steps: {
      en: [
        'Visit your local Taluk Veterinary Hospital or District Deputy Director Office (AHVS) to confirm open application windows.',
        'Obtain the scheme application form and submit it with required documents.',
        'Upon department selection, complete loan sanction formalities with the participating bank.',
        'Purchase livestock following departmental norms and insurance requirements to release subsidy.',
      ],
      kn: [
        'ಅರ್ಜಿ ಅವಧಿ ತೆರೆದಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಲು ಸಮೀಪದ ತಾಲ್ಲೂಕು ಪಶುವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆ ಅಥವಾ ಜಿಲ್ಲಾ ಉಪನಿರ್ದೇಶಕರ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ.',
        'ಅರ್ಜಿ ನಮೂನೆಯನ್ನು ಪಡೆದು ಅಗತ್ಯ ದಾಖಲೆಗಳೊಂದಿಗೆ ಸಲ್ಲಿಸಿ.',
        'ಇಲಾಖೆಯ ಆಯ್ಕೆಯ ನಂತರ ಸಂಬಂಧಪಟ್ಟ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಸಾಲ ಪ್ರಕ್ರಿಯೆ ಪೂರ್ಣಗೊಳಿಸಿ.',
        'ಇಲಾಖೆಯ ನಿಯಮಗಳು ಮತ್ತು ವಿಮೆ ಅನ್ವಯ ಜಾನುವಾರು ಖರೀದಿಸಿದ ಬಳಿಕ ಸಹಾಯಧನ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://ahvs.kar.nic.in',
    sourceUrl: 'https://ahvs.kar.nic.in',
    sourceLabel: 'ahvs.kar.nic.in (AHVS Karnataka)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['pashu bhagya', 'cow', 'buffalo', 'sheep', 'goat', 'livestock', 'ಪಶು ಭಾಗ್ಯ', 'ಹಸು', 'ಎಮ್ಮೆ', 'ಕುರಿ', 'ಮೇಕೆ'],
  },
  {
    id: 'nlm-livestock',
    featured: false,
    level: 'central',
    categoryId: 'animal-husbandry',
    beneficiaries: ['livestock-owners', 'poultry-farmers', 'farmers', 'women-farmers'],
    name: {
      en: 'National Livestock Mission (NLM) — Entrepreneurship',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಜಾನುವಾರು ಮಿಷನ್ (NLM) — ಉದ್ಯಮಶೀಲತೆ',
    },
    shortTitle: {
      en: 'NLM 50% Capital Subsidy',
      kn: 'NLM ಶೇ. 50% ಬಂಡವಾಳ ಸಹಾಯಧನ',
    },
    department: {
      en: 'Department of Animal Husbandry & Dairying (DAHD), Government of India',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಮತ್ತು ಹೈನುಗಾರಿಕೆ ಇಲಾಖೆ (DAHD), ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Up to 50% back-ended capital subsidy',
      kn: 'ಶೇ. 50% ವರೆಗೆ ಬ್ಯಾಕ್-ಎಂಡೆಡ್ ಬಂಡವಾಳ ಸಹಾಯಧನ',
    },
    overview: {
      en: 'Centrally sponsored mission supporting entrepreneurship in sheep/goat breeding, piggery, rural poultry breeding farms, and feed/fodder processing units.',
      kn: 'ಕುರಿ/ಮೇಕೆ ಸಾಕಾಣಿಕೆ, ಹಂದಿ ಸಾಕಾಣಿಕೆ, ಗ್ರಾಮೀಣ ಕೋಳಿ ತಳಿ ಕೇಂದ್ರಗಳು ಮತ್ತು ಮೇವು ಸಂಸ್ಕರಣಾ ಘಟಕಗಳಿಗೆ ಸಹಾಯಧನ ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Up to 50% back-ended capital subsidy on eligible project costs (with activity-specific ceilings such as up to ₹50 lakh depending on the sub-mission).',
        'Verify exact unit sizes and latest subsidy caps on nlm.udyamimitra.in.',
      ],
      kn: [
        'ಅರ್ಹ ಯೋಜನಾ ವೆಚ್ಚದ ಶೇ. 50% ವರೆಗೆ ಬ್ಯಾಕ್-ಎಂಡೆಡ್ ಬಂಡವಾಳ ಸಹಾಯಧನ (ಚಟುವಟಿಕೆ ಆಧಾರಿತ ಮಿತಿಗಳು ಅನ್ವಯಿಸುತ್ತವೆ).',
        'ನಿಖರ ಘಟಕ ಗಾತ್ರ ಮತ್ತು ಇತ್ತೀಚಿನ ಮಿತಿಗಳನ್ನು nlm.udyamimitra.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Individuals, FPOs, SHGs, JLGs, Section 8 companies, and cooperatives with eligible land and project DPR.',
        'Must arrange lender financing or self-financing per NLM portal guidelines.',
      ],
      kn: [
        'ಸೂಕ್ತ ಭೂಮಿ ಮತ್ತು ಯೋಜನಾ ವರದಿ (DPR) ಹೊಂದಿರುವ ವ್ಯಕ್ತಿಗಳು, FPO, SHG, JLG ಮತ್ತು ಸಹಕಾರ ಸಂಘಗಳು.',
        'NLM ಮಾರ್ಗಸೂಚಿಗಳಂತೆ ಬ್ಯಾಂಕ್ ಸಾಲ ಅಥವಾ ಸ್ವಂತ ಬಂಡವಾಳ ವ್ಯವಸ್ಥೆ ಮಾಡಿಕೊಳ್ಳಬೇಕು.',
      ],
    },
    documents: {
      en: ['Detailed Project Report (DPR)', 'Aadhaar / PAN / Entity Registration', 'Land Ownership or Lease Deed', 'Training Certificate (if applicable)', 'Bank Account & Quotation'],
      kn: ['ವಿವರವಾದ ಯೋಜನಾ ವರದಿ (DPR)', 'ಆಧಾರ್ / PAN / ಸಂಸ್ಥೆ ನೋಂದಣಿ', 'ಭೂ ದಾಖಲೆ ಅಥವಾ ಲೀಸ್ ಕರಾರು', 'ತರಬೇತಿ ಪ್ರಮಾಣ ಪತ್ರ (ಅನ್ವಯಿಸಿದರೆ)', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು ಕೊಟೇಶನ್'],
    },
    steps: {
      en: [
        'Register on the official NLM portal: nlm.udyamimitra.in.',
        'Select your activity (poultry, sheep/goat, piggery, or fodder) and upload the DPR and documents.',
        'Application is screened by the State Implementing Agency (Karnataka AHVS) and submitted for bank appraisal.',
        'Subsidy is released in eligible instalments after inspection and asset verification.',
      ],
      kn: [
        'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ nlm.udyamimitra.in ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ.',
        'ನಿಮ್ಮ ಚಟುವಟಿಕೆಯನ್ನು (ಕೋಳಿ, ಕುರಿ/ಮೇಕೆ, ಹಂದಿ, ಮೇವು) ಆಯ್ಕೆಮಾಡಿ DPR ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
        'ರಾಜ್ಯ ಅನುಷ್ಠಾನ ಸಂಸ್ಥೆ (ಕರ್ನಾಟಕ AHVS) ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಬ್ಯಾಂಕ್ ಮೌಲ್ಯಮಾಪನಕ್ಕೆ ಕಳುಹಿಸುತ್ತದೆ.',
        'ಸ್ಥಳ ಪರಿಶೀಲನೆಯ ನಂತರ ಅರ್ಹ ಸಹಾಯಧನ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://nlm.udyamimitra.in',
    sourceUrl: 'https://www.dahd.gov.in',
    sourceLabel: 'nlm.udyamimitra.in / dahd.gov.in',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['nlm', 'national livestock mission', 'goat', 'sheep', 'fodder', 'piggery', 'ಜಾನುವಾರು ಮಿಷನ್', 'ಮೇಕೆ', 'ಕುರಿ'],
  },
  {
    id: 'ksheerdhare',
    featured: true,
    level: 'state',
    categoryId: 'dairy-development',
    beneficiaries: ['dairy-farmers', 'farmers', 'women-farmers', 'small-marginal'],
    name: {
      en: 'Ksheerdhare (Milk Producer Incentive Scheme)',
      kn: 'ಕ್ಷೀರಧಾರೆ (ಹಾಲು ಉತ್ಪಾದಕರ ಪ್ರೋತ್ಸಾಹಧನ ಯೋಜನೆ)',
    },
    shortTitle: {
      en: 'Ksheerdhare ₹5/Litre Incentive',
      kn: 'ಕ್ಷೀರಧಾರೆ ಪ್ರತಿ ಲೀಟರ್‌ಗೆ ₹5',
    },
    department: {
      en: 'Government of Karnataka & Karnataka Milk Federation (KMF)',
      kn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ ಮತ್ತು ಕರ್ನಾಟಕ ಹಾಲು ಮಹಾಮಂಡಳ (KMF)',
    },
    benefitHighlight: {
      en: '₹5 / litre milk incentive (DBT)',
      kn: 'ಪ್ರತಿ ಲೀಟರ್ ಹಾಲಿಗೆ ₹5 ಪ್ರೋತ್ಸಾಹಧನ (DBT)',
    },
    overview: {
      en: 'State-funded direct cash incentive paid over and above the procurement price to dairy farmers who supply milk to KMF-affiliated Milk Producers Cooperative Societies (MPCS / Nandini).',
      kn: 'KMF (ನಂದಿನಿ) ಸಹಕಾರಿ ಹಾಲು ಉತ್ಪಾದಕರ ಸಂಘಗಳಿಗೆ ಹಾಲು ಪೂರೈಸುವ ಹೈನುಗಾರರಿಗೆ ಖರೀದಿ ದರದ ಜೊತೆಗೆ ಹೆಚ್ಚುವರಿಯಾಗಿ ಪ್ರತಿ ಲೀಟರ್‌ಗೆ ₹5 ಪ್ರೋತ್ಸಾಹಧನ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        '₹5 per litre incentive paid directly via Direct Benefit Transfer (DBT) to the registered dairy farmer’s bank account.',
        'Calculated automatically based on verified daily milk poured at the village MPCS.',
      ],
      kn: [
        'ನೋಂದಾಯಿತ ಹೈನುಗಾರರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ DBT ಮೂಲಕ ಪ್ರತಿ ಲೀಟರ್‌ಗೆ ₹5 ಪ್ರೋತ್ಸಾಹಧನ.',
        'ಗ್ರಾಮದ ಹಾಲು ಉತ್ಪಾದಕರ ಸಹಕಾರ ಸಂಘದಲ್ಲಿ ದಾಖಲಾದ ದೈನಂದಿನ ಹಾಲಿನ ಪ್ರಮಾಣದ ಆಧಾರದ ಮೇಲೆ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ.',
      ],
    },
    eligibility: {
      en: [
        'Must be a resident dairy farmer operating in Karnataka.',
        'Must be an active registered member supplying marketable milk to a KMF-affiliated village MPCS.',
        'Bank account must be seeded with Aadhaar for DBT transfers.',
      ],
      kn: [
        'ಕರ್ನಾಟಕದಲ್ಲಿ ಹೈನುಗಾರಿಕೆ ನಡೆಸುತ್ತಿರುವ ರೈತರು.',
        'KMF ಅಂಗಸಂಸ್ಥೆಯ ಗ್ರಾಮ ಹಾಲು ಉತ್ಪಾದಕರ ಸಹಕಾರ ಸಂಘದ (MPCS) ಸಕ್ರಿಯ ಸದಸ್ಯರಾಗಿರಬೇಕು.',
        'DBT ವರ್ಗಾವಣೆಗಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆ ಆಧಾರ್‌ಗೆ ಜೋಡಣೆಯಾಗಿರಬೇಕು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Bank Passbook (Aadhaar-linked)', 'MPCS Producer Membership ID', 'Address / Residence Proof'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'MPCS ಸದಸ್ಯತ್ವ ಗುರುತಿನ ಸಂಖ್ಯೆ', 'ವಾಸಸ್ಥಳ ದಾಖಲೆ'],
    },
    steps: {
      en: [
        'Visit your village Milk Producers Cooperative Society (Nandini collection centre).',
        'Register as a milk producer member and submit Aadhaar and bank passbook details.',
        'Ensure your daily milk supply is recorded in the society’s digital billing system.',
        'The monthly state incentive is credited via DBT after union-level verification.',
      ],
      kn: [
        'ನಿಮ್ಮ ಗ್ರಾಮದ ಹಾಲು ಉತ್ಪಾದಕರ ಸಹಕಾರ ಸಂಘಕ್ಕೆ (ನಂದಿನಿ ಹಾಲು ಸಂಗ್ರಹ ಕೇಂದ್ರ) ಭೇಟಿ ನೀಡಿ.',
        'ಹಾಲು ಉತ್ಪಾದಕ ಸದಸ್ಯರಾಗಿ ನೋಂದಾಯಿಸಿ ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ವಿವರಗಳನ್ನು ನೀಡಿ.',
        'ದೈನಂದಿನ ಹಾಲು ಪೂರೈಕೆಯು ಸಂಘದ ಡಿಜಿಟಲ್ ಬಿಲ್ಲಿಂಗ್ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ದಾಖಲಾಗುತ್ತಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿ.',
        'ಜಿಲ್ಲಾ ಒಕ್ಕೂಟದ ಪರಿಶೀಲನೆಯ ಬಳಿಕ ಮಾಸಿಕ ಪ್ರೋತ್ಸಾಹಧನ DBT ಮೂಲಕ ಜಮೆಯಾಗುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://www.kmfnandini.coop',
    sourceUrl: 'https://www.kmfnandini.coop',
    sourceLabel: 'kmfnandini.coop (Karnataka Milk Federation)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['ksheerdhare', 'milk', 'dairy', 'kmf', 'nandini', '5 rs', 'ಕ್ಷೀರಧಾರೆ', 'ಹಾಲು', 'ಹೈನುಗಾರಿಕೆ', 'ನಂದಿನಿ'],
  },
  {
    id: 'rashtriya-gokul-mission',
    featured: false,
    level: 'central',
    categoryId: 'dairy-development',
    beneficiaries: ['dairy-farmers', 'livestock-owners', 'farmers'],
    name: {
      en: 'Rashtriya Gokul Mission (Indigenous Breed Development)',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಗೋಕುಲ್ ಮಿಷನ್ (ದೇಸಿ ತಳಿ ಅಭಿವೃದ್ಧಿ)',
    },
    shortTitle: {
      en: 'Rashtriya Gokul Mission',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಗೋಕುಲ್ ಮಿಷನ್',
    },
    department: {
      en: 'Department of Animal Husbandry & Dairying (DAHD), Government of India',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಮತ್ತು ಹೈನುಗಾರಿಕೆ ಇಲಾಖೆ (DAHD), ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Breed improvement & AI support (check portal)',
      kn: 'ದೇಸಿ ತಳಿ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಕೃತಕ ಗರ್ಭಧಾರಣೆ ನೆರವು',
    },
    overview: {
      en: 'National programme aimed at developing and conserving indigenous bovine breeds, improving milk productivity, and expanding doorstep artificial insemination services.',
      kn: 'ದೇಸಿ ಗೋ ತಳಿಗಳ ಸಂರಕ್ಷಣೆ, ಹಾಲಿನ ಉತ್ಪಾದಕತೆ ಹೆಚ್ಚಿಸುವಿಕೆ ಮತ್ತು ಮನೆಬಾಗಿಲಿಗೆ ಕೃತಕ ಗರ್ಭಧಾರಣೆ (AI) ಸೇವೆ ವಿಸ್ತರಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Support for genetic upgradation, sex-sorted semen, IVF labs, and breed multiplication farms.',
        'Exact unit subsidies for breed farms vary by component—verify current guidelines at dahd.gov.in.',
      ],
      kn: [
        'ದೇಸಿ ತಳಿ ಸುಧಾರಣೆ, ಕೃತಕ ಗರ್ಭಧಾರಣೆ, IVF ಸೇವೆಗಳು ಮತ್ತು ತಳಿ ಅಭಿವೃದ್ಧಿ ಕೇಂದ್ರಗಳಿಗೆ ಬೆಂಬಲ.',
        'ನಿಖರ ಸಹಾಯಧನ ವಿವರಗಳು ಘಟಕದ ಪ್ರಕಾರ ಬದಲಾಗುತ್ತವೆ—dahd.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Dairy farmers, rural livestock owners, cooperatives, and eligible entrepreneurs—specific component eligibility is published by DAHD and Karnataka AHVS.',
      ],
      kn: [
        'ಹೈನುಗಾರರು, ಗ್ರಾಮೀಣ ಜಾನುವಾರು ಮಾಲೀಕರು, ಸಹಕಾರ ಸಂಘಗಳು ಮತ್ತು ಅರ್ಹ ಉದ್ಯಮಿಗಳು—ವಿವರವಾದ ಅರ್ಹತೆಯನ್ನು DAHD ಮತ್ತು ಕರ್ನಾಟಕ AHVS ಪ್ರಕಟಿಸುತ್ತವೆ.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Bank Account Details', 'Livestock/Farm Registration (as required by component)', 'Project Proposal (for breed farm grants)'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ', 'ಜಾನುವಾರು/ಫಾರಂ ನೋಂದಣಿ (ಅನ್ವಯಿಸಿದರೆ)', 'ಯೋಜನಾ ಪ್ರಸ್ತಾವನೆ (ತಳಿ ಕೇಂದ್ರಗಳಿಗೆ)'],
    },
    steps: {
      en: [
        'Contact your nearest Veterinary Hospital or KMF milk union to access doorstep artificial insemination and breed services.',
        'For entrepreneur breed-multiplication components, check official guidelines on dahd.gov.in.',
      ],
      kn: [
        'ಕೃತಕ ಗರ್ಭಧಾರಣೆ ಮತ್ತು ತಳಿ ಸೇವೆಗಳಿಗೆ ಸಮೀಪದ ಪಶುವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆ ಅಥವಾ KMF ಹಾಲು ಒಕ್ಕೂಟವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        'ತಳಿ ಅಭಿವೃದ್ಧಿ ಕೇಂದ್ರಗಳ ಸಹಾಯಧನಕ್ಕಾಗಿ dahd.gov.in ನಲ್ಲಿ ಅಧಿಕೃತ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ನೋಡಿ.',
      ],
    },
    applyUrl: 'https://www.dahd.gov.in',
    sourceUrl: 'https://www.dahd.gov.in',
    sourceLabel: 'dahd.gov.in (DAHD India)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['gokul', 'dairy', 'breed', 'cow', 'artificial insemination', 'ಗೋಕುಲ್', 'ದೇಸಿ ತಳಿ', 'ಹೈನುಗಾರಿಕೆ'],
  },
  {
    id: 'ka-poultry-support',
    featured: false,
    level: 'state',
    categoryId: 'poultry-farming',
    beneficiaries: ['poultry-farmers', 'farmers', 'women-farmers', 'sc-st'],
    name: {
      en: 'Karnataka Poultry Development & Backyard Rearing Support',
      kn: 'ಕರ್ನಾಟಕ ಕೋಳಿ ಸಾಕಾಣಿಕೆ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಹಿತ್ತಲ ಕೋಳಿ ನೆರವು',
    },
    shortTitle: {
      en: 'Giriraja / Backyard Poultry Support',
      kn: 'ಗಿರಿರಾಜ / ಹಿತ್ತಲ ಕೋಳಿ ಸಾಕಾಣಿಕೆ',
    },
    department: {
      en: 'Department of Animal Husbandry & Veterinary Services (AHVS) & KCPF, Karnataka',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಇಲಾಖೆ (AHVS) ಮತ್ತು ಕರ್ನಾಟಕ ಸಹಕಾರಿ ಕುಕ್ಕುಟ ಮಹಾಮಂಡಳ (KCPF)',
    },
    benefitHighlight: {
      en: 'Subsidized Giriraja birds & training',
      kn: 'ಸಹಾಯಧನದ ಗಿರಿರಾಜ ಕೋಳಿ ಮರಿಗಳು ಮತ್ತು ತರಬೇತಿ',
    },
    overview: {
      en: 'State poultry support providing dual-purpose Giriraja birds, scientific poultry farming training, and small-scale backyard unit support through district AHVS farms and KCPF.',
      kn: 'ಜಿಲ್ಲಾ ಪಶುಸಂಗೋಪನೆ ಕೇಂದ್ರಗಳು ಮತ್ತು KCPF ಮೂಲಕ ಗಿರಿರಾಜ ಕೋಳಿ ಮರಿಗಳು, ವೈಜ್ಞಾನಿಕ ತರಬೇತಿ ಮತ್ತು ಸಣ್ಣ ಹಿತ್ತಲ ಕೋಳಿ ಘಟಕಗಳಿಗೆ ಬೆಂಬಲ ನೀಡುವ ರಾಜ್ಯ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Access to subsidized high-yielding dual-purpose chicks (such as Giriraja) and short-term training.',
        'Exact unit pricing, batch sizes, and district quotas vary—verify at ahvs.kar.nic.in or your Taluk Veterinary Hospital.',
      ],
      kn: [
        'ಸಹಾಯಧನದ ಗಿರಿರಾಜ ಕೋಳಿ ಮರಿಗಳ ವಿತರಣೆ ಮತ್ತು ಅಲ್ಪಾವಧಿ ವೈಜ್ಞಾನಿಕ ಕೋಳಿ ಸಾಕಾಣಿಕೆ ತರಬೇತಿ.',
        'ನಿಖರ ದರ ಮತ್ತು ಜಿಲ್ಲಾ ಗುರಿಗಳು ಬದಲಾಗಬಹುದು—ahvs.kar.nic.in ಅಥವಾ ತಾಲ್ಲೂಕು ಪಶುವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Rural families, small/marginal farmers, women SHGs and unemployed youth in Karnataka seeking poultry livelihood support.',
      ],
      kn: [
        'ಕೋಳಿ ಸಾಕಾಣಿಕೆ ಮೂಲಕ ಆದಾಯ ಬಯಸುವ ಕರ್ನಾಟಕದ ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳು, ಸಣ್ಣ ರೈತರು, ಮಹಿಳಾ ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳು ಮತ್ತು ಯುವಕರು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Ration Card / Address Proof', 'Caste Certificate (if applicable)', 'Bank Passbook'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಪಡಿತರ ಚೀಟಿ / ವಾಸಸ್ಥಳ ದಾಖಲೆ', 'ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ (ಅನ್ವಯಿಸಿದರೆ)', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    steps: {
      en: [
        'Contact your District Deputy Director Office (AHVS) or nearest state poultry farm for current chick availability and training schedules.',
        'Submit your application and category certificates when district allocations open.',
      ],
      kn: [
        'ಕೋಳಿ ಮರಿ ಲಭ್ಯತೆ ಮತ್ತು ತರಬೇತಿ ವೇಳಾಪಟ್ಟಿಗಾಗಿ ಜಿಲ್ಲಾ AHVS ಉಪನಿರ್ದೇಶಕರ ಕಚೇರಿ ಅಥವಾ ರಾಜ್ಯ ಕೋಳಿ ಫಾರಂ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        'ಜಿಲ್ಲಾ ಕೋಟಾ ತೆರೆದಾಗ ಅರ್ಜಿ ಮತ್ತು ಅಗತ್ಯ ಪ್ರಮಾಣ ಪತ್ರಗಳನ್ನು ಸಲ್ಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://ahvs.kar.nic.in',
    sourceUrl: 'https://ahvs.kar.nic.in',
    sourceLabel: 'ahvs.kar.nic.in (Karnataka AHVS)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['poultry', 'giriraja', 'backyard', 'chicken', 'egg', 'kcpf', 'ಕೋಳಿ', 'ಗಿರಿರಾಜ', 'ಮೊಟ್ಟೆ'],
  },
  {
    id: 'nlm-poultry',
    featured: false,
    level: 'central',
    categoryId: 'poultry-farming',
    beneficiaries: ['poultry-farmers', 'farmers', 'women-farmers'],
    name: {
      en: 'NLM Rural Poultry Breeding & Hatchery Subsidy',
      kn: 'ಎನ್‌ಎಲ್‌ಎಂ ಗ್ರಾಮೀಣ ಕೋಳಿ ತಳಿ ಮತ್ತು ಹ್ಯಾಚರಿ ಸಹಾಯಧನ',
    },
    shortTitle: {
      en: 'NLM Poultry Subsidy',
      kn: 'NLM ಕೋಳಿ ಸಾಕಾಣಿಕೆ ಸಹಾಯಧನ',
    },
    department: {
      en: 'Department of Animal Husbandry & Dairying (DAHD), Government of India',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಮತ್ತು ಹೈನುಗಾರಿಕೆ ಇಲಾಖೆ (DAHD), ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Up to 50% capital subsidy',
      kn: 'ಶೇ. 50% ವರೆಗೆ ಬಂಡವಾಳ ಸಹಾಯಧನ',
    },
    overview: {
      en: 'Sub-mission under the National Livestock Mission supporting low-input technology rural poultry breeding farms, hatcheries, and mother units.',
      kn: 'ಗ್ರಾಮೀಣ ಕೋಳಿ ತಳಿ ಕೇಂದ್ರಗಳು, ಹ್ಯಾಚರಿಗಳು ಮತ್ತು ಮದರ್ ಯೂನಿಟ್ ಸ್ಥಾಪನೆಗೆ ಬಂಡವಾಳ ಸಹಾಯಧನ ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        '50% back-ended capital subsidy for eligible rural poultry parent farms and hatchery projects (per official NLM ceilings).',
        'Verify latest project cost norms and maximum grant caps directly on nlm.udyamimitra.in.',
      ],
      kn: [
        'ಅರ್ಹ ಗ್ರಾಮೀಣ ಕೋಳಿ ತಳಿ ಫಾರಂ ಮತ್ತು ಹ್ಯಾಚರಿ ಯೋಜನೆಗಳಿಗೆ ಶೇ. 50% ಬ್ಯಾಕ್-ಎಂಡೆಡ್ ಬಂಡವಾಳ ಸಹಾಯಧನ.',
        'ಇತ್ತೀಚಿನ ವೆಚ್ಚ ಮಾನದಂಡ ಮತ್ತು ಗರಿಷ್ಠ ಮಿತಿಯನ್ನು nlm.udyamimitra.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Individuals, SHGs, FPOs, JLGs, and cooperative entities meeting NLM technical and land criteria.',
      ],
      kn: [
        'NLM ತಾಂತ್ರಿಕ ಮತ್ತು ಭೂಮಿ ಮಾನದಂಡಗಳನ್ನು ಪೂರೈಸುವ ವ್ಯಕ್ತಿಗಳು, SHG, FPO, JLG ಮತ್ತು ಸಹಕಾರ ಸಂಸ್ಥೆಗಳು.',
      ],
    },
    documents: {
      en: ['Detailed Project Report (DPR)', 'Land Deed / Lease Document', 'KYC (Aadhaar / PAN)', 'Experience / Training Certificate', 'Bank Account Details'],
      kn: ['ವಿವರವಾದ ಯೋಜನಾ ವರದಿ (DPR)', 'ಭೂ ದಾಖಲೆ / ಲೀಸ್ ಕರಾರು', 'KYC (ಆಧಾರ್ / PAN)', 'ಅನುಭವ / ತರಬೇತಿ ಪ್ರಮಾಣ ಪತ್ರ', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ'],
    },
    steps: {
      en: [
        'Apply online through nlm.udyamimitra.in under the Poultry Entrepreneurship sub-mission.',
        'Upload your DPR and wait for State Implementing Agency screening and bank sanction.',
      ],
      kn: [
        'nlm.udyamimitra.in ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕೋಳಿ ಉದ್ಯಮಶೀಲತೆ ಉಪ-ಮಿಷನ್ ಅಡಿಯಲ್ಲಿ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        'DPR ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ರಾಜ್ಯ ಸಂಸ್ಥೆಯ ಪರಿಶೀಲನೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಮಂಜೂರಾತಿಗೆ ಕಾಯಿರಿ.',
      ],
    },
    applyUrl: 'https://nlm.udyamimitra.in',
    sourceUrl: 'https://nlm.udyamimitra.in',
    sourceLabel: 'nlm.udyamimitra.in (DAHD India)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['nlm poultry', 'hatchery', 'broiler', 'layer', '50%', 'ಕೋಳಿ ಸಹಾಯಧನ', 'ಹ್ಯಾಚರಿ'],
  },
  {
    id: 'pmmsy-fisheries',
    featured: true,
    level: 'central',
    categoryId: 'fisheries-aquaculture',
    beneficiaries: ['fish-farmers', 'women-farmers', 'sc-st'],
    name: {
      en: 'PM Matsya Sampada Yojana (PMMSY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಮತ್ಸ್ಯ ಸಂಪದ ಯೋಜನೆ (PMMSY)',
    },
    shortTitle: {
      en: 'PMMSY Fisheries & Aquaculture',
      kn: 'ಪಿಎಂ ಮತ್ಸ್ಯ ಸಂಪದ ಯೋಜನೆ',
    },
    department: {
      en: 'Department of Fisheries, Government of India (implemented with Karnataka Fisheries Dept.)',
      kn: 'ಮೀನುಗಾರಿಕೆ ಇಲಾಖೆ, ಭಾರತ ಸರ್ಕಾರ (ಕರ್ನಾಟಕ ಮೀನುಗಾರಿಕೆ ಇಲಾಖೆಯ ಸಹಯೋಗದಲ್ಲಿ)',
    },
    benefitHighlight: {
      en: '40% (General) / 60% (SC/ST/Women) subsidy',
      kn: 'ಶೇ. 40% (ಸಾಮಾನ್ಯ) / ಶೇ. 60% (SC/ST/ಮಹಿಳೆಯರು)',
    },
    overview: {
      en: 'Flagship central scheme for sustainable fisheries and aquaculture development covering fish ponds, biofloc units, Recirculatory Aquaculture Systems (RAS), hatcheries, vessels, and cold chains.',
      kn: 'ಮೀನು ಹೊಂಡ, ಬಯೋಫ್ಲಾಕ್, RAS ಘಟಕಗಳು, ಮೀನು ಮರಿ ಕೇಂದ್ರಗಳು, ದೋಣಿಗಳು ಮತ್ತು ಶೀತಲೀಕರಣ ಘಟಕಗಳಿಗೆ ನೆರವು ನೀಡುವ ಕೇಂದ್ರದ ಪ್ರಮುಖ ನೀಲಿ ಕ್ರಾಂತಿ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        '40% subsidy of eligible project cost for General category beneficiaries.',
        '60% subsidy of eligible project cost for SC, ST, and Women beneficiaries.',
      ],
      kn: [
        'ಸಾಮಾನ್ಯ ವರ್ಗದ ಫಲಾನುಭವಿಗಳಿಗೆ ಅರ್ಹ ಯೋಜನಾ ವೆಚ್ಚದ ಶೇ. 40% ಸಹಾಯಧನ.',
        'SC, ST ಮತ್ತು ಮಹಿಳಾ ಫಲಾನುಭವಿಗಳಿಗೆ ಅರ್ಹ ಯೋಜನಾ ವೆಚ್ಚದ ಶೇ. 60% ಸಹಾಯಧನ.',
      ],
    },
    eligibility: {
      en: [
        'Fishers, fish farmers, fish workers, Self Help Groups, Fisheries Cooperatives, FPOs, and entrepreneurs.',
        'Verify component-specific unit cost ceilings and annual Karnataka district allocations via NFDP / District Fisheries Office.',
      ],
      kn: [
        'ಮೀನುಗಾರರು, ಮೀನು ಕೃಷಿಕರು, ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳು, ಮೀನುಗಾರಿಕಾ ಸಹಕಾರ ಸಂಘಗಳು, FPO ಮತ್ತು ಉದ್ಯಮಿಗಳು.',
        'ಘಟಕವಾರು ವೆಚ್ಚ ಮಿತಿ ಮತ್ತು ಜಿಲ್ಲಾ ಗುರಿಗಳನ್ನು NFDP ಅಥವಾ ಜಿಲ್ಲಾ ಮೀನುಗಾರಿಕೆ ಕಚೇರಿಯಲ್ಲಿ ದೃಢೀಕರಿಸಿ.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'NFDP Registration (recommended)', 'Land / Pond Lease Document', 'Project Report / DPR', 'Caste Certificate (if SC/ST)', 'Bank Passbook'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'NFDP ನೋಂದಣಿ', 'ಭೂಮಿ / ಹೊಂಡ ಲೀಸ್ ದಾಖಲೆ', 'ಯೋಜನಾ ವರದಿ (DPR)', 'ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ (SC/ST)', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    steps: {
      en: [
        'Register on the National Fisheries Digital Platform (nfdp.dof.gov.in) or check pmmsy.dof.gov.in.',
        'Prepare your project proposal and submit it to your District Assistant/Deputy Director of Fisheries in Karnataka.',
        'Track approval and subsidy release after departmental inspection.',
      ],
      kn: [
        'ರಾಷ್ಟ್ರೀಯ ಮೀನುಗಾರಿಕೆ ಡಿಜಿಟಲ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ (nfdp.dof.gov.in) ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ ಅಥವಾ pmmsy.dof.gov.in ಪರಿಶೀಲಿಸಿ.',
        'ಯೋಜನಾ ಪ್ರಸ್ತಾವನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಕರ್ನಾಟಕದ ಜಿಲ್ಲಾ ಮೀನುಗಾರಿಕೆ ಇಲಾಖೆ ಕಚೇರಿಗೆ ಸಲ್ಲಿಸಿ.',
        'ಇಲಾಖೆಯ ಪರಿಶೀಲನೆಯ ನಂತರ ಮಂಜೂರಾತಿ ಮತ್ತು ಸಹಾಯಧನ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://pmmsy.dof.gov.in',
    sourceUrl: 'https://nfdp.dof.gov.in',
    sourceLabel: 'pmmsy.dof.gov.in / nfdp.dof.gov.in',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['pmmsy', 'fisheries', 'aquaculture', 'biofloc', 'ras', 'pond', 'ಮೀನುಗಾರಿಕೆ', 'ಮತ್ಸ್ಯ ಸಂಪದ', 'ಬಯೋಫ್ಲಾಕ್'],
  },
  {
    id: 'ka-inland-fisheries',
    featured: false,
    level: 'state',
    categoryId: 'fisheries-aquaculture',
    beneficiaries: ['fish-farmers', 'women-farmers', 'sc-st'],
    name: {
      en: 'Karnataka Inland Fisheries Development & Requisite Kits',
      kn: 'ಕರ್ನಾಟಕ ಒಳನಾಡು ಮೀನುಗಾರಿಕೆ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಸಲಕರಣೆ ಕಿಟ್ ನೆರವು',
    },
    shortTitle: {
      en: 'Karnataka Fisheries Kits & Seed Subsidy',
      kn: 'ಮೀನು ಮರಿ ಸಹಾಯಧನ ಮತ್ತು ಕಿಟ್ ನೆರವು',
    },
    department: {
      en: 'Department of Fisheries, Government of Karnataka',
      kn: 'ಮೀನುಗಾರಿಕೆ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Up to 50% fish seed subsidy & kits',
      kn: 'ಶೇ. 50% ಮೀನು ಮರಿ ಸಹಾಯಧನ ಮತ್ತು ಸಲಕರಣೆ ಕಿಟ್',
    },
    overview: {
      en: 'State fisheries support including subsidized fish seeds, fishing requisite kits (gill nets/coracles/oars), cooperative tank stocking, and zero-interest loans for women fishers.',
      kn: 'ಮೀನು ಮರಿ ಸಹಾಯಧನ, ಬಲೆ/ಸಲಕರಣೆ ಕಿಟ್‌ಗಳು, ಸಹಕಾರಿ ಕೆರೆಗಳಲ್ಲಿ ಮೀನು ಮರಿ ಬಿಡುವುದು ಮತ್ತು ಮಹಿಳಾ ಮೀನುಗಾರರಿಗೆ ಶೂನ್ಯ ಬಡ್ಡಿ ಸಾಲ ಒದಗಿಸುವ ರಾಜ್ಯ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Up to 50% subsidy on fish seeds supplied via government hatcheries or registered rearers.',
        'Fishing requisite kit assistance (unit costs capped per departmental notification, e.g. up to ₹10,000 for eligible kits).',
        'Interest subvention supporting zero-interest loans up to ₹3 lakh for eligible women fishers (check active state budget circular).',
      ],
      kn: [
        'ಸರ್ಕಾರಿ ಹ್ಯಾಚರಿ ಅಥವಾ ನೋಂದಾಯಿತ ಕೇಂದ್ರಗಳಿಂದ ಪಡೆಯುವ ಮೀನು ಮರಿಗಳಿಗೆ ಶೇ. 50% ವರೆಗೆ ಸಹಾಯಧನ.',
        'ಮೀನುಗಾರಿಕೆ ಸಲಕರಣೆ/ಬಲೆ ಕಿಟ್‌ಗಳಿಗೆ ನೆರವು (ಇಲಾಖೆಯ ಅಧಿಸೂಚಿತ ಘಟಕ ಮಿತಿಯಂತೆ).',
        'ಅರ್ಹ ಮಹಿಳಾ ಮೀನುಗಾರರಿಗೆ ₹3 ಲಕ್ಷದವರೆಗೆ ಶೂನ್ಯ ಬಡ್ಡಿ ಸಾಲಕ್ಕೆ ಬಡ್ಡಿ ಸಹಾಯಧನ (ಪ್ರಸಕ್ತ ರಾಜ್ಯ ಸುತ್ತೋಲೆಯನ್ನು ಪರಿಶೀಲಿಸಿ).',
      ],
    },
    eligibility: {
      en: [
        'Active inland fishers, fish farmers, and members of registered Fishermen Cooperative Societies in Karnataka.',
      ],
      kn: [
        'ಕರ್ನಾಟಕದ ಸಕ್ರಿಯ ಒಳನಾಡು ಮೀನುಗಾರರು, ಮೀನು ಕೃಷಿಕರು ಮತ್ತು ನೋಂದಾಯಿತ ಮೀನುಗಾರರ ಸಹಕಾರ ಸಂಘಗಳ ಸದಸ್ಯರು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Fishermen Cooperative Membership Card', 'Bank Passbook', 'Caste Certificate (if applicable)'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಮೀನುಗಾರರ ಸಹಕಾರ ಸಂಘದ ಸದಸ್ಯತ್ವ ಕಾರ್ಡ್', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ (ಅನ್ವಯಿಸಿದರೆ)'],
    },
    steps: {
      en: [
        'Contact your local Fishermen Cooperative Society or Sub-Division/District Fisheries Office.',
        'Check active allocations on fisheries.karnataka.gov.in and submit your application.',
      ],
      kn: [
        'ಸಮೀಪದ ಮೀನುಗಾರರ ಸಹಕಾರ ಸಂಘ ಅಥವಾ ಜಿಲ್ಲಾ/ಉಪ-ವಿಭಾಗ ಮೀನುಗಾರಿಕೆ ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        'fisheries.karnataka.gov.in ನಲ್ಲಿ ಪ್ರಸಕ್ತ ಯೋಜನಾ ಮಾಹಿತಿ ನೋಡಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://fisheries.karnataka.gov.in',
    sourceUrl: 'https://fisheries.karnataka.gov.in',
    sourceLabel: 'fisheries.karnataka.gov.in (Dept. of Fisheries, Karnataka)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['karnataka fisheries', 'fish seed', 'net kit', 'inland', 'women fishers', 'ಒಳನಾಡು ಮೀನುಗಾರಿಕೆ', 'ಮೀನು ಮರಿ'],
  },
  {
    id: 'krishi-yantra-dhare',
    featured: false,
    level: 'state',
    categoryId: 'farm-mechanisation',
    beneficiaries: ['farmers', 'small-marginal', 'women-farmers', 'sc-st'],
    name: {
      en: 'Krishi Yantra Dhare (Custom Hiring Centres)',
      kn: 'ಕೃಷಿ ಯಂತ್ರ ಧಾರೆ (ಬಾಡಿಗೆ ಆಧಾರಿತ ಸೇವಾ ಕೇಂದ್ರಗಳು)',
    },
    shortTitle: {
      en: 'Krishi Yantra Dhare Rentals',
      kn: 'ಕೃಷಿ ಯಂತ್ರ ಧಾರೆ',
    },
    department: {
      en: 'Department of Agriculture, Government of Karnataka',
      kn: 'ಕೃಷಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Subsidized machinery rental at hobli level',
      kn: 'ಹೋಬಳಿ ಮಟ್ಟದಲ್ಲಿ ರಿಯಾಯಿತಿ ದರದಲ್ಲಿ ಯಂತ್ರ ಬಾಡಿಗೆ',
    },
    overview: {
      en: 'Establishes hobli-level Custom Hiring Centres (CHCs) so small and marginal farmers can rent tractors, rotavators, harvesters, weeders, and seed drills at regulated subsidized rates.',
      kn: 'ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರು ಟ್ರ್ಯಾಕ್ಟರ್, ರೊಟಾವೇಟರ್, ಕಟಾವು ಯಂತ್ರ, ಕಳೆ ತೆಗೆಯುವ ಯಂತ್ರ ಮತ್ತು ಬಿತ್ತನೆ ಯಂತ್ರಗಳನ್ನು ಕಡಿಮೆ ಬಾಡಿಗೆ ದರದಲ್ಲಿ ಪಡೆಯಲು ಹೋಬಳಿ ಮಟ್ಟದ ಕೇಂದ್ರಗಳು.',
    },
    benefits: {
      en: [
        'Affordable rental rates significantly below private market rates (often up to ~50% lower depending on equipment and centre).',
        'Additional concessions may apply for SC/ST and women farmers—check exact tariff chart at your hobli CHC.',
      ],
      kn: [
        'ಖಾಸಗಿ ಮಾರುಕಟ್ಟೆ ದರಕ್ಕಿಂತ ಕಡಿಮೆ ಬಾಡಿಗೆ ದರದಲ್ಲಿ (ಸಾಮಾನ್ಯವಾಗಿ ಸಾಧನದ ಪ್ರಕಾರ ರಿಯಾಯಿತಿ ದರದಲ್ಲಿ) ಯಂತ್ರಗಳು ಲಭ್ಯ.',
        'SC/ST ಮತ್ತು ಮಹಿಳಾ ರೈತರಿಗೆ ಹೆಚ್ಚುವರಿ ರಿಯಾಯಿತಿ ಲಭ್ಯವಿರಬಹುದು—ನಿಖರ ದರ ಪಟ್ಟಿಯನ್ನು ಹೋಬಳಿ ಕೇಂದ್ರದಲ್ಲಿ ನೋಡಿ.',
      ],
    },
    eligibility: {
      en: [
        'Farmers within the service jurisdiction of a Krishi Yantra Dhare centre, with priority to small and marginal farmers.',
      ],
      kn: [
        'ಕೃಷಿ ಯಂತ್ರ ಧಾರೆ ಕೇಂದ್ರದ ವ್ಯಾಪ್ತಿಯ ಎಲ್ಲಾ ರೈತರು (ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ ಆದ್ಯತೆ).',
      ],
    },
    documents: {
      en: ['FRUITS ID / Aadhaar Card', 'Land Record (RTC)', 'Mobile Number for Booking'],
      kn: ['FRUITS ID / ಆಧಾರ್ ಕಾರ್ಡ್', 'ಭೂ ದಾಖಲೆ (RTC)', 'ಬುಕಿಂಗ್‌ಗಾಗಿ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ'],
    },
    steps: {
      en: [
        'Locate your nearest hobli-level Krishi Yantra Dhare centre via your Raitha Samparka Kendra (RSK).',
        'Reserve the required machinery in advance according to seasonal availability.',
        'Pay only the official displayed rental rate and collect a receipt.',
      ],
      kn: [
        'ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದ (RSK) ಮೂಲಕ ನಿಮ್ಮ ಸಮೀಪದ ಹೋಬಳಿ ಕೃಷಿ ಯಂತ್ರ ಧಾರೆ ಕೇಂದ್ರವನ್ನು ಪತ್ತೆ ಮಾಡಿ.',
        'ಅಗತ್ಯವಿರುವ ಯಂತ್ರವನ್ನು ಮುಂಚಿತವಾಗಿ ಕಾಯ್ದಿರಿಸಿ.',
        'ಕೇಂದ್ರದಲ್ಲಿ ಪ್ರದರ್ಶಿಸಿರುವ ಅಧಿಕೃತ ಬಾಡಿಗೆ ದರವನ್ನು ಮಾತ್ರ ಪಾವತಿಸಿ ರಶೀದಿ ಪಡೆಯಿರಿ.',
      ],
    },
    applyUrl: 'https://raitamitra.karnataka.gov.in',
    sourceUrl: 'https://raitamitra.karnataka.gov.in',
    sourceLabel: 'raitamitra.karnataka.gov.in (Dept. of Agriculture, Karnataka)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['krishi yantra dhare', 'tractor', 'rotavator', 'rental', 'chc', 'ಕೃಷಿ ಯಂತ್ರ ಧಾರೆ', 'ಟ್ರ್ಯಾಕ್ಟರ್', 'ಬಾಡಿಗೆ'],
  },
  {
    id: 'smam-mechanisation',
    featured: false,
    level: 'central',
    categoryId: 'farm-mechanisation',
    beneficiaries: ['farmers', 'small-marginal', 'women-farmers', 'sc-st'],
    name: {
      en: 'SMAM (Sub-Mission on Agricultural Mechanisation)',
      kn: 'ಎಸ್‌ಎಂಎಎಂ (ಕೃಷಿ ಯಾಂತ್ರೀಕರಣ ಉಪ-ಮಿಷನ್)',
    },
    shortTitle: {
      en: 'SMAM Equipment Subsidy',
      kn: 'SMAM ಕೃಷಿ ಉಪಕರಣ ಸಹಾಯಧನ',
    },
    department: {
      en: 'Ministry of Agriculture & Farmers Welfare, Government of India',
      kn: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: '40%–50% subsidy on eligible farm machinery',
      kn: 'ಅರ್ಹ ಕೃಷಿ ಯಂತ್ರಗಳಿಗೆ ಶೇ. 40%–50% ಸಹಾಯಧನ',
    },
    overview: {
      en: 'Central mission supporting farmers to buy modern agricultural machinery, power tillers, sprayers, and Kisan Drones, plus promoting Custom Hiring Centres.',
      kn: 'ಆಧುನಿಕ ಕೃಷಿ ಯಂತ್ರಗಳು, ಪವರ್ ಟಿಲ್ಲರ್, ಸ್ಪ್ರೇಯರ್, ಕಿಸಾನ್ ಡ್ರೋನ್ ಖರೀದಿ ಮತ್ತು ಬಾಡಿಗೆ ಕೇಂದ್ರಗಳ ಸ್ಥಾಪನೆಗೆ ಸಹಾಯಧನ ನೀಡುವ ಕೇಂದ್ರ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        '40% to 50% subsidy on eligible farm machinery depending on farmer category and machine type (subject to upper ceilings).',
        'Verify exact Karnataka machine-wise subsidy caps on agrimachinery.nic.in or kkisan.karnataka.gov.in.',
      ],
      kn: [
        'ರೈತರ ವರ್ಗ ಮತ್ತು ಯಂತ್ರದ ಪ್ರಕಾರದ ಆಧಾರದ ಮೇಲೆ ಶೇ. 40% ರಿಂದ 50% ಸಹಾಯಧನ (ಗರಿಷ್ಠ ಮಿತಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ).',
        'ಕರ್ನಾಟಕದ ಯಂತ್ರವಾರು ನಿಖರ ಸಹಾಯಧನವನ್ನು agrimachinery.nic.in ಅಥವಾ kkisan.karnataka.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Individual farmers, FPOs, cooperatives, and SHGs. Priority for small/marginal, SC/ST, and women farmers.',
        'Mandatory pre-approval is required before purchasing machinery.',
      ],
      kn: [
        'ವೈಯಕ್ತಿಕ ರೈತರು, FPO, ಸಹಕಾರ ಸಂಘಗಳು ಮತ್ತು SHG. ಸಣ್ಣ/ಅತಿ ಸಣ್ಣ, SC/ST ಮತ್ತು ಮಹಿಳಾ ರೈತರಿಗೆ ಆದ್ಯತೆ.',
        'ಯಂತ್ರ ಖರೀದಿಸುವ ಮೊದಲು ಇಲಾಖೆಯ ಪೂರ್ವಾನುಮತಿ ಪಡೆಯುವುದು ಕಡ್ಡಾಯ.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'RTC / Pahani land record', 'FRUITS ID (Karnataka)', 'Caste Certificate (if SC/ST)', 'Bank Passbook', 'Empanelled Dealer Quotation'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'RTC / ಪಹಣಿ', 'FRUITS ID', 'ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ (SC/ST)', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಮಾನ್ಯ ಡೀಲರ್ ಕೊಟೇಶನ್'],
    },
    steps: {
      en: [
        'Apply via agrimachinery.nic.in or Karnataka’s K-KISAN portal (kkisan.karnataka.gov.in) through your RSK.',
        'Wait for administrative work order / pre-approval before buying the equipment.',
        'Purchase from an empanelled vendor and submit the invoice for inspection and DBT subsidy release.',
      ],
      kn: [
        'agrimachinery.nic.in ಅಥವಾ K-KISAN ಪೋರ್ಟಲ್ (kkisan.karnataka.gov.in) / RSK ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        'ಯಂತ್ರ ಖರೀದಿಸುವ ಮೊದಲು ಇಲಾಖೆಯ ಪೂರ್ವಾನುಮತಿ ಪತ್ರಕ್ಕಾಗಿ ಕಾಯಿರಿ.',
        'ಅನುಮೋದಿತ ಮಾರಾಟಗಾರರಿಂದ ಖರೀದಿಸಿ ಬಿಲ್ ಸಲ್ಲಿಸಿದ ನಂತರ ಪರಿಶೀಲನೆ ಬಳಿಕ DBT ಸಹಾಯಧನ ಜಮೆಯಾಗುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://agrimachinery.nic.in',
    sourceUrl: 'https://agrimachinery.nic.in',
    sourceLabel: 'agrimachinery.nic.in (DA&FW India)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['smam', 'machinery', 'tractor', 'tiller', 'drone', 'equipment', 'ಯಾಂತ್ರೀಕರಣ', 'ಟಿಲ್ಲರ್', 'ಡ್ರೋನ್'],
  },
  {
    id: 'krishi-bhagya',
    featured: true,
    level: 'state',
    categoryId: 'irrigation-water',
    beneficiaries: ['farmers', 'small-marginal', 'sc-st'],
    name: {
      en: 'Krishi Bhagya Scheme',
      kn: 'ಕೃಷಿ ಭಾಗ್ಯ ಯೋಜನೆ',
    },
    shortTitle: {
      en: 'Krishi Bhagya (Farm Pond)',
      kn: 'ಕೃಷಿ ಭಾಗ್ಯ (ಕೃಷಿ ಹೊಂಡ)',
    },
    department: {
      en: 'Department of Agriculture, Government of Karnataka',
      kn: 'ಕೃಷಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: '80% (General) / 90% (SC/ST) subsidy',
      kn: 'ಶೇ. 80% (ಸಾಮಾನ್ಯ) / ಶೇ. 90% (SC/ST) ಸಹಾಯಧನ',
    },
    overview: {
      en: 'Karnataka’s signature dryland rainwater-harvesting scheme providing subsidized farm ponds (Krishi Honda), polythene lining, diesel/solar pump sets, and micro-irrigation units.',
      kn: 'ಮಳೆಯಾಶ್ರಿತ ಒಣಭೂಮಿ ರೈತರಿಗಾಗಿ ಕೃಷಿ ಹೊಂಡ, ಪಾಲಿಥಿನ್ ಲೈನಿಂಗ್, ಪಂಪ್ ಸೆಟ್ ಮತ್ತು ಹನಿ/ತುಂತುರು ನೀರಾವರಿ ಘಟಕಗಳಿಗೆ ಸಹಾಯಧನ ನೀಡುವ ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Up to 90% subsidy for SC/ST farmers and up to 80% subsidy for general category farmers on eligible package components (farm pond, lining, pump, micro-irrigation).',
        'Verify component-wise ceilings and eligible taluks in the current year notification at your RSK.',
      ],
      kn: [
        'ಕೃಷಿ ಹೊಂಡ, ಲೈನಿಂಗ್, ಪಂಪ್ ಸೆಟ್ ಮತ್ತು ಸೂಕ್ಷ್ಮ ನೀರಾವರಿ ಘಟಕಗಳ ಮೇಲೆ SC/ST ರೈತರಿಗೆ ಶೇ. 90% ಮತ್ತು ಸಾಮಾನ್ಯ ವರ್ಗದ ರೈತರಿಗೆ ಶೇ. 80% ವರೆಗೆ ಸಹಾಯಧನ.',
        'ಪ್ರಸಕ್ತ ವರ್ಷದ ಘಟಕ ಮಿತಿ ಮತ್ತು ಅರ್ಹ ತಾಲ್ಲೂಕುಗಳನ್ನು ನಿಮ್ಮ RSK ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Resident farmer of Karnataka owning agricultural land meeting minimum pond/catchment criteria (typically 1 acre or per district guideline).',
        'Must not have availed a farm pond subsidy under similar schemes during the preceding 4 years.',
      ],
      kn: [
        'ಕನಿಷ್ಠ ಜಮೀನು/ಕೃಷಿ ಹೊಂಡ ಮಾನದಂಡಗಳನ್ನು (ಸಾಮಾನ್ಯವಾಗಿ 1 ಎಕರೆ ಅಥವಾ ಜಿಲ್ಲಾ ನಿಯಮಗಳಂತೆ) ಪೂರೈಸುವ ಕರ್ನಾಟಕದ ರೈತರು.',
        'ಕಳೆದ 4 ವರ್ಷಗಳಲ್ಲಿ ಇದೇ ರೀತಿಯ ಯೋಜನೆಗಳಲ್ಲಿ ಕೃಷಿ ಹೊಂಡ ಸಹಾಯಧನ ಪಡೆದಿರಬಾರದು.',
      ],
    },
    documents: {
      en: ['FRUITS Farmer ID (FID)', 'Aadhaar Card', 'RTC / Pahani', 'Caste Certificate (if SC/ST)', 'Bank Passbook'],
      kn: ['FRUITS ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ (FID)', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'RTC / ಪಹಣಿ', 'ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ (SC/ST)', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    steps: {
      en: [
        'Visit your hobli Raitha Samparka Kendra (RSK) when Krishi Bhagya applications are invited.',
        'Submit your FRUITS ID, RTC, and component choice for site inspection.',
        'Wait for official work order approval before digging the farm pond or installing equipment.',
        'Subsidy is released after field measurement and geo-tagged verification.',
      ],
      kn: [
        'ಕೃಷಿ ಭಾಗ್ಯ ಅರ್ಜಿ ಆಹ್ವಾನಿಸಿದಾಗ ನಿಮ್ಮ ಹೋಬಳಿ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರಕ್ಕೆ (RSK) ಭೇಟಿ ನೀಡಿ.',
        'ಸ್ಥಳ ಪರಿಶೀಲನೆಗಾಗಿ FRUITS ID, RTC ಮತ್ತು ಅಗತ್ಯ ಘಟಕಗಳ ಆಯ್ಕೆಯನ್ನು ಸಲ್ಲಿಸಿ.',
        'ಕೃಷಿ ಹೊಂಡ ತೋಡುವ ಅಥವಾ ಸಾಧನ ಅಳವಡಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ಕಾರ್ಯಾದೇಶಕ್ಕಾಗಿ ಕಾಯಿರಿ.',
        'ಕ್ಷೇತ್ರ ಅಳತೆ ಮತ್ತು ಜಿಯೋ-ಟ್ಯಾಗ್ ಪರಿಶೀಲನೆಯ ನಂತರ ಸಹಾಯಧನ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://raitamitra.karnataka.gov.in',
    sourceUrl: 'https://raitamitra.karnataka.gov.in',
    sourceLabel: 'raitamitra.karnataka.gov.in (Dept. of Agriculture, Karnataka)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['krishi bhagya', 'farm pond', 'krishi honda', 'rainwater', 'irrigation', 'ಕೃಷಿ ಭಾಗ್ಯ', 'ಕೃಷಿ ಹೊಂಡ', 'ನೀರಾವರಿ'],
  },
  {
    id: 'pmksy-pdmc',
    featured: false,
    level: 'joint',
    categoryId: 'irrigation-water',
    beneficiaries: ['farmers', 'small-marginal', 'women-farmers', 'sc-st'],
    name: {
      en: 'PMKSY – Per Drop More Crop (Micro-Irrigation)',
      kn: 'ಪಿಎಂಕೆಎಸ್‌ವೈ – ಹನಿ ಮತ್ತು ತುಂತುರು ನೀರಾವರಿ',
    },
    shortTitle: {
      en: 'PMKSY Drip / Sprinkler Subsidy',
      kn: 'ಹನಿ ಮತ್ತು ತುಂತುರು ನೀರಾವರಿ',
    },
    department: {
      en: 'DA&FW (India) + Agriculture / Horticulture Departments, Karnataka',
      kn: 'ಕೃಷಿ ಸಚಿವಾಲಯ (ಭಾರತ) + ಕೃಷಿ / ತೋಟಗಾರಿಕೆ ಇಲಾಖೆ, ಕರ್ನಾಟಕ',
    },
    benefitHighlight: {
      en: 'Up to 90% combined subsidy in Karnataka',
      kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಶೇ. 90% ವರೆಗೆ ಸಂಯೋಜಿತ ಸಹಾಯಧನ',
    },
    overview: {
      en: 'Central-state micro-irrigation programme promoting water-saving drip and sprinkler systems. Karnataka provides additional state top-up over central baseline rates for eligible farmers.',
      kn: 'ನೀರು ಉಳಿಸುವ ಹನಿ ಮತ್ತು ತುಂತುರು ನೀರಾವರಿ ವ್ಯವಸ್ಥೆಗಳಿಗೆ ಕೇಂದ್ರದ ಜೊತೆಗೆ ಕರ್ನಾಟಕ ರಾಜ್ಯ ಸರ್ಕಾರ ಹೆಚ್ಚುವರಿ ಸಹಾಯಧನ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Central baseline subsidy: 55% for small/marginal farmers and 45% for others.',
        'With Karnataka State top-up, eligible farmers can receive up to 90% subsidy (area ceilings and crop category rules apply—verify on kkisan.karnataka.gov.in).',
      ],
      kn: [
        'ಕೇಂದ್ರದ ಮೂಲ ಸಹಾಯಧನ: ಸಣ್ಣ/ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ ಶೇ. 55% ಮತ್ತು ಇತರರಿಗೆ ಶೇ. 45%.',
        'ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಹೆಚ್ಚುವರಿ ನೆರವಿನೊಂದಿಗೆ ಅರ್ಹ ರೈತರಿಗೆ ಶೇ. 90% ವರೆಗೆ ಸಹಾಯಧನ (ಬೆಳೆ ಮತ್ತು ವಿಸ್ತೀರ್ಣ ಮಿತಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ).',
      ],
    },
    eligibility: {
      en: [
        'Landholding farmers in Karnataka with valid FRUITS ID and RTC; agricultural crops route via Agriculture Dept. and horticultural crops via Horticulture Dept.',
        'Pre-approval is mandatory before purchasing or installing drip/sprinkler kits.',
      ],
      kn: [
        'ಮಾನ್ಯ FRUITS ID ಮತ್ತು RTC ಹೊಂದಿರುವ ಕರ್ನಾಟಕದ ಭೂಮಾಲೀಕ ರೈತರು (ಕೃಷಿ ಬೆಳೆಗಳಿಗೆ ಕೃಷಿ ಇಲಾಖೆ, ತೋಟಗಾರಿಕೆ ಬೆಳೆಗಳಿಗೆ ತೋಟಗಾರಿಕೆ ಇಲಾಖೆ).',
        'ಸಾಧನ ಖರೀದಿ/ಅಳವಡಿಕೆಗೆ ಮುನ್ನ ಪೂರ್ವಾನುಮತಿ ಪಡೆಯುವುದು ಕಡ್ಡಾಯ.',
      ],
    },
    documents: {
      en: ['FRUITS Farmer ID (FID)', 'Aadhaar Card', 'RTC / Pahani', 'Water Source Proof', 'Caste Certificate (if SC/ST)', 'Bank Passbook'],
      kn: ['FRUITS ID', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'RTC / ಪಹಣಿ', 'ನೀರಿನ ಮೂಲದ ದಾಖಲೆ', 'ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ (SC/ST)', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    steps: {
      en: [
        'Apply via K-KISAN (kkisan.karnataka.gov.in) or at your local RSK / Horticulture office.',
        'Select an empanelled micro-irrigation supplier and obtain a work order.',
        'Install only after pre-approval; subsidy is disbursed after field verification.',
      ],
      kn: [
        'K-KISAN (kkisan.karnataka.gov.in) ಅಥವಾ ನಿಮ್ಮ RSK / ತೋಟಗಾರಿಕೆ ಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        'ಅನುಮೋದಿತ ಸರಬರಾಜುದಾರರನ್ನು ಆಯ್ಕೆಮಾಡಿ ಕಾರ್ಯಾದೇಶ ಪಡೆಯಿರಿ.',
        'ಪೂರ್ವಾನುಮತಿ ಬಳಿಕವೇ ಅಳವಡಿಸಿ; ಕ್ಷೇತ್ರ ಪರಿಶೀಲನೆಯ ನಂತರ ಸಹಾಯಧನ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://pmksy.gov.in',
    sourceUrl: 'https://pmksy.gov.in',
    sourceLabel: 'pmksy.gov.in (Ministry of Agriculture & Farmers Welfare)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['pmksy', 'drip', 'sprinkler', 'micro irrigation', '90%', 'ಹನಿ ನೀರಾವರಿ', 'ತುಂತುರು ನೀರಾವರಿ'],
  },
  {
    id: 'pm-kusum',
    featured: false,
    level: 'central',
    categoryId: 'irrigation-water',
    beneficiaries: ['farmers', 'small-marginal'],
    name: {
      en: 'PM-KUSUM (Solar Agriculture Pumps)',
      kn: 'ಪಿಎಂ-ಕುಸುಮ್ (ಸೌರ ಕೃಷಿ ಪಂಪ್ ಯೋಜನೆ)',
    },
    shortTitle: {
      en: 'PM-KUSUM Solar Pumps',
      kn: 'ಪಿಎಂ-ಕುಸುಮ್ ಸೌರ ಪಂಪ್',
    },
    department: {
      en: 'Ministry of New and Renewable Energy (MNRE), Government of India',
      kn: 'ಹೊಸ ಮತ್ತು ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ ಸಚಿವಾಲಯ (MNRE), ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Subsidized standalone / solarized farm pumps',
      kn: 'ಸಹಾಯಧನದ ಸೌರ ಕೃಷಿ ಪಂಪ್‌ಗಳು',
    },
    overview: {
      en: 'Promotes solar-powered irrigation pumps and small solar plants on farmland to reduce diesel/grid dependence and provide daytime irrigation power.',
      kn: 'ಡೀಸೆಲ್ ಅವಲಂಬನೆ ಕಡಿಮೆ ಮಾಡಿ ಹಗಲು ಹೊತ್ತಿನಲ್ಲಿ ನಿರಂತರ ನೀರಾವರಿ ವಿದ್ಯುತ್ ಪಡೆಯಲು ಸೌರ ಪಂಪ್‌ಗಳನ್ನು ಉತ್ತೇಜಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Central and State subsidies help offset the cost of standalone solar pumps (Component B) and solarizing grid-connected pumps (Component C).',
        'Exact Karnataka farmer share and tender availability change by cycle—verify directly at pmkusum.mnre.gov.in and your local ESCOM/KREDL office.',
      ],
      kn: [
        'ಸ್ವತಂತ್ರ ಸೌರ ಪಂಪ್ (Component B) ಮತ್ತು ಗ್ರಿಡ್-ಸಂಪರ್ಕಿತ ಪಂಪ್ ಸೌರೀಕರಣಕ್ಕೆ (Component C) ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸಹಾಯಧನ.',
        'ರೈತರ ವಂತಿಗೆ ಮತ್ತು ಪ್ರಸಕ್ತ ಅರ್ಜಿ ಅವಧಿಯನ್ನು pmkusum.mnre.gov.in ಮತ್ತು ನಿಮ್ಮ ESCOM/KREDL ಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Individual farmers, groups of farmers, cooperatives, and FPOs meeting land/borewell guidelines issued by the state implementing agency.',
      ],
      kn: [
        'ರಾಜ್ಯ ಅನುಷ್ಠಾನ ಸಂಸ್ಥೆಯ ಭೂಮಿ/ಬೋರ್‌ವೆಲ್ ನಿಯಮಗಳನ್ನು ಪೂರೈಸುವ ರೈತರು, ರೈತ ಗುಂಪುಗಳು, ಸಹಕಾರ ಸಂಘಗಳು ಮತ್ತು FPO.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'RTC / Pahani land record', 'Bank Passbook', 'Borewell / Water Source Proof', 'Passport Photo'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'RTC / ಪಹಣಿ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಬೋರ್‌ವೆಲ್ / ನೀರಿನ ಮೂಲ ದಾಖಲೆ', 'ಭಾವಚಿತ್ರ'],
    },
    steps: {
      en: [
        'Check active Karnataka implementation notifications through pmkusum.mnre.gov.in and avoid unverified third-party websites.',
        'Submit applications only on the official state-notified portal/DISCOM channel.',
        'Wait for official vendor allotment and pay farmer share only through notified channels.',
      ],
      kn: [
        'pmkusum.mnre.gov.in ಮೂಲಕ ಕರ್ನಾಟಕದ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಗಳನ್ನು ಮಾತ್ರ ಪರಿಶೀಲಿಸಿ; ನಕಲಿ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ನಂಬಬೇಡಿ.',
        'ರಾಜ್ಯ ಸರ್ಕಾರ ಸೂಚಿಸಿದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್/ESCOM ಮೂಲಕ ಮಾತ್ರ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        'ಅಧಿಕೃತ ಮಂಜೂರಾತಿ ಬಳಿಕ ಮಾತ್ರ ನಿಗದಿತ ರೈತ ವಂತಿಗೆಯನ್ನು ಪಾವತಿಸಿ.',
      ],
    },
    applyUrl: 'https://pmkusum.mnre.gov.in',
    sourceUrl: 'https://pmkusum.mnre.gov.in',
    sourceLabel: 'pmkusum.mnre.gov.in (MNRE India)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['pm kusum', 'solar pump', 'borewell', 'irrigation', 'renewable', 'ಸೌರ ಪಂಪ್', 'ಕುಸುಮ್'],
  },
  {
    id: 'ganga-kalyana',
    featured: false,
    level: 'state',
    categoryId: 'irrigation-water',
    beneficiaries: ['small-marginal', 'sc-st'],
    name: {
      en: 'Ganga Kalyana Scheme',
      kn: 'ಗಂಗಾ ಕಲ್ಯಾಣ ಯೋಜನೆ',
    },
    shortTitle: {
      en: 'Ganga Kalyana Borewell Subsidy',
      kn: 'ಗಂಗಾ ಕಲ್ಯಾಣ ಬೋರ್‌ವೆಲ್ ನೆರವು',
    },
    department: {
      en: 'Dr. B.R. Ambedkar / ST / Backward Classes & Minorities Development Corporations, Karnataka',
      kn: 'ಕರ್ನಾಟಕದ SC/ST/ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತರ ಅಭಿವೃದ್ಧಿ ನಿಗಮಗಳು',
    },
    benefitHighlight: {
      en: 'Borewell, pump set & electrification support',
      kn: 'ಬೋರ್‌ವೆಲ್, ಪಂಪ್ ಸೆಟ್ ಮತ್ತು ವಿದ್ಯುದೀಕರಣ ನೆರವು',
    },
    overview: {
      en: 'Karnataka welfare irrigation scheme helping small and marginal farmers from SC, ST, backward classes, and minority communities drill borewells and install electric pump sets.',
      kn: 'SC, ST, ಹಿಂದುಳಿದ ವರ್ಗಗಳು ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯಗಳ ಸಣ್ಣ/ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ ಬೋರ್‌ವೆಲ್ ಕೊರೆಯಿಸಿ, ಪಂಪ್ ಸೆಟ್ ಮತ್ತು ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಒದಗಿಸುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Subsidy and low-interest loan package for borewell drilling, pump set installation, and energization.',
        'Exact subsidy ceiling and loan ratio vary by corporation (SC/ST/OBC/Minorities)—verify current year terms on Seva Sindhu.',
      ],
      kn: [
        'ಬೋರ್‌ವೆಲ್ ಕೊರೆಯುವಿಕೆ, ಪಂಪ್ ಸೆಟ್ ಅಳವಡಿಕೆ ಮತ್ತು ವಿದ್ಯುದೀಕರಣಕ್ಕೆ ಸಹಾಯಧನ ಮತ್ತು ಕಡಿಮೆ ಬಡ್ಡಿ ಸಾಲ.',
        'ನಿಖರ ಸಹಾಯಧನ ಮಿತಿಯು ನಿಗಮದ ಪ್ರಕಾರ ಬದಲಾಗುತ್ತದೆ—ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Permanent resident of Karnataka belonging to eligible SC, ST, backward class, or minority communities.',
        'Must be a small/marginal farmer without existing perennial irrigation facilities.',
      ],
      kn: [
        'ಕರ್ನಾಟಕದ ಖಾಯಂ ನಿವಾಸಿಗಳಾಗಿದ್ದು ಅರ್ಹ SC, ST, ಹಿಂದುಳಿದ ವರ್ಗ ಅಥವಾ ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯಗಳಿಗೆ ಸೇರಿದವರಾಗಿರಬೇಕು.',
        'ಶಾಶ್ವತ ನೀರಾವರಿ ಸೌಲಭ್ಯವಿಲ್ಲದ ಸಣ್ಣ/ಅತಿ ಸಣ್ಣ ರೈತರಾಗಿರಬೇಕು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Caste & Income Certificate', 'RTC / Pahani land record', 'Small Farmer Certificate', 'Bank Passbook', 'BPL / Ration Card'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣ ಪತ್ರ', 'RTC / ಪಹಣಿ', 'ಸಣ್ಣ ರೈತ ಪ್ರಮಾಣ ಪತ್ರ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಪಡಿತರ ಚೀಟಿ'],
    },
    steps: {
      en: [
        'Apply online through the Seva Sindhu portal (sevasindhu.karnataka.gov.in) when your community corporation opens applications.',
        'Upload required caste, income, and land certificates.',
        'Follow up with the district office of the respective development corporation.',
      ],
      kn: [
        'ನಿಮ್ಮ ಸಮುದಾಯ ನಿಗಮವು ಅರ್ಜಿ ಆಹ್ವಾನಿಸಿದಾಗ ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್ (sevasindhu.karnataka.gov.in) ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        'ಜಾತಿ, ಆದಾಯ ಮತ್ತು ಭೂ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
        'ಸಂಬಂಧಪಟ್ಟ ಅಭಿವೃದ್ಧಿ ನಿಗಮದ ಜಿಲ್ಲಾ ಕಚೇರಿಯಲ್ಲಿ ಮುಂದಿನ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://sevasindhu.karnataka.gov.in',
    sourceUrl: 'https://sevasindhu.karnataka.gov.in',
    sourceLabel: 'sevasindhu.karnataka.gov.in (Government of Karnataka)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['ganga kalyana', 'borewell', 'sc', 'st', 'pump', 'seva sindhu', 'ಗಂಗಾ ಕಲ್ಯಾಣ', 'ಬೋರ್‌ವೆಲ್'],
  },
  {
    id: 'kcc-credit',
    featured: true,
    level: 'central',
    categoryId: 'loans-finance',
    beneficiaries: ['farmers', 'small-marginal', 'dairy-farmers', 'fish-farmers', 'livestock-owners'],
    name: {
      en: 'Kisan Credit Card (KCC)',
      kn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC)',
    },
    shortTitle: {
      en: 'KCC Subsidized Farm Credit',
      kn: 'KCC ಕಡಿಮೆ ಬಡ್ಡಿ ಕೃಷಿ ಸಾಲ',
    },
    department: {
      en: 'Ministry of Agriculture & Farmers Welfare & Ministry of Finance, India',
      kn: 'ಕೃಷಿ ಸಚಿವಾಲಯ ಮತ್ತು ಹಣಕಾಸು ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Effective 4% p.a. interest (up to ₹3 lakh)*',
      kn: 'ವಾರ್ಷಿಕ ಶೇ. 4% ಪರಿಣಾಮಕಾರಿ ಬಡ್ಡಿ (₹3 ಲಕ್ಷದವರೆಗೆ)*',
    },
    overview: {
      en: 'Provides timely, affordable short-term formal credit for crop cultivation, post-harvest expenses, and working capital needs of animal husbandry, dairy, and fisheries farmers.',
      kn: 'ಬೆಳೆ ಬೇಸಾಯ, ಕೊಯ್ಲಿನ ನಂತರದ ವೆಚ್ಚಗಳು ಹಾಗೂ ಪಶುಸಂಗೋಪನೆ, ಹೈನುಗಾರಿಕೆ ಮತ್ತು ಮೀನುಗಾರಿಕೆಯ ದುಡಿಯುವ ಬಂಡವಾಳಕ್ಕೆ ಸುಲಭ ಬಡ್ಡಿ ದರದಲ್ಲಿ ಸಾಲ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Short-term crop loans up to ₹3 lakh carry an effective interest rate of 4% per annum with government interest subvention and prompt repayment incentive.',
        'Also extended for working capital in animal husbandry, dairy, and fisheries (sub-limits apply—confirm exact rate at your bank).',
      ],
      kn: [
        '₹3 ಲಕ್ಷದವರೆಗಿನ ಅಲ್ಪಾವಧಿ ಬೆಳೆ ಸಾಲಗಳಿಗೆ ಬಡ್ಡಿ ಸಹಾಯಧನ ಮತ್ತು ಸಕಾಲಿಕ ಮರುಪಾವತಿ ಪ್ರೋತ್ಸಾಹಧನದೊಂದಿಗೆ ವಾರ್ಷಿಕ ಶೇ. 4% ಪರಿಣಾಮಕಾರಿ ಬಡ್ಡಿ ದರ.',
        'ಪಶುಸಂಗೋಪನೆ, ಹೈನುಗಾರಿಕೆ ಮತ್ತು ಮೀನುಗಾರಿಕೆ ಚಟುವಟಿಕೆಗಳಿಗೂ ವಿಸ್ತರಿಸಲಾಗಿದೆ (ನಿಖರ ಮಿತಿಗಳನ್ನು ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ).',
      ],
    },
    eligibility: {
      en: [
        'Individual/joint owner-cultivators, tenant farmers, oral lessees, sharecroppers, SHGs/JLGs, and eligible dairy/livestock/fishery farmers.',
      ],
      kn: [
        'ಭೂಮಾಲೀಕ ರೈತರು, ಗೇಣಿ ರೈತರು, SHG/JLG ಗುಂಪುಗಳು ಮತ್ತು ಅರ್ಹ ಹೈನುಗಾರಿಕೆ/ಪಶುಸಂಗೋಪನೆ/ಮೀನುಗಾರಿಕೆ ರೈತರು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'PAN (if available)', 'RTC / Pahani or Lease Proof', 'Passport Photo', 'Bank Account Statement / Passbook'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'PAN (ಲಭ್ಯವಿದ್ದರೆ)', 'RTC / ಪಹಣಿ ಅಥವಾ ಗೇಣಿ ದಾಖಲೆ', 'ಭಾವಚಿತ್ರ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    steps: {
      en: [
        'Visit your nearest commercial bank, Regional Rural Bank, or Primary Agricultural Credit Society (PACS) in Karnataka.',
        'Submit the KCC application form along with land/activity records and KYC.',
        'Once sanctioned, track interest subvention information via the official Kisan Rin Portal (kisanrinportal.gov.in).',
      ],
      kn: [
        'ಸಮೀಪದ ವಾಣಿಜ್ಯ ಬ್ಯಾಂಕ್, ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ ಅಥವಾ ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘಕ್ಕೆ (PACS) ಭೇಟಿ ನೀಡಿ.',
        'ಭೂಮಿ/ಚಟುವಟಿಕೆ ದಾಖಲೆ ಮತ್ತು KYC ಯೊಂದಿಗೆ KCC ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        'ಮಂಜೂರಾತಿ ನಂತರ ಅಧಿಕೃತ ಕಿಸಾನ್ ರಿನ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ (kisanrinportal.gov.in) ಬಡ್ಡಿ ಸಹಾಯಧನ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://www.kisanrinportal.gov.in',
    sourceUrl: 'https://www.kisanrinportal.gov.in',
    sourceLabel: 'kisanrinportal.gov.in (Official KRP Portal)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['kcc', 'kisan credit card', 'loan', '4%', 'credit', 'pacs', 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್', 'ಕೃಷಿ ಸಾಲ', 'ಬಡ್ಡಿ'],
  },
  {
    id: 'pmfby-insurance',
    featured: true,
    level: 'central',
    categoryId: 'crop-livestock-insurance',
    beneficiaries: ['farmers', 'small-marginal', 'women-farmers'],
    name: {
      en: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (ಬೆಳೆ ವಿಮೆ)',
    },
    shortTitle: {
      en: 'PMFBY Crop Insurance',
      kn: 'PMFBY ಬೆಳೆ ವಿಮೆ',
    },
    department: {
      en: 'Ministry of Agriculture & Farmers Welfare, Government of India',
      kn: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: '2% Kharif · 1.5% Rabi · 5% Commercial',
      kn: 'ಖರೀಫ್ 2% · ರಬಿ 1.5% · ವಾಣಿಜ್ಯ ಬೆಳೆ 5%',
    },
    overview: {
      en: 'Affordable comprehensive crop insurance shielding farmers against yield loss caused by drought, flood, hailstorm, unseasonal rain, pests, and crop diseases.',
      kn: 'ಬರ, ಪ್ರವಾಹ, ಆಲಿಕಲ್ಲು ಮಳೆ, ಅಕಾಲಿಕ ಮಳೆ, ಕೀಟ ಮತ್ತು ರೋಗಗಳಿಂದಾಗುವ ಬೆಳೆ ನಷ್ಟಕ್ಕೆ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂನಲ್ಲಿ ವಿಮಾ ರಕ್ಷಣೆ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Low capped farmer premium rates: 2% for Kharif food/oilseed crops, 1.5% for Rabi crops, and 5% for annual commercial/horticultural crops.',
        'Remaining actuarial premium is subsidized by Central and State Governments.',
      ],
      kn: [
        'ರೈತರಿಗೆ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂ: ಖರೀಫ್ ಬೆಳೆಗಳಿಗೆ 2%, ರಬಿ ಬೆಳೆಗಳಿಗೆ 1.5% ಮತ್ತು ವಾರ್ಷಿಕ ವಾಣಿಜ್ಯ/ತೋಟಗಾರಿಕೆ ಬೆಳೆಗಳಿಗೆ 5%.',
        'ಉಳಿದ ವಿಮಾ ಪ್ರೀಮಿಯಂ ಮೊತ್ತವನ್ನು ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರಗಳು ಭರಿಸುತ್ತವೆ.',
      ],
    },
    eligibility: {
      en: [
        'All farmers including sharecroppers and tenant farmers growing notified crops in notified taluks/hoblis of Karnataka.',
        'Enrolment must be completed before the official seasonal cut-off date announced by the State.',
      ],
      kn: [
        'ಕರ್ನಾಟಕದ ಅಧಿಸೂಚಿತ ತಾಲ್ಲೂಕು/ಹೋಬಳಿಗಳಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ಮಾಲೀಕ ಮತ್ತು ಗೇಣಿ ರೈತರು.',
        'ರಾಜ್ಯ ಸರ್ಕಾರ ಪ್ರಕಟಿಸುವ ಕೊನೆಯ ದಿನಾಂಕದೊಳಗೆ ವಿಮೆ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಬೇಕು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'RTC / Pahani land record', 'Sowing Certificate / Crop Survey', 'Bank Passbook', 'Tenant Agreement (if applicable)'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'RTC / ಪಹಣಿ', 'ಬಿತ್ತನೆ ಪ್ರಮಾಣ ಪತ್ರ / ಬೆಳೆ ಸಮೀಕ್ಷೆ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಗೇಣಿ ಕರಾರು (ಅನ್ವಯಿಸಿದರೆ)'],
    },
    steps: {
      en: [
        'Check your notified crop and premium on pmfby.gov.in (or Samrakshane portal in Karnataka).',
        'Enrol via bank, CSC, Grama One, or directly on pmfby.gov.in before the seasonal deadline.',
        'Report localized crop damage within 72 hours through the Crop Insurance app or helpline.',
      ],
      kn: [
        'pmfby.gov.in (ಅಥವಾ ಕರ್ನಾಟಕದ ಸಂರಕ್ಷಣೆ ಪೋರ್ಟಲ್) ನಲ್ಲಿ ನಿಮ್ಮ ಬೆಳೆ ಮತ್ತು ಪ್ರೀಮಿಯಂ ಪರಿಶೀಲಿಸಿ.',
        'ಕೊನೆಯ ದಿನಾಂಕದೊಳಗೆ ಬ್ಯಾಂಕ್, CSC, ಗ್ರಾಮ ಒನ್ ಅಥವಾ pmfby.gov.in ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ.',
        'ಸ್ಥಳೀಯ ಬೆಳೆ ಹಾನಿ ಸಂಭವಿಸಿದರೆ 72 ಗಂಟೆಗಳೊಳಗೆ ವಿಮಾ ಆ್ಯಪ್ ಅಥವಾ ಸಹಾಯವಾಣಿಗೆ ತಿಳಿಸಿ.',
      ],
    },
    applyUrl: 'https://pmfby.gov.in',
    sourceUrl: 'https://pmfby.gov.in',
    sourceLabel: 'pmfby.gov.in (Official PMFBY Portal)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['pmfby', 'crop insurance', 'samrakshane', 'kharif', 'rabi', 'ಬೆಳೆ ವಿಮೆ', 'ಸಂರಕ್ಷಣೆ'],
  },
  {
    id: 'livestock-insurance',
    featured: false,
    level: 'central',
    categoryId: 'crop-livestock-insurance',
    beneficiaries: ['livestock-owners', 'dairy-farmers', 'small-marginal', 'sc-st'],
    name: {
      en: 'Livestock Insurance Scheme (Rashtriya Pashudhan Bima)',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಪಶುಧನ ವಿಮಾ ಯೋಜನೆ (ಜಾನುವಾರು ವಿಮೆ)',
    },
    shortTitle: {
      en: 'Livestock Insurance (Pashudhan Bima)',
      kn: 'ಜಾನುವಾರು ವಿಮೆ (ಪಶುಧನ ಬೀಮಾ)',
    },
    department: {
      en: 'Department of Animal Husbandry & Dairying (DAHD), Government of India',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಮತ್ತು ಹೈನುಗಾರಿಕೆ ಇಲಾಖೆ (DAHD), ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Subsidized premium mortality protection',
      kn: 'ಸಹಾಯಧನದ ಪ್ರೀಮಿಯಂನಲ್ಲಿ ಜಾನುವಾರು ವಿಮೆ',
    },
    overview: {
      en: 'Protects cattle, buffaloes, sheep, goats, and other notified livestock against sudden death due to disease, accident, or natural calamity.',
      kn: 'ರೋಗ, ಅಪಘಾತ ಅಥವಾ ಪ್ರಾಕೃತಿಕ ವಿಕೋಪಗಳಿಂದ ಹಸು, ಎಮ್ಮೆ, ಕುರಿ, ಮೇಕೆ ಮುಂತಾದ ಜಾನುವಾರುಗಳ ಅಕಾಲಿಕ ಮರಣದ ಆರ್ಥಿಕ ನಷ್ಟದಿಂದ ರಕ್ಷಣೆ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Substantial government premium subsidy on livestock insurance policies.',
        'Exact farmer premium share, eligible animal counts, and claim steps are published on rashtriyapashubima.dahd.gov.in.',
      ],
      kn: [
        'ಜಾನುವಾರು ವಿಮಾ ಪ್ರೀಮಿಯಂ ಮೇಲೆ ಸರ್ಕಾರದ ಮಹತ್ವದ ಸಹಾಯಧನ.',
        'ರೈತರ ಪ್ರೀಮಿಯಂ ಪಾಲು, ಅರ್ಹ ಜಾನುವಾರು ಸಂಖ್ಯೆ ಮತ್ತು ಕ್ಲೈಮ್ ನಿಯಮಗಳನ್ನು rashtriyapashubima.dahd.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Livestock owners and dairy farmers in Karnataka keeping healthy, veterinary-certified and ear-tagged animals.',
      ],
      kn: [
        'ಪಶುವೈದ್ಯರಿಂದ ಆರೋಗ್ಯ ದೃಢೀಕರಿಸಿದ ಮತ್ತು ಕಿವಿ ಟ್ಯಾಗ್ (Ear Tag) ಹೊಂದಿರುವ ಜಾನುವಾರುಗಳನ್ನು ಸಾಕುವ ರೈತರು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Animal Health & Valuation Certificate (from Vet)', 'Ear-Tag Identification Number', 'Bank Passbook'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಪಶುವೈದ್ಯಕೀಯ ಆರೋಗ್ಯ ಮತ್ತು ಮೌಲ್ಯಮಾಪನ ಪತ್ರ', 'ಕಿವಿ ಟ್ಯಾಗ್ (Ear Tag) ಸಂಖ್ಯೆ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    steps: {
      en: [
        'Visit your nearest Taluk Veterinary Hospital to request animal tagging, valuation, and enrolment.',
        'Check digital policy and claim guidance on rashtriyapashubima.dahd.gov.in.',
      ],
      kn: [
        'ಜಾನುವಾರು ಟ್ಯಾಗಿಂಗ್, ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ವಿಮಾ ನೋಂದಣಿಗಾಗಿ ಸಮೀಪದ ತಾಲ್ಲೂಕು ಪಶುವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ.',
        'rashtriyapashubima.dahd.gov.in ನಲ್ಲಿ ಡಿಜಿಟಲ್ ಪಾಲಿಸಿ ಮತ್ತು ಕ್ಲೈಮ್ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ.',
      ],
    },
    applyUrl: 'https://rashtriyapashubima.dahd.gov.in',
    sourceUrl: 'https://rashtriyapashubima.dahd.gov.in',
    sourceLabel: 'rashtriyapashubima.dahd.gov.in (DAHD India)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['livestock insurance', 'pashudhan bima', 'cattle insurance', 'ಜಾನುವಾರು ವಿಮೆ', 'ಪಶುಧನ ವಿಮೆ'],
  },
  {
    id: 'pm-kmy-pension',
    featured: false,
    level: 'central',
    categoryId: 'farmer-welfare-pensions',
    beneficiaries: ['small-marginal', 'farmers', 'women-farmers'],
    name: {
      en: 'PM-KISAN Maan-Dhan Yojana (PM-KMY Pension)',
      kn: 'ಪಿಎಂ-ಕಿಸಾನ್ ಮಾನ್-ಧನ್ ಯೋಜನೆ (ರೈತ ಪಿಂಚಣಿ)',
    },
    shortTitle: {
      en: 'PM-KMY ₹3,000/mo Pension',
      kn: 'PM-KMY ತಿಂಗಳಿಗೆ ₹3,000 ಪಿಂಚಣಿ',
    },
    department: {
      en: 'Ministry of Agriculture & Farmers Welfare, Government of India',
      kn: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: '₹3,000 / month pension after age 60',
      kn: '60 ವರ್ಷಗಳ ನಂತರ ತಿಂಗಳಿಗೆ ₹3,000 ಖಚಿತ ಪಿಂಚಣಿ',
    },
    overview: {
      en: 'Voluntary, contributory old-age social security pension scheme providing an assured ₹3,000 monthly pension to small and marginal farmers after turning 60.',
      kn: 'ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ 60 ವರ್ಷ ವಯಸ್ಸಿನ ನಂತರ ತಿಂಗಳಿಗೆ ₹3,000 ಖಚಿತ ಪಿಂಚಣಿ ನೀಡುವ ಸ್ವಯಂಪ್ರೇರಿತ ವೃದ್ಧಾಪ್ಯ ಭದ್ರತಾ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Minimum assured pension of ₹3,000 per month upon reaching age 60.',
        'Equal matching monthly contribution paid by the Central Government into the farmer’s pension fund (entry-age based contribution schedule).',
      ],
      kn: [
        '60 ವರ್ಷ ಪೂರ್ಣಗೊಂಡ ನಂತರ ತಿಂಗಳಿಗೆ ಕನಿಷ್ಠ ₹3,000 ಖಚಿತ ಪಿಂಚಣಿ.',
        'ರೈತರು ಪಾವತಿಸುವ ಮಾಸಿಕ ವಂತಿಗೆಗೆ ಸಮನಾದ ಮೊತ್ತವನ್ನು ಕೇಂದ್ರ ಸರ್ಕಾರವೂ ಜಮೆ ಮಾಡುತ್ತದೆ.',
      ],
    },
    eligibility: {
      en: [
        'Small and marginal farmers aged 18 to 40 years with cultivable landholding up to 2 hectares as per state land records.',
        'Farmers covered under other statutory social security schemes (such as NPS/ESIC/EPFO) or higher-income exclusions—verify full rules at maandhan.in.',
      ],
      kn: [
        'ರಾಜ್ಯ ಭೂ ದಾಖಲೆಗಳಂತೆ 2 ಹೆಕ್ಟೇರ್‌ವರೆಗೆ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ 18 ರಿಂದ 40 ವರ್ಷ ವಯಸ್ಸಿನ ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರು.',
        'ಇತರ ಶಾಸನಬದ್ಧ ಪಿಂಚಣಿ ಯೋಜನೆಗಳ ವಿನಾಯಿತಿ ನಿಯಮಗಳನ್ನು maandhan.in ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Savings Bank Account / IFSC Details', 'RTC / Land Record confirming <= 2 ha', 'Active Mobile Number'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಉಳಿತಾಯ ಬ್ಯಾಂಕ್ ಖಾತೆ / IFSC ವಿವರ', '2 ಹೆಕ್ಟೇರ್‌ ಒಳಗಿನ RTC ಭೂ ದಾಖಲೆ', 'ಸಕ್ರಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ'],
    },
    steps: {
      en: [
        'Visit your nearest CSC (Common Service Centre) or register online at maandhan.in.',
        'Complete Aadhaar verification and set up auto-debit mandate for your age-based monthly contribution.',
        'Download your Kisan Pension Card for future records.',
      ],
      kn: [
        'ಸಮೀಪದ CSC ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ maandhan.in ನಲ್ಲಿ ಆನ್‌ಲೈನ್ ನೋಂದಾಯಿಸಿ.',
        'ಆಧಾರ್ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ ವಯಸ್ಸಿನ ಆಧಾರಿತ ಮಾಸಿಕ ವಂತಿಗೆಗೆ ಆಟೋ-ಡೆಬಿಟ್ ಹೊಂದಿಸಿ.',
        'ಭವಿಷ್ಯದ ದಾಖಲೆಗಾಗಿ ನಿಮ್ಮ ಕಿಸಾನ್ ಪಿಂಚಣಿ ಕಾರ್ಡ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.',
      ],
    },
    applyUrl: 'https://maandhan.in',
    sourceUrl: 'https://maandhan.in',
    sourceLabel: 'maandhan.in (Official Pension Portal)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['pm kmy', 'pension', 'maandhan', '3000', 'old age', 'ಪಿಂಚಣಿ', 'ಮಾನ್ ಧನ್'],
  },
  {
    id: 'raitha-vidya-nidhi',
    featured: false,
    level: 'state',
    categoryId: 'farmer-welfare-pensions',
    beneficiaries: ['students', 'farmers', 'women-farmers', 'sc-st'],
    name: {
      en: 'CM Raitha Vidya Nidhi (Farmer Scholarship)',
      kn: 'ಮುಖ್ಯಮಂತ್ರಿ ರೈತ ವಿದ್ಯಾನಿಧಿ (ವಿದ್ಯಾರ್ಥಿವೇತನ)',
    },
    shortTitle: {
      en: 'Raitha Vidya Nidhi Scholarship',
      kn: 'ರೈತ ವಿದ್ಯಾನಿಧಿ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    department: {
      en: 'Department of Agriculture & State Scholarship Portal (SSP), Karnataka',
      kn: 'ಕೃಷಿ ಇಲಾಖೆ ಮತ್ತು ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (SSP), ಕರ್ನಾಟಕ',
    },
    benefitHighlight: {
      en: 'Annual scholarship (₹2,500–₹11,000+)*',
      kn: 'ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ (₹2,500–₹11,000+)*',
    },
    overview: {
      en: 'Annual education scholarship supporting children of registered Karnataka farmers and agricultural labourers pursuing higher education across PUC, ITI, Diploma, Degree, PG, Engineering, and Medical courses.',
      kn: 'PUC, ITI, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಸ್ನಾತಕೋತ್ತರ, ಇಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ವೈದ್ಯಕೀಯ ಶಿಕ್ಷಣ ಪಡೆಯುತ್ತಿರುವ ಕರ್ನಾಟಕದ ರೈತರ ಮಕ್ಕಳಿಗೆ ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ.',
    },
    benefits: {
      en: [
        'Annual scholarship slabs ranging roughly from ₹2,500 to ₹11,000+ depending on course type and gender.',
        'Verify exact current-year slab amounts on ssp.postmatric.karnataka.gov.in.',
      ],
      kn: [
        'ಕೋರ್ಸ್ ಪ್ರಕಾರ ಮತ್ತು ಲಿಂಗದ ಆಧಾರದ ಮೇಲೆ ವರ್ಷಕ್ಕೆ ಸುಮಾರು ₹2,500 ರಿಂದ ₹11,000+ ವರೆಗಿನ ವಿದ್ಯಾರ್ಥಿವೇತನ.',
        'ಪ್ರಸಕ್ತ ವರ್ಷದ ನಿಖರ ಮೊತ್ತಗಳನ್ನು ssp.postmatric.karnataka.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Parent/guardian must be a registered farmer in Karnataka holding a valid FRUITS Farmer ID (FID).',
        'Student must be enrolled in a recognized post-matric course in Karnataka.',
      ],
      kn: [
        'ವಿದ್ಯಾರ್ಥಿಯ ಪೋಷಕರು ಮಾನ್ಯವಾದ FRUITS ಗುರುತಿನ ಸಂಖ್ಯೆ (FID) ಹೊಂದಿರುವ ಕರ್ನಾಟಕದ ನೋಂದಾಯಿತ ರೈತರಾಗಿರಬೇಕು.',
        'ವಿದ್ಯಾರ್ಥಿಯು ಕರ್ನಾಟಕದ ಮಾನ್ಯತೆ ಪಡೆದ ಮೆಟ್ರಿಕ್-ನಂತರದ ಕೋರ್ಸ್‌ನಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.',
      ],
    },
    documents: {
      en: ['Student & Parent Aadhaar', 'Parent’s FRUITS ID (FID)', 'College / Course Enrollment Number', 'Previous Year Marks Card', 'Aadhaar-linked Bank Account'],
      kn: ['ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಪೋಷಕರ ಆಧಾರ್', 'ಪೋಷಕರ FRUITS ID (FID)', 'ಕಾಲೇಜು/ಕೋರ್ಸ್ ನೋಂದಣಿ ಸಂಖ್ಯೆ', 'ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ', 'ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಖಾತೆ'],
    },
    steps: {
      en: [
        'Confirm parent’s FRUITS ID is active and linked with RTC land records.',
        'Apply online on the State Scholarship Portal: ssp.postmatric.karnataka.gov.in.',
        'Verify institution e-attestation and track DBT disbursement status on SSP.',
      ],
      kn: [
        'ಪೋಷಕರ FRUITS ID ಸಕ್ರಿಯವಾಗಿದ್ದು RTC ಭೂ ದಾಖಲೆಯೊಂದಿಗೆ ಜೋಡಣೆಯಾಗಿರುವುದನ್ನು ದೃಢೀಕರಿಸಿ.',
        'ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ (ssp.postmatric.karnataka.gov.in) ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        'ಕಾಲೇಜು ದೃಢೀಕರಣ ಪೂರ್ಣಗೊಂಡ ಬಳಿಕ SSP ನಲ್ಲಿ DBT ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://ssp.postmatric.karnataka.gov.in',
    sourceUrl: 'https://ssp.postmatric.karnataka.gov.in',
    sourceLabel: 'ssp.postmatric.karnataka.gov.in (Karnataka SSP)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['raitha vidya nidhi', 'scholarship', 'student', 'ssp', 'fruits', 'ರೈತ ವಿದ್ಯಾನಿಧಿ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'],
  },
  // =========================================================================
  // ADDITIONAL ANIMAL HUSBANDRY, LIVESTOCK, DAIRY, HORTICULTURE & WELFARE SCHEMES
  // =========================================================================
  {
    id: 'amrutha-swabhimaani-kurigaahi',
    featured: true,
    level: 'state',
    categoryId: 'animal-husbandry',
    beneficiaries: ['livestock-owners', 'farmers', 'small-marginal', 'sc-st'],
    name: {
      en: 'Amrutha Swabhimaani Kurigaahi Yojane (20+1 Sheep/Goat Unit)',
      kn: 'ಅಮೃತ ಸ್ವಾಭಿಮಾನಿ ಕುರಿಗಾಹಿ ಯೋಜನೆ (20+1 ಕುರಿ/ಮೇಕೆ ಘಟಕ)',
    },
    shortTitle: {
      en: '20+1 Sheep/Goat Unit Subsidy',
      kn: '20+1 ಕುರಿ/ಮೇಕೆ ಘಟಕ ಸಹಾಯಧನ',
    },
    department: {
      en: 'Karnataka Sheep and Wool Development Corporation Ltd. (KSWDCL)',
      kn: 'ಕರ್ನಾಟಕ ಕುರಿ ಮತ್ತು ಉಣ್ಣೆ ಅಭಿವೃದ್ಧಿ ನಿಗಮ ನಿಯಮಿತ (KSWDCL)',
    },
    benefitHighlight: {
      en: '20+1 unit (₹1.75 lakh cost, subsidy + loan)',
      kn: '20+1 ಘಟಕ (₹1.75 ಲಕ್ಷ ವೆಚ್ಚ, ಸಹಾಯಧನ + ಸಾಲ)',
    },
    overview: {
      en: 'Special Karnataka livelihood scheme supporting eligible shepherd cooperative society members with a 20+1 sheep or goat unit (20 ewes/does + 1 ram/buck) through a combination of government subsidy, loan, and beneficiary contribution.',
      kn: 'ಅರ್ಹ ಕುರಿ ಮತ್ತು ಉಣ್ಣೆ ಉತ್ಪಾದಕರ ಸಹಕಾರ ಸಂಘಗಳ ಸದಸ್ಯರಿಗೆ ಸರ್ಕಾರಿ ಸಹಾಯಧನ, ಸಾಲ ಮತ್ತು ಫಲಾನುಭವಿ ವಂತಿಗೆ ಮೂಲಕ 20+1 ಕುರಿ/ಮೇಕೆ ಘಟಕ ಒದಗಿಸುವ ಕರ್ನಾಟಕದ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Total unit cost of ₹1,75,000 for 20 sheep/goats + 1 ram/buck.',
        'Funded through government subsidy, institutional loan (e.g., NCDC/bank linkage), and beneficiary share—verify current exact split at your district KSWDCL office.',
      ],
      kn: [
        '20 ಕುರಿ/ಮೇಕೆ + 1 ಟಗರು/ಹೋತ ಘಟಕದ ಒಟ್ಟು ವೆಚ್ಚ ₹1,75,000.',
        'ಸರ್ಕಾರಿ ಸಹಾಯಧನ, ಸಾಂಸ್ಥಿಕ ಸಾಲ ಮತ್ತು ಫಲಾನುಭವಿ ವಂತಿಗೆ ಮೂಲಕ ಅನುಷ್ಠಾನ—ನಿಖರ ಪಾಲನ್ನು ಜಿಲ್ಲಾ KSWDCL ಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Economically weaker members of registered Sheep and Wool Producers Cooperative Societies in Karnataka.',
        'Verify current year beneficiary quotas and selection norms with KSWDCL or your District Veterinary Office.',
      ],
      kn: [
        'ಕರ್ನಾಟಕದ ನೋಂದಾಯಿತ ಕುರಿ ಮತ್ತು ಉಣ್ಣೆ ಉತ್ಪಾದಕರ ಸಹಕಾರ ಸಂಘಗಳ ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ ಸದಸ್ಯರು.',
        'ಪ್ರಸಕ್ತ ಸಾಲಿನ ಆಯ್ಕೆ ನಿಯಮಗಳು ಮತ್ತು ಗುರಿಯನ್ನು KSWDCL ಅಥವಾ ಜಿಲ್ಲಾ ಪಶುವೈದ್ಯಕೀಯ ಕಚೇರಿಯಲ್ಲಿ ದೃಢೀಕರಿಸಿ.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Ration Card', 'Cooperative Society Membership Certificate', 'Bank Passbook', 'Caste & Income Certificate (if applicable)'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಪಡಿತರ ಚೀಟಿ', 'ಸಹಕಾರ ಸಂಘದ ಸದಸ್ಯತ್ವ ಪ್ರಮಾಣ ಪತ್ರ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣ ಪತ್ರ'],
    },
    steps: {
      en: [
        'Confirm your active membership in a registered Sheep & Wool Producers Cooperative Society.',
        'Apply through your cooperative society / district KSWDCL implementation officer when applications open.',
        'Complete bank/society verification to receive the insured livestock unit.',
      ],
      kn: [
        'ನೋಂದಾಯಿತ ಕುರಿ ಮತ್ತು ಉಣ್ಣೆ ಉತ್ಪಾದಕರ ಸಹಕಾರ ಸಂಘದಲ್ಲಿ ನಿಮ್ಮ ಸದಸ್ಯತ್ವವನ್ನು ಖಚಿತಪಡಿಸಿ.',
        'ಅರ್ಜಿ ಆಹ್ವಾನಿಸಿದಾಗ ಸಹಕಾರ ಸಂಘ ಅಥವಾ ಜಿಲ್ಲಾ KSWDCL ಅಧಿಕಾರಿಯ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        'ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡ ಬಳಿಕ ವಿಮೆ ಸಹಿತ ಕುರಿ/ಮೇಕೆ ಘಟಕ ಪಡೆಯಿರಿ.',
      ],
    },
    applyUrl: 'https://ahvs.kar.nic.in',
    sourceUrl: 'https://ahvs.kar.nic.in',
    sourceLabel: 'ahvs.kar.nic.in / KSWDCL (Hebbal, Bengaluru)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['sheep', 'goat', 'kurigaahi', 'amrutha', 'kswdcl', 'animal subsidy', '20+1', 'ಕುರಿ', 'ಮೇಕೆ', 'ಕುರಿಗಾಹಿ'],
  },
  {
    id: 'kswdc-sc-st-sheep-unit',
    featured: false,
    level: 'state',
    categoryId: 'animal-husbandry',
    beneficiaries: ['livestock-owners', 'sc-st', 'small-marginal'],
    name: {
      en: 'KSWDCL 10+1 Sheep / Goat Unit Subsidy (SC/ST)',
      kn: 'KSWDCL 10+1 ಕುರಿ / ಮೇಕೆ ಘಟಕ ಸಹಾಯಧನ (SC/ST)',
    },
    shortTitle: {
      en: '10+1 Sheep/Goat Unit (SC/ST)',
      kn: '10+1 ಕುರಿ/ಮೇಕೆ ಘಟಕ (SC/ST)',
    },
    department: {
      en: 'Karnataka Sheep and Wool Development Corporation Ltd. (KSWDCL)',
      kn: 'ಕರ್ನಾಟಕ ಕುರಿ ಮತ್ತು ಉಣ್ಣೆ ಅಭಿವೃದ್ಧಿ ನಿಗಮ ನಿಯಮಿತ (KSWDCL)',
    },
    benefitHighlight: {
      en: '₹22,500 subsidy (25% on ₹90,000 unit)*',
      kn: '₹22,500 ಸಹಾಯಧನ (₹90,000 ಘಟಕದಲ್ಲಿ ಶೇ. 25%)*',
    },
    overview: {
      en: 'Supports SC and ST rural beneficiaries in Karnataka to establish a 10+1 sheep or goat rearing unit through credit-linked government subsidy.',
      kn: 'ಕರ್ನಾಟಕದ SC ಮತ್ತು ST ಗ್ರಾಮೀಣ ಫಲಾನುಭವಿಗಳು 10+1 ಕುರಿ ಅಥವಾ ಮೇಕೆ ಸಾಕಾಣಿಕೆ ಘಟಕ ಸ್ಥಾಪಿಸಲು ಸಾಲ-ಸಂಪರ್ಕಿತ ಸಹಾಯಧನ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Unit cost of ₹90,000 for 10 sheep/goats + 1 ram/buck.',
        '25% subsidy amounting to ₹22,500 (remaining ₹67,500 via bank linkage / beneficiary share). Note: higher subsidy ratios may apply in specific special annual allocations—verify with your district office.',
      ],
      kn: [
        '10 ಕುರಿ/ಮೇಕೆ + 1 ಟಗರು/ಹೋತ ಘಟಕದ ವೆಚ್ಚ ₹90,000.',
        'ಶೇ. 25% ಸಹಾಯಧನ ₹22,500 (ಉಳಿದ ಮೊತ್ತ ಬ್ಯಾಂಕ್ ಸಾಲ/ವಂತಿಗೆ ಮೂಲಕ). ವಿಶೇಷ ವಾರ್ಷಿಕ ಹಂಚಿಕೆಗಳಲ್ಲಿ ಹೆಚ್ಚಿನ ಸಹಾಯಧನ ಇರಬಹುದು—ಜಿಲ್ಲಾ ಕಚೇರಿಯಲ್ಲಿ ದೃಢೀಕರಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'SC/ST residents of Karnataka interested in sheep or goat rearing and meeting annual district selection guidelines.',
      ],
      kn: [
        'ಕುರಿ/ಮೇಕೆ ಸಾಕಾಣಿಕೆಯಲ್ಲಿ ಆಸಕ್ತಿ ಹೊಂದಿರುವ ಕರ್ನಾಟಕದ ಅರ್ಹ SC/ST ನಿವಾಸಿಗಳು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Caste Certificate (SC/ST)', 'Income Certificate', 'Ration Card', 'Bank Passbook'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ (SC/ST)', 'ಆದಾಯ ಪ್ರಮಾಣ ಪತ್ರ', 'ಪಡಿತರ ಚೀಟಿ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    steps: {
      en: [
        'Visit your District KSWDCL / AHVS office or Taluk Veterinary Hospital for active SCP/TSP notifications.',
        'Submit your application with SC/ST certificate and bank details for committee selection.',
      ],
      kn: [
        'ಪ್ರಸಕ್ತ SCP/TSP ಅಧಿಸೂಚನೆಗಾಗಿ ಜಿಲ್ಲಾ KSWDCL / AHVS ಕಚೇರಿ ಅಥವಾ ತಾಲ್ಲೂಕು ಪಶುವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ.',
        'ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://ahvs.kar.nic.in',
    sourceUrl: 'https://ahvs.kar.nic.in',
    sourceLabel: 'ahvs.kar.nic.in (KSWDCL / AHVS Karnataka)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['10+1', 'sheep', 'goat', 'sc', 'st', 'tsp', 'scp', 'kswdcl', 'ಕುರಿ ಘಟಕ', 'ಮೇಕೆ ಘಟಕ'],
  },
  {
    id: 'anugraha-livestock-compensation',
    featured: true,
    level: 'state',
    categoryId: 'crop-livestock-insurance',
    beneficiaries: ['livestock-owners', 'dairy-farmers', 'farmers', 'small-marginal'],
    name: {
      en: 'Anugraha Scheme (Uninsured Livestock Death Compensation)',
      kn: 'ಅನುಗ್ರಹ ಯೋಜನೆ (ಜಾನುವಾರು ಮರಣ ಪರಿಹಾರ)',
    },
    shortTitle: {
      en: 'Anugraha Livestock Compensation',
      kn: 'ಅನುಗ್ರಹ ಜಾನುವಾರು ಪರಿಹಾರ',
    },
    department: {
      en: 'Department of Animal Husbandry & Veterinary Services (AHVS), Karnataka',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಮತ್ತು ಪಶುವೈದ್ಯಕೀಯ ಸೇವಾ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: '₹15,000 cattle · ₹7,500 sheep/goat · ₹5,000 lamb',
      kn: 'ಹಸು/ಎಮ್ಮೆ ₹15,000 · ಕುರಿ/ಮೇಕೆ ₹7,500 · ಮರಿ ₹5,000',
    },
    overview: {
      en: 'Ex-gratia financial relief paid by the Government of Karnataka to farmers when uninsured cattle, buffaloes, bullocks, sheep, or goats die unexpectedly due to accidents or notified natural calamities.',
      kn: 'ವಿಮೆ ಇಲ್ಲದ ಹಸು, ಎಮ್ಮೆ, ಎತ್ತು, ಕುರಿ ಅಥವಾ ಮೇಕೆಗಳು ಅಪಘಾತ ಅಥವಾ ಪ್ರಾಕೃತಿಕ ವಿಕೋಪಗಳಿಂದ ಮರಣ ಹೊಂದಿದಾಗ ಕರ್ನಾಟಕ ಸರ್ಕಾರ ನೀಡುವ ಆರ್ಥಿಕ ಪರಿಹಾರ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        '₹15,000 per uninsured cow, buffalo, or bullock (aged above 6 months).',
        '₹7,500 per adult uninsured sheep or goat (aged above 6 months).',
        '₹5,000 per lamb/kid (aged 3 to 6 months).',
      ],
      kn: [
        '6 ತಿಂಗಳಿಗಿಂತ ಮೇಲ್ಪಟ್ಟ ವಿಮೆ ಇಲ್ಲದ ಹಸು, ಎಮ್ಮೆ ಅಥವಾ ಎತ್ತಿಗೆ ₹15,000 ಪರಿಹಾರ.',
        '6 ತಿಂಗಳಿಗಿಂತ ಮೇಲ್ಪಟ್ಟ ಕುರಿ ಅಥವಾ ಮೇಕೆಗೆ ₹7,500 ಪರಿಹಾರ.',
        '3 ರಿಂದ 6 ತಿಂಗಳ ಕುರಿ/ಮೇಕೆ ಮರಿಗೆ ₹5,000 ಪರಿಹಾರ.',
      ],
    },
    eligibility: {
      en: [
        'Animal must be uninsured and owned by a Karnataka farmer/livestock owner.',
        'Post-mortem examination by a certified government veterinary doctor and required photos are mandatory.',
      ],
      kn: [
        'ಜಾನುವಾರು ಯಾವುದೇ ವಾಣಿಜ್ಯ ವಿಮೆ ಹೊಂದಿರಬಾರದು ಮತ್ತು ಕರ್ನಾಟಕದ ರೈತರಿಗೆ ಸೇರಿರಬೇಕು.',
        'ಸರ್ಕಾರಿ ಪಶುವೈದ್ಯರಿಂದ ಮರಣೋತ್ತರ ಪರೀಕ್ಷೆ (Post-mortem) ಮತ್ತು ಫೋಟೋ ಸಾಕ್ಷ್ಯ ಕಡ್ಡಾಯ.',
      ],
    },
    documents: {
      en: ['Claim Application Form', 'Certified Veterinary Post-Mortem Report', 'Photos of dead animal with beneficiary & vet', 'Aadhaar Card', 'Aadhaar-linked Bank Passbook'],
      kn: ['ಪರಿಹಾರ ಅರ್ಜಿ ನಮೂನೆ', 'ಪಶುವೈದ್ಯರ ಮರಣೋತ್ತರ ಪರೀಕ್ಷಾ ವರದಿ', 'ಫಲಾನುಭವಿ ಮತ್ತು ವೈದ್ಯರೊಂದಿಗೆ ಮೃತ ಪ್ರಾಣಿಯ ಫೋಟೋ', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    steps: {
      en: [
        'Immediately inform your nearest Government Veterinary Doctor / Hospital upon accidental death.',
        'Get the official post-mortem conducted and take clear required photographs.',
        'Submit the Anugraha claim form with documents at the Taluk Veterinary Hospital for DBT payout.',
      ],
      kn: [
        'ಜಾನುವಾರು ಮರಣ ಹೊಂದಿದ ತಕ್ಷಣ ಸಮೀಪದ ಸರ್ಕಾರಿ ಪಶುವೈದ್ಯರಿಗೆ/ಆಸ್ಪತ್ರೆಗೆ ಮಾಹಿತಿ ನೀಡಿ.',
        'ಅಧಿಕೃತ ಮರಣೋತ್ತರ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ ಅಗತ್ಯ ಫೋಟೋಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.',
        'ದಾಖಲೆಗಳೊಂದಿಗೆ ತಾಲ್ಲೂಕು ಪಶುವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ DBT ಪರಿಹಾರ ಪಡೆಯಿರಿ.',
      ],
    },
    applyUrl: 'https://ahvs.kar.nic.in',
    sourceUrl: 'https://ahvs.kar.nic.in',
    sourceLabel: 'ahvs.kar.nic.in (AHVS Karnataka)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['anugraha', 'cattle death', 'sheep death', 'compensation', '15000', '7500', 'ಅನುಗ್ರಹ', 'ಜಾನುವಾರು ಮರಣ', 'ಪರಿಹಾರ'],
  },
  {
    id: 'cattle-shed-mgnrega',
    featured: false,
    level: 'joint',
    categoryId: 'animal-husbandry',
    beneficiaries: ['livestock-owners', 'dairy-farmers', 'small-marginal', 'sc-st'],
    name: {
      en: 'Cattle Shed Subsidy (Hasu Kottige) — MGNREGA Karnataka',
      kn: 'ಹಸು ಕೊಟ್ಟಿಗೆ ನಿರ್ಮಾಣ ಸಹಾಯಧನ (ನರೇಗಾ / MGNREGA)',
    },
    shortTitle: {
      en: 'Cattle Shed Subsidy (~₹57,000)',
      kn: 'ಹಸು ಕೊಟ್ಟಿಗೆ ಸಹಾಯಧನ (~₹57,000)',
    },
    department: {
      en: 'Rural Development & Panchayat Raj (RDPR), Karnataka (via Gram Panchayat)',
      kn: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಮತ್ತು ಪಂಚಾಯತ್ ರಾಜ್ ಇಲಾಖೆ (RDPR), ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    },
    benefitHighlight: {
      en: 'Up to ~₹57,000 shed assistance*',
      kn: 'ಕೊಟ್ಟಿಗೆ ನಿರ್ಮಾಣಕ್ಕೆ ₹57,000 ವರೆಗೆ ನೆರವು*',
    },
    overview: {
      en: 'Helps rural Karnataka households build durable, hygienic cattle sheds (Hasu Kottige) or livestock shelters under MGNREGA rural asset convergence.',
      kn: 'ಗ್ರಾಮೀಣ ರೈತ ಕುಟುಂಬಗಳು ಜಾನುವಾರುಗಳ ರಕ್ಷಣೆಗಾಗಿ ಸ್ವಚ್ಛ ಮತ್ತು ಶಾಶ್ವತ ಹಸು ಕೊಟ್ಟಿಗೆ ನಿರ್ಮಿಸಲು ನರೇಗಾ (MGNREGA) ಅಡಿ ನೀಡುವ ಆರ್ಥಿಕ ನೆರವು.',
    },
    benefits: {
      en: [
        'Financial assistance typically around ₹57,000 for eligible individual cattle sheds (exact wage + material split follows current MGNREGA norms at your Gram Panchayat).',
      ],
      kn: [
        'ಅರ್ಹ ವೈಯಕ್ತಿಕ ಹಸು ಕೊಟ್ಟಿಗೆ ನಿರ್ಮಾಣಕ್ಕೆ ಸಾಮಾನ್ಯವಾಗಿ ಸುಮಾರು ₹57,000 ನೆರವು (ಕೂಲಿ ಮತ್ತು ಸಾಮಗ್ರಿ ಮೊತ್ತ ಪ್ರಸಕ್ತ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ).',
      ],
    },
    eligibility: {
      en: [
        'Rural household in Karnataka holding an active MGNREGA Job Card.',
        'Must own livestock and suitable space for shed construction.',
      ],
      kn: [
        'ಸಕ್ರಿಯ MGNREGA ಜಾಬ್ ಕಾರ್ಡ್ ಹೊಂದಿರುವ ಕರ್ನಾಟಕದ ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳು.',
        'ಜಾನುವಾರು ಮತ್ತು ಕೊಟ್ಟಿಗೆ ನಿರ್ಮಾಣಕ್ಕೆ ಸೂಕ್ತ ಜಾಗ ಹೊಂದಿರಬೇಕು.',
      ],
    },
    documents: {
      en: ['MGNREGA Job Card', 'Aadhaar Card', 'Ration Card', 'Bank Passbook', 'Land / Space Proof', 'Livestock Photo'],
      kn: ['MGNREGA ಜಾಬ್ ಕಾರ್ಡ್', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'ಪಡಿತರ ಚೀಟಿ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಜಾಗದ ದಾಖಲೆ', 'ಜಾನುವಾರು ಫೋಟೋ'],
    },
    steps: {
      en: [
        'Visit your Gram Panchayat office and submit a cattle shed request to the Panchayat Development Officer (PDO).',
        'Get site inspection and work order approval before starting construction.',
        'Payments are released in stages via DBT after geo-tagged verification.',
      ],
      kn: [
        'ನಿಮ್ಮ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ PDO ಅವರಿಗೆ ಹಸು ಕೊಟ್ಟಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        'ನಿರ್ಮಾಣ ಆರಂಭಿಸುವ ಮೊದಲು ಸ್ಥಳ ಪರಿಶೀಲನೆ ಮತ್ತು ಕಾರ್ಯಾದೇಶ ಪಡೆಯಿರಿ.',
        'ಜಿಯೋ-ಟ್ಯಾಗ್ ಪರಿಶೀಲನೆಯ ನಂತರ DBT ಮೂಲಕ ಹಂತ-ಹಂತವಾಗಿ ಹಣ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://rdpr.karnataka.gov.in',
    sourceUrl: 'https://rdpr.karnataka.gov.in',
    sourceLabel: 'rdpr.karnataka.gov.in (RDPR Karnataka)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['cattle shed', 'hasu kottige', 'mgnrega', 'nrega', '57000', 'shed subsidy', 'ಹಸು ಕೊಟ್ಟಿಗೆ', 'ನರೇಗಾ'],
  },
  {
    id: 'pashu-sanjeevini-1962',
    featured: false,
    level: 'joint',
    categoryId: 'animal-husbandry',
    beneficiaries: ['livestock-owners', 'dairy-farmers', 'poultry-farmers', 'farmers'],
    name: {
      en: 'Pashu Sanjeevini — 1962 Mobile Veterinary Clinic',
      kn: 'ಪಶು ಸಂಜೀವಿನಿ — 1962 ಸಂಚಾರಿ ಪಶುವೈದ್ಯಕೀಯ ಚಿಕಿತ್ಸಾಲಯ',
    },
    shortTitle: {
      en: '1962 Animal Ambulance (Free)',
      kn: '1962 ಉಚಿತ ಪಶು ಆಂಬುಲೆನ್ಸ್',
    },
    department: {
      en: 'AHVS Karnataka & DAHD India (LH&DCP)',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಮತ್ತು DAHD, ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Free doorstep vet care (Call 1962)',
      kn: 'ಮನೆಬಾಗಿಲಿಗೆ ಉಚಿತ ಪಶು ಚಿಕಿತ್ಸೆ (ಕರೆ: 1962)',
    },
    overview: {
      en: 'Doorstep emergency veterinary ambulance service dispatching a equipped Mobile Veterinary Unit (veterinarian + para-vet + medicines) when farmers call toll-free 1962.',
      kn: 'ರೈತರು ಉಚಿತ ಸಹಾಯವಾಣಿ 1962 ಗೆ ಕರೆ ಮಾಡಿದಾಗ ಪಶುವೈದ್ಯರು ಮತ್ತು ಔಷಧಿಗಳೊಂದಿಗೆ ಸಂಚಾರಿ ಪಶು ಆಂಬುಲೆನ್ಸ್ ಮನೆಬಾಗಿಲಿಗೆ ಬಂದು ಚಿಕಿತ್ಸೆ ನೀಡುವ ಸೇವೆ.',
    },
    benefits: {
      en: [
        'Free on-site emergency treatment, diagnosis, minor surgery, and medicines at the farm or shed.',
        'Operated via the toll-free 1962 call centre across Karnataka districts.',
      ],
      kn: [
        'ಫಾರಂ ಅಥವಾ ಕೊಟ್ಟಿಗೆಯಲ್ಲೇ ಉಚಿತ ತುರ್ತು ಚಿಕಿತ್ಸೆ, ತಪಾಸಣೆ, ಸಣ್ಣ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಔಷಧಿ.',
        'ಕರ್ನಾಟಕದ ಜಿಲ್ಲೆಗಳಾದ್ಯಂತ ಉಚಿತ 1962 ಕರೆ ಕೇಂದ್ರದ ಮೂಲಕ ಸೇವೆ ಲಭ್ಯ.',
      ],
    },
    eligibility: {
      en: [
        'All farmers and livestock owners in Karnataka experiencing sick or injured animals.',
      ],
      kn: [
        'ಅನಾರೋಗ್ಯ ಅಥವಾ ಗಾಯಗೊಂಡ ಜಾನುವಾರು ಹೊಂದಿರುವ ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ರೈತರು ಮತ್ತು ಪಶುಪಾಲಕರು.',
      ],
    },
    documents: {
      en: ['No prior documents required for emergency calls — keep village location & owner phone handy'],
      kn: ['ತುರ್ತು ಕರೆಗೆ ಯಾವುದೇ ಮುಂಚಿತ ದಾಖಲೆ ಅಗತ್ಯವಿಲ್ಲ — ಗ್ರಾಮದ ವಿಳಾಸ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ತಿಳಿಸಿ'],
    },
    steps: {
      en: [
        'Dial toll-free 1962 from any mobile or landline phone in Karnataka.',
        'Share your village location, taluk, and animal symptoms with the veterinary call centre.',
        'The nearest Mobile Veterinary Unit (MVU) will be dispatched to your farm.',
      ],
      kn: [
        'ಕರ್ನಾಟಕದ ಯಾವುದೇ ಫೋನ್‌ನಿಂದ ಉಚಿತ ಸಂಖ್ಯೆ 1962 ಗೆ ಕರೆ ಮಾಡಿ.',
        'ನಿಮ್ಮ ಗ್ರಾಮ, ತಾಲ್ಲೂಕು ಮತ್ತು ಜಾನುವಾರಿನ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸಿ.',
        'ಸಮೀಪದ ಸಂಚಾರಿ ಪಶುವೈದ್ಯಕೀಯ ಘಟಕ (MVU) ನಿಮ್ಮ ಮನೆಗೆ ಬಂದು ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://ahvs.kar.nic.in',
    sourceUrl: 'https://ahvs.kar.nic.in',
    sourceLabel: 'ahvs.kar.nic.in (Toll-Free Helpline: 1962)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['1962', 'pashu sanjeevini', 'ambulance', 'veterinary', 'free treatment', 'ಪಶು ಸಂಜೀವಿನಿ', 'ಆಂಬುಲೆನ್ಸ್'],
  },
  {
    id: 'ka-fodder-minikit',
    featured: false,
    level: 'state',
    categoryId: 'animal-husbandry',
    beneficiaries: ['livestock-owners', 'dairy-farmers', 'small-marginal', 'sc-st'],
    name: {
      en: 'Karnataka Fodder Seed Minikit & Green Fodder Support',
      kn: 'ಕರ್ನಾಟಕ ಮೇವು ಬೀಜ ಮಿನಿಕಿಟ್ ಮತ್ತು ಹಸಿರು ಮೇವು ನೆರವು',
    },
    shortTitle: {
      en: 'Free / Subsidized Fodder Seeds',
      kn: 'ಮೇವು ಬೀಜ ಮಿನಿಕಿಟ್ ಸಹಾಯಧನ',
    },
    department: {
      en: 'Department of Animal Husbandry & Veterinary Services (AHVS) & KMF',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಇಲಾಖೆ (AHVS) ಮತ್ತು ಕರ್ನಾಟಕ ಹಾಲು ಮಹಾಮಂಡಳ (KMF)',
    },
    benefitHighlight: {
      en: 'Subsidized fodder seed minikits & slips',
      kn: 'ಸಹಾಯಧನದ ಮೇವು ಬೀಜ ಮಿನಿಕಿಟ್ ಮತ್ತು ಕಡ್ಡಿಗಳು',
    },
    overview: {
      en: 'Distributes high-yielding fodder seed minikits (fodder maize, sorghum, multi-cut varieties) and planting slips (such as Super Napier through KMF unions) to cut livestock feed costs and boost milk yields.',
      kn: 'ಹಸುಗಳಿಗೆ ಪೌಷ್ಟಿಕ ಹಸಿರು ಮೇವು ಬೆಳೆದು ಆಹಾರ ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಲು ಮತ್ತು ಹಾಲು ಇಳುವರಿ ಹೆಚ್ಚಿಸಲು ಮೇವು ಬೀಜ ಮಿನಿಕಿಟ್ ಮತ್ತು ಸೂಪರ್ ನೇಪಿಯರ್ ಕಡ್ಡಿಗಳನ್ನು ವಿತರಿಸುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Subsidized or free seasonal fodder seed minikits via AHVS veterinary hospitals and district quotas.',
        'High-yielding grass planting material supplied through KMF district milk unions.',
      ],
      kn: [
        'AHVS ಪಶುವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆಗಳ ಮೂಲಕ ಸಹಾಯಧನದ ಅಥವಾ ಉಚಿತ ಮೇವು ಬೀಜ ಮಿನಿಕಿಟ್ ವಿತರಣೆ.',
        'KMF ಜಿಲ್ಲಾ ಹಾಲು ಒಕ್ಕೂಟಗಳ ಮೂಲಕ ಅಧಿಕ ಇಳುವರಿ ಮೇವು ಕಡ್ಡಿಗಳ ಪೂರೈಕೆ.',
      ],
    },
    eligibility: {
      en: [
        'Farmers in Karnataka owning agricultural land and livestock; priority for small/marginal, women, and SC/ST farmers.',
      ],
      kn: [
        'ಕೃಷಿ ಭೂಮಿ ಮತ್ತು ಜಾನುವಾರು ಹೊಂದಿರುವ ಕರ್ನಾಟಕದ ರೈತರು (ಸಣ್ಣ/ಅತಿ ಸಣ್ಣ, ಮಹಿಳಾ ಮತ್ತು SC/ST ರೈತರಿಗೆ ಆದ್ಯತೆ).',
      ],
    },
    documents: {
      en: ['FRUITS ID (FID)', 'Aadhaar Card', 'RTC / Land Proof', 'MPCS / Milk Union ID (for KMF supply)'],
      kn: ['FRUITS ID (FID)', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'RTC ಭೂ ದಾಖಲೆ', 'ಹಾಲು ಉತ್ಪಾದಕರ ಸಂಘದ ಸದಸ್ಯತ್ವ (KMF ಗಾಗಿ)'],
    },
    steps: {
      en: [
        'Contact your local Veterinary Hospital, RSK, or village Milk Producers Cooperative Society before sowing season.',
        'Register using your FRUITS ID / Aadhaar when minikit stock arrives.',
      ],
      kn: [
        'ಬಿತ್ತನೆ ಸಮಯಕ್ಕೆ ಮುನ್ನ ಸಮೀಪದ ಪಶುವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆ, RSK ಅಥವಾ ಹಾಲು ಸಹಕಾರ ಸಂಘವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        'ಮಿನಿಕಿಟ್ ಲಭ್ಯವಿರುವಾಗ FRUITS ID / ಆಧಾರ್ ನೀಡಿ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಿ.',
      ],
    },
    applyUrl: 'https://ahvs.kar.nic.in',
    sourceUrl: 'https://www.kmfnandini.coop',
    sourceLabel: 'ahvs.kar.nic.in / kmfnandini.coop',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['fodder', 'minikit', 'napier', 'feed', 'green fodder', 'ಮೇವು ಬೀಜ', 'ಹಸಿರು ಮೇವು', 'ನೇಪಿಯರ್'],
  },
  {
    id: 'lhdc-free-vaccination',
    featured: false,
    level: 'central',
    categoryId: 'animal-husbandry',
    beneficiaries: ['livestock-owners', 'dairy-farmers', 'farmers'],
    name: {
      en: 'LH&DCP / NADCP Free Livestock Vaccination Programme',
      kn: 'ಉಚಿತ ಜಾನುವಾರು ಲಸಿಕಾ ಅಭಿಯಾನ (FMD / ಬ್ರುಸೆಲ್ಲೋಸಿಸ್)',
    },
    shortTitle: {
      en: 'Free FMD & Livestock Vaccination',
      kn: 'ಉಚಿತ ಕಾಲು-ಬಾಯಿ ರೋಗ ಲಸಿಕೆ',
    },
    department: {
      en: 'Department of Animal Husbandry & Dairying (DAHD), Government of India',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಮತ್ತು ಹೈನುಗಾರಿಕೆ ಇಲಾಖೆ (DAHD), ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: '100% free mass vaccination drives',
      kn: 'ಶೇ. 100% ಉಚಿತ ಸಾಮೂಹಿಕ ಲಸಿಕಾಕರಣ',
    },
    overview: {
      en: 'Provides 100% centrally funded free prophylactic vaccination campaigns against Foot and Mouth Disease (FMD), Brucellosis, PPR (sheep/goats), and Classical Swine Fever (CSF).',
      kn: 'ಹಸು, ಎಮ್ಮೆ, ಕುರಿ, ಮೇಕೆ ಮತ್ತು ಹಂದಿಗಳಿಗೆ ಕಾಲು-ಬಾಯಿ ರೋಗ (FMD), ಬ್ರುಸೆಲ್ಲೋಸಿಸ್, PPR ಮತ್ತು ಹಂದಿ ಜ್ವರದ ವಿರುದ್ಧ ಸಂಪೂರ್ಣ ಉಚಿತ ಲಸಿಕೆ ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Completely free biannual FMD vaccination and ear-tagging for cattle and buffaloes.',
        'Free targeted vaccination for Brucellosis, PPR (sheep/goats), and CSF.',
      ],
      kn: [
        'ಹಸು ಮತ್ತು ಎಮ್ಮೆಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ಎರಡು ಬಾರಿ ಸಂಪೂರ್ಣ ಉಚಿತ ಕಾಲು-ಬಾಯಿ ರೋಗ ಲಸಿಕೆ ಮತ್ತು ಕಿವಿ ಟ್ಯಾಗಿಂಗ್.',
        'ಬ್ರುಸೆಲ್ಲೋಸಿಸ್, PPR (ಕುರಿ/ಮೇಕೆ) ಮತ್ತು CSF ವಿರುದ್ಧ ಉಚಿತ ಲಸಿಕೆ.',
      ],
    },
    eligibility: {
      en: [
        'All livestock owners in Karnataka with eligible cattle, buffaloes, sheep, goats, or pigs.',
      ],
      kn: [
        'ಹಸು, ಎಮ್ಮೆ, ಕುರಿ, ಮೇಕೆ ಅಥವಾ ಹಂದಿಗಳನ್ನು ಸಾಕುವ ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಪಶುಪಾಲಕರು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card / Mobile Number (for ear-tag registration in Bharat Pashudhan)'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್ / ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (ಕಿವಿ ಟ್ಯಾಗ್ ನೋಂದಣಿಗೆ)'],
    },
    steps: {
      en: [
        'Check vaccination camp dates announced at your village Milk Society or Government Veterinary Hospital.',
        'Bring animals or request doorstep vaccination during the scheduled village drive.',
      ],
      kn: [
        'ನಿಮ್ಮ ಗ್ರಾಮದ ಹಾಲು ಸಹಕಾರ ಸಂಘ ಅಥವಾ ಸರ್ಕಾರಿ ಪಶುವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಲಸಿಕಾ ಶಿಬಿರದ ದಿನಾಂಕ ತಿಳಿಯಿರಿ.',
        'ನಿಗದಿತ ದಿನದಂದು ಜಾನುವಾರುಗಳಿಗೆ ಉಚಿತ ಲಸಿಕೆ ಮತ್ತು ಕಿವಿ ಟ್ಯಾಗ್ ಹಾಕಿಸಿಕೊಳ್ಳಿ.',
      ],
    },
    applyUrl: 'https://www.dahd.gov.in',
    sourceUrl: 'https://www.dahd.gov.in',
    sourceLabel: 'dahd.gov.in (DAHD India)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['vaccination', 'fmd', 'brucellosis', 'ppr', 'free vaccine', 'lhdc', 'nadcp', 'ಲಸಿಕೆ', 'ಕಾಲು ಬಾಯಿ ರೋಗ'],
  },
  {
    id: 'ahidf-fund',
    featured: false,
    level: 'central',
    categoryId: 'loans-finance',
    beneficiaries: ['livestock-owners', 'dairy-farmers', 'poultry-farmers'],
    name: {
      en: 'Animal Husbandry Infrastructure Development Fund (AHIDF)',
      kn: 'ಪಶುಸಂಗೋಪನಾ ಮೂಲಸೌಕರ್ಯ ಅಭಿವೃದ್ಧಿ ನಿಧಿ (AHIDF)',
    },
    shortTitle: {
      en: 'AHIDF 3% Interest Subvention',
      kn: 'AHIDF ಶೇ. 3% ಬಡ್ಡಿ ಸಹಾಯಧನ',
    },
    department: {
      en: 'Department of Animal Husbandry & Dairying (DAHD), Government of India',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಮತ್ತು ಹೈನುಗಾರಿಕೆ ಇಲಾಖೆ (DAHD), ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: '3% interest subvention (up to 90% loan)',
      kn: 'ಶೇ. 3% ಬಡ್ಡಿ ಸಹಾಯಧನ (ಶೇ. 90% ವರೆಗೆ ಸಾಲ)',
    },
    overview: {
      en: 'Central fund offering interest-subvented bank loans for setting up dairy processing, meat processing, animal feed plants, breed farms, veterinary vaccine units, and waste-to-wealth projects.',
      kn: 'ಹಾಲು ಸಂಸ್ಕರಣೆ, ಮಾಂಸ ಸಂಸ್ಕರಣೆ, ಪಶು ಆಹಾರ ಘಟಕಗಳು, ತಳಿ ಅಭಿವೃದ್ಧಿ ಕೇಂದ್ರಗಳು ಮತ್ತು ತ್ಯಾಜ್ಯದಿಂದ ಸಂಪತ್ತು ಯೋಜನೆಗಳಿಗೆ ಬಡ್ಡಿ ಸಹಾಯಧನದ ಸಾಲ ನೀಡುವ ನಿಧಿ.',
    },
    benefits: {
      en: [
        '3% per annum interest subvention on eligible scheduled bank loans.',
        'Loans can cover up to 90% of project cost with up to 8–10 years repayment including a 2-year principal moratorium.',
      ],
      kn: [
        'ಅರ್ಹ ಬ್ಯಾಂಕ್ ಸಾಲಗಳ ಮೇಲೆ ವಾರ್ಷಿಕ ಶೇ. 3% ಬಡ್ಡಿ ಸಹಾಯಧನ.',
        'ಯೋಜನಾ ವೆಚ್ಚದ ಶೇ. 90% ವರೆಗೆ ಸಾಲ ಮತ್ತು 2 ವರ್ಷಗಳ ಮರುಪಾವತಿ ವಿರಾಮದೊಂದಿಗೆ 8–10 ವರ್ಷಗಳ ಅವಧಿ.',
      ],
    },
    eligibility: {
      en: [
        'Individual entrepreneurs, FPOs, MSMEs, dairy cooperatives, private companies, and Section 8 companies.',
      ],
      kn: [
        'ವೈಯಕ್ತಿಕ ಉದ್ಯಮಿಗಳು, FPO, MSME, ಹಾಲು ಸಹಕಾರ ಸಂಘಗಳು ಮತ್ತು ಖಾಸಗಿ/ಸೆಕ್ಷನ್ 8 ಕಂಪನಿಗಳು.',
      ],
    },
    documents: {
      en: ['Detailed Project Report (DPR)', 'Entity/KYC Documents', 'Land Ownership/Lease Deed', 'Bank Statements & Quotations'],
      kn: ['ವಿವರವಾದ ಯೋಜನಾ ವರದಿ (DPR)', 'KYC / ಸಂಸ್ಥೆ ದಾಖಲೆಗಳು', 'ಭೂ ದಾಖಲೆ / ಲೀಸ್ ಕರಾರು', 'ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ ಮತ್ತು ಕೊಟೇಶನ್'],
    },
    steps: {
      en: [
        'Check guidelines and submit your DPR online via the official AHIDF portal linked on dahd.gov.in.',
        'Complete bank appraisal and sanction to activate the 3% interest subvention.',
      ],
      kn: [
        'dahd.gov.in ಮೂಲಕ ಅಧಿಕೃತ AHIDF ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ನೋಡಿ DPR ಸಲ್ಲಿಸಿ.',
        'ಬ್ಯಾಂಕ್ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಮಂಜೂರಾತಿ ಪೂರ್ಣಗೊಂಡ ನಂತರ ಶೇ. 3% ಬಡ್ಡಿ ಸಹಾಯಧನ ದೊರೆಯುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://www.dahd.gov.in',
    sourceUrl: 'https://www.dahd.gov.in',
    sourceLabel: 'dahd.gov.in (DAHD India)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['ahidf', 'feed plant', 'dairy processing', '3% interest', 'livestock loan', 'ಪಶು ಆಹಾರ ಘಟಕ', 'ಬಡ್ಡಿ ಸಹಾಯಧನ'],
  },
  {
    id: 'ksheera-sanjeevini',
    featured: false,
    level: 'state',
    categoryId: 'dairy-development',
    beneficiaries: ['dairy-farmers', 'women-farmers', 'small-marginal'],
    name: {
      en: 'Ksheera Sanjeevini (Women Dairy Livelihood Scheme)',
      kn: 'ಕ್ಷೀರ ಸಂಜೀವಿನಿ (ಮಹಿಳಾ ಹೈನುಗಾರಿಕೆ ಯೋಜನೆ)',
    },
    shortTitle: {
      en: 'Ksheera Sanjeevini (Women SHGs)',
      kn: 'ಕ್ಷೀರ ಸಂಜೀವಿನಿ (ಮಹಿಳಾ ಸಂಘ)',
    },
    department: {
      en: 'KSRLPS (RDPR) & Karnataka Milk Federation (KMF)',
      kn: 'KSRLPS (RDPR) ಮತ್ತು ಕರ್ನಾಟಕ ಹಾಲು ಮಹಾಮಂಡಳ (KMF)',
    },
    benefitHighlight: {
      en: 'Credit-linked dairy support for women SHGs',
      kn: 'ಮಹಿಳಾ ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳಿಗೆ ಹೈನುಗಾರಿಕೆ ಸಾಲ-ನೆರವು',
    },
    overview: {
      en: 'Empowers rural women in Karnataka Self-Help Groups (Sanjeevini SHGs) to purchase milch animals with institutional credit linkage and assured milk procurement via KMF/Nandini societies.',
      kn: 'ಸಂಜೀವಿನಿ ಮಹಿಳಾ ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳ ಸದಸ್ಯರಿಗೆ ಬ್ಯಾಂಕ್ ಸಾಲ-ಸಂಪರ್ಕದೊಂದಿಗೆ ಹಾಲು ನೀಡುವ ಹಸು/ಎಮ್ಮೆ ಖರೀದಿ ಮತ್ತು KMF ಮೂಲಕ ಖಚಿತ ಮಾರುಕಟ್ಟೆ ಒದಗಿಸುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Facilitated bank credit linkage (with applicable interest subvention/support per active KSRLPS norms) to buy milch cattle.',
        'Assured milk market linkage through local KMF District Milk Unions and DBT payments.',
      ],
      kn: [
        'ಹಾಲು ನೀಡುವ ಜಾನುವಾರು ಖರೀದಿಗೆ ಬ್ಯಾಂಕ್ ಸಾಲ ಸಂಪರ್ಕ ಮತ್ತು ಅನ್ವಯಿಸುವ KSRLPS ಬೆಂಬಲ.',
        'ಸ್ಥಳೀಯ KMF ಹಾಲು ಒಕ್ಕೂಟದ ಮೂಲಕ ಖಚಿತ ಹಾಲು ಖರೀದಿ ಮತ್ತು DBT ಪಾವತಿ.',
      ],
    },
    eligibility: {
      en: [
        'Rural women who are active members of KSRLPS / Sanjeevini Self-Help Groups in Karnataka.',
      ],
      kn: [
        'ಕರ್ನಾಟಕದ KSRLPS / ಸಂಜೀವಿನಿ ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳ ಸಕ್ರಿಯ ಗ್ರಾಮೀಣ ಮಹಿಳಾ ಸದಸ್ಯರು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'SHG Membership Proof', 'Ration Card', 'Bank Passbook'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'SHG ಸದಸ್ಯತ್ವ ದಾಖಲೆ', 'ಪಡಿತರ ಚೀಟಿ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    steps: {
      en: [
        'Contact your Gram Panchayat Sanjeevini / KSRLPS block coordinator or local KMF society.',
        'Submit your group resolution and member documents for bank credit linkage.',
      ],
      kn: [
        'ನಿಮ್ಮ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಸಂಜೀವಿನಿ / KSRLPS ಸಂಯೋಜಕರು ಅಥವಾ ಸ್ಥಳೀಯ KMF ಸಂಘವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        'ಬ್ಯಾಂಕ್ ಸಾಲ ಸಂಪರ್ಕಕ್ಕಾಗಿ ಸಂಘದ ಠರಾವು ಮತ್ತು ಸದಸ್ಯರ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://www.kmfnandini.coop',
    sourceUrl: 'https://www.kmfnandini.coop',
    sourceLabel: 'kmfnandini.coop / KSRLPS Karnataka',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['ksheera sanjeevini', 'women dairy', 'shg', 'cow loan', 'kmf', 'ಕ್ಷೀರ ಸಂಜೀವಿನಿ', 'ಮಹಿಳಾ ಹೈನುಗಾರಿಕೆ'],
  },
  {
    id: 'npdd-dairy',
    featured: false,
    level: 'central',
    categoryId: 'dairy-development',
    beneficiaries: ['dairy-farmers', 'farmers'],
    name: {
      en: 'National Programme for Dairy Development (NPDD)',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಹೈನುಗಾರಿಕೆ ಅಭಿವೃದ್ಧಿ ಕಾರ್ಯಕ್ರಮ (NPDD)',
    },
    shortTitle: {
      en: 'NPDD Cooperative Dairy Infra',
      kn: 'NPDD ಹಾಲು ಸಹಕಾರ ಮೂಲಸೌಕರ್ಯ',
    },
    department: {
      en: 'Department of Animal Husbandry & Dairying (DAHD), Government of India',
      kn: 'ಪಶುಸಂಗೋಪನೆ ಮತ್ತು ಹೈನುಗಾರಿಕೆ ಇಲಾಖೆ (DAHD), ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Milk cooling, testing & DCS infra support',
      kn: 'ಹಾಲು ಶೀತಲೀಕರಣ, ಪರೀಕ್ಷೆ ಮತ್ತು ಸಂಘಗಳ ನೆರವು',
    },
    overview: {
      en: 'Strengthens village-level dairy cooperatives with milk testing equipment, bulk milk coolers, chilling plants, and clean milk procurement infrastructure.',
      kn: 'ಗ್ರಾಮ ಮಟ್ಟದ ಹಾಲು ಸಹಕಾರ ಸಂಘಗಳಲ್ಲಿ ಹಾಲು ಪರೀಕ್ಷಾ ಯಂತ್ರಗಳು, ಬಲ್ಕ್ ಮಿಲ್ಕ್ ಕೂಲರ್ ಮತ್ತು ಶೀತಲೀಕರಣ ಘಟಕಗಳನ್ನು ಬಲಪಡಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Financial assistance to Dairy Cooperative Societies and Milk Unions for quality testing labs, chilling units, and processing expansion (check current component norms at dahd.gov.in).',
      ],
      kn: [
        'ಹಾಲು ಸಹಕಾರ ಸಂಘಗಳು ಮತ್ತು ಒಕ್ಕೂಟಗಳಿಗೆ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯ ಮತ್ತು ಶೀತಲೀಕರಣ ಘಟಕಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು (dahd.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).',
      ],
    },
    eligibility: {
      en: [
        'Dairy Cooperative Societies (DCS), District Milk Unions, and State Dairy Federations (such as KMF).',
      ],
      kn: [
        'ಹಾಲು ಉತ್ಪಾದಕರ ಸಹಕಾರ ಸಂಘಗಳು, ಜಿಲ್ಲಾ ಹಾಲು ಒಕ್ಕೂಟಗಳು ಮತ್ತು ರಾಜ್ಯ ಹಾಲು ಮಹಾಮಂಡಳ (KMF).',
      ],
    },
    documents: {
      en: ['Cooperative Registration', 'Proposal through District Milk Union / KMF'],
      kn: ['ಸಹಕಾರ ಸಂಘದ ನೋಂದಣಿ', 'ಜಿಲ್ಲಾ ಹಾಲು ಒಕ್ಕೂಟ / KMF ಮೂಲಕ ಪ್ರಸ್ತಾವನೆ'],
    },
    steps: {
      en: [
        'Dairy farmers benefit through their village Milk Producers Cooperative Society (MPCS) affiliated with KMF.',
        'Cooperative management submits infrastructure proposals via the State Dairy Federation and dahd.gov.in.',
      ],
      kn: [
        'ಹೈನುಗಾರರು KMF ಅಂಗಸಂಸ್ಥೆಯ ಗ್ರಾಮ ಹಾಲು ಸಹಕಾರ ಸಂಘದ ಮೂಲಕ ಪ್ರಯೋಜನ ಪಡೆಯುತ್ತಾರೆ.',
        'ಸಹಕಾರ ಸಂಘದ ಆಡಳಿತ ಮಂಡಳಿ KMF ಮತ್ತು dahd.gov.in ಮೂಲಕ ಪ್ರಸ್ತಾವನೆ ಸಲ್ಲಿಸುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://www.dahd.gov.in',
    sourceUrl: 'https://www.dahd.gov.in',
    sourceLabel: 'dahd.gov.in (DAHD India)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['npdd', 'dairy cooperative', 'milk cooler', 'chilling', 'ಹಾಲು ಶೀತಲೀಕರಣ', 'ಸಹಕಾರ ಸಂಘ'],
  },
  {
    id: 'yeshasvini-health',
    featured: true,
    level: 'state',
    categoryId: 'farmer-welfare-pensions',
    beneficiaries: ['farmers', 'dairy-farmers', 'fish-farmers', 'livestock-owners', 'women-farmers', 'sc-st'],
    name: {
      en: 'Yeshasvini Co-operative Farmers Health Care Scheme',
      kn: 'ಯಶಸ್ವಿನಿ ಸಹಕಾರಿ ರೈತರ ಆರೋಗ್ಯ ರಕ್ಷಣಾ ಯೋಜನೆ',
    },
    shortTitle: {
      en: 'Yeshasvini Cashless Health Card',
      kn: 'ಯಶಸ್ವಿನಿ ಆರೋಗ್ಯ ವಿಮಾ ಕಾರ್ಡ್',
    },
    department: {
      en: 'Department of Co-operation & Yeshasvini Trust, Government of Karnataka',
      kn: 'ಸಹಕಾರ ಇಲಾಖೆ ಮತ್ತು ಯಶಸ್ವಿನಿ ಟ್ರಸ್ಟ್, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Cashless surgeries at network hospitals',
      kn: 'ನೆಟ್‌ವರ್ಕ್ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನಗದು ರಹಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ',
    },
    overview: {
      en: 'Karnataka’s flagship health protection scheme offering cashless surgical and specified medical care at accredited network hospitals for farmers, dairy, fishermen, and SHG cooperative members.',
      kn: 'ಸಹಕಾರ ಸಂಘಗಳ ಸದಸ್ಯ ರೈತರು, ಹೈನುಗಾರರು, ಮೀನುಗಾರರು ಮತ್ತು ಮಹಿಳಾ ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳ ಕುಟುಂಬಗಳಿಗೆ ನೆಟ್‌ವರ್ಕ್ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನಗದು ರಹಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಒದಗಿಸುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Covers hundreds of identified surgical procedures across major specialties at empanelled private and government hospitals.',
        'Low annual family contribution (nominal rural/urban subscription tiers with SC/ST fee subsidies—verify current year fee at yeshasvinitrust.in).',
      ],
      kn: [
        'ಅನುಮೋದಿತ ಖಾಸಗಿ ಮತ್ತು ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನೂರಾರು ಪ್ರಮುಖ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳಿಗೆ ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ.',
        'ಕಡಿಮೆ ವಾರ್ಷಿಕ ಸದಸ್ಯತ್ವ ಶುಲ್ಕ (SC/ST ಸದಸ್ಯರಿಗೆ ಶುಲ್ಕ ಸಹಾಯಧನ—ಪ್ರಸಕ್ತ ವರ್ಷದ ದರವನ್ನು yeshasvinitrust.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).',
      ],
    },
    eligibility: {
      en: [
        'Must be a member of any eligible rural/urban cooperative society (including PACS, MPCS/dairy, fishermen, weaver societies) or SHG/Stree Shakti group for the qualifying period (typically 3 months).',
      ],
      kn: [
        'ಅರ್ಹ ಸಹಕಾರ ಸಂಘ (PACS, ಹಾಲು ಸಹಕಾರ ಸಂಘ, ಮೀನುಗಾರರ ಸಂಘ ಇತ್ಯಾದಿ) ಅಥವಾ SHG/ಸ್ತ್ರೀ ಶಕ್ತಿ ಗುಂಪಿನಲ್ಲಿ ನಿಗದಿತ ಅವಧಿಗೆ (ಸಾಮಾನ್ಯವಾಗಿ 3 ತಿಂಗಳು) ಸದಸ್ಯರಾಗಿರಬೇಕು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'Cooperative Society / SHG Membership Proof', 'Ration Card', 'Passport Photo', 'Caste Certificate (if SC/ST)'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಸಹಕಾರ ಸಂಘ / SHG ಸದಸ್ಯತ್ವ ದಾಖಲೆ', 'ಪಡಿತರ ಚೀಟಿ', 'ಭಾವಚಿತ್ರ', 'ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ (SC/ST)'],
    },
    steps: {
      en: [
        'Enrol or renew your Yeshasvini card through your local cooperative society (PACS / Milk Society) during the open enrollment window.',
        'Check accredited network hospitals and surgical coverage at yeshasvinitrust.in.',
      ],
      kn: [
        'ನೋಂದಣಿ ಅವಧಿಯಲ್ಲಿ ನಿಮ್ಮ ಸ್ಥಳೀಯ ಸಹಕಾರ ಸಂಘ (PACS / ಹಾಲು ಸಂಘ) ಮೂಲಕ ಯಶಸ್ವಿನಿ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ ಅಥವಾ ನವೀಕರಿಸಿ.',
        'ನೆಟ್‌ವರ್ಕ್ ಆಸ್ಪತ್ರೆಗಳ ಪಟ್ಟಿಯನ್ನು yeshasvinitrust.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://yeshasvinitrust.in',
    sourceUrl: 'https://yeshasvinitrust.in',
    sourceLabel: 'yeshasvinitrust.in (Yeshasvini Trust, Karnataka)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['yeshasvini', 'health insurance', 'hospital', 'surgery', 'cooperative', 'ಯಶಸ್ವಿನಿ', 'ಆರೋಗ್ಯ ವಿಮೆ', 'ಆಸ್ಪತ್ರೆ'],
  },
  {
    id: 'midh-horticulture',
    featured: false,
    level: 'joint',
    categoryId: 'agriculture-crops',
    beneficiaries: ['farmers', 'small-marginal', 'women-farmers', 'sc-st'],
    name: {
      en: 'MIDH Horticulture Subsidy (Polyhouse, Shade-Net & Cold Storage)',
      kn: 'MIDH ತೋಟಗಾರಿಕೆ ಸಹಾಯಧನ (ಪಾಲಿಹೌಸ್, ಶೇಡ್-ನೆಟ್ ಮತ್ತು ಶೀತಲೀಕರಣ)',
    },
    shortTitle: {
      en: 'Polyhouse & Shade-Net (50%)*',
      kn: 'ಪಾಲಿಹೌಸ್ ಮತ್ತು ಶೇಡ್-ನೆಟ್ ಸಹಾಯಧನ',
    },
    department: {
      en: 'MIDH (India) & Department of Horticulture, Karnataka',
      kn: 'MIDH (ಭಾರತ) ಮತ್ತು ತೋಟಗಾರಿಕೆ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Up to 50% subsidy on protected cultivation*',
      kn: 'ಪಾಲಿಹೌಸ್/ಶೇಡ್-ನೆಟ್‌ಗೆ ಶೇ. 50% ವರೆಗೆ ಸಹಾಯಧನ*',
    },
    overview: {
      en: 'Promotes holistic horticulture growth with subsidies for polyhouses, shade-net houses, plastic mulching, fruit orchards, nurseries, pack houses, and cold storage units.',
      kn: 'ಪಾಲಿಹೌಸ್, ಶೇಡ್-ನೆಟ್, ಮಲ್ಚಿಂಗ್, ಹಣ್ಣಿನ ತೋಟ, ನರ್ಸರಿ, ಪ್ಯಾಕ್ ಹೌಸ್ ಮತ್ತು ಶೀತಲೀಕರಣ ಘಟಕಗಳಿಗೆ ಸಹಾಯಧನ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Baseline subsidy commonly up to 50% for eligible protected cultivation structures (polyhouse/shade-net) subject to area and unit cost norms.',
        'Verify current Karnataka unit cost ceilings at your District Horticulture Office or midh.gov.in.',
      ],
      kn: [
        'ಅರ್ಹ ಪಾಲಿಹೌಸ್/ಶೇಡ್-ನೆಟ್ ಘಟಕಗಳಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಶೇ. 50% ವರೆಗೆ ಮೂಲ ಸಹಾಯಧನ (ವಿಸ್ತೀರ್ಣ ಮತ್ತು ವೆಚ್ಚ ಮಿತಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ).',
        'ಕರ್ನಾಟಕದ ನಿಖರ ಘಟಕ ಮಿತಿಯನ್ನು ಜಿಲ್ಲಾ ತೋಟಗಾರಿಕೆ ಕಚೇರಿ ಅಥವಾ midh.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    eligibility: {
      en: [
        'Farmers, FPOs, SHGs, and growers cultivating fruits, vegetables, flowers, spices, or plantation crops with valid FRUITS ID and RTC.',
      ],
      kn: [
        'ಮಾನ್ಯ FRUITS ID ಮತ್ತು RTC ಹೊಂದಿರುವ ಹಣ್ಣು, ತರಕಾರಿ, ಹೂವು, ಮಸಾಲೆ ಬೆಳೆಯುವ ರೈತರು, FPO ಮತ್ತು SHG.',
      ],
    },
    documents: {
      en: ['FRUITS Farmer ID (FID)', 'Aadhaar Card', 'RTC / Pahani', 'Water Source Proof', 'Bank Passbook', 'Project Proposal / Quotation'],
      kn: ['FRUITS ID', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'RTC / ಪಹಣಿ', 'ನೀರಿನ ಮೂಲ ದಾಖಲೆ', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಯೋಜನಾ ಪ್ರಸ್ತಾವನೆ / ಕೊಟೇಶನ್'],
    },
    steps: {
      en: [
        'Apply at your Taluk Horticulture Office (or Karnataka state portal when notified) and obtain pre-approval before construction.',
        'Verify norms and approved components on midh.gov.in.',
      ],
      kn: [
        'ನಿರ್ಮಾಣ ಆರಂಭಿಸುವ ಮೊದಲು ತಾಲ್ಲೂಕು ತೋಟಗಾರಿಕೆ ಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಪೂರ್ವಾನುಮತಿ ಪಡೆಯಿರಿ.',
        'midh.gov.in ನಲ್ಲಿ ಅನುಮೋದಿತ ಘಟಕಗಳ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://midh.gov.in',
    sourceUrl: 'https://midh.gov.in',
    sourceLabel: 'midh.gov.in (Ministry of Agriculture & Farmers Welfare)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['midh', 'horticulture', 'polyhouse', 'shade net', 'mulching', 'cold storage', 'ಪಾಲಿಹೌಸ್', 'ಶೇಡ್ ನೆಟ್', 'ತೋಟಗಾರಿಕೆ'],
  },
  {
    id: 'soil-health-card',
    featured: false,
    level: 'central',
    categoryId: 'agriculture-crops',
    beneficiaries: ['farmers', 'small-marginal'],
    name: {
      en: 'Soil Health Card (SHC) Scheme',
      kn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ (SHC) ಯೋಜನೆ',
    },
    shortTitle: {
      en: 'Soil Testing & Health Card',
      kn: 'ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಆರೋಗ್ಯ ಕಾರ್ಡ್',
    },
    department: {
      en: 'Ministry of Agriculture & Farmers Welfare, Government of India',
      kn: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Soil nutrient report & fertilizer advice',
      kn: 'ಮಣ್ಣಿನ ಪೋಷಕಾಂಶ ವರದಿ ಮತ್ತು ಗೊಬ್ಬರ ಶಿಫಾರಸು',
    },
    overview: {
      en: 'Analyses soil nutrient status (12 parameters including N, P, K, pH, micronutrients) and gives crop-wise fertilizer dosage advice to save fertilizer costs and protect soil health.',
      kn: 'ಮಣ್ಣಿನಲ್ಲಿರುವ 12 ಪೋಷಕಾಂಶಗಳ (N, P, K, pH ಇತ್ಯಾದಿ) ಪರೀಕ್ಷೆ ನಡೆಸಿ, ಬೆಳೆವಾರು ಸರಿಯಾದ ರಸಗೊಬ್ಬರ ಬಳಕೆಯ ಸಲಹೆ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Crop-specific nutrient status report and balanced fertilizer recommendation.',
        'Available via local Raitha Samparka Kendras (RSK) / mobile soil testing labs and online portal.',
      ],
      kn: [
        'ಬೆಳೆವಾರು ಪೋಷಕಾಂಶ ವರದಿ ಮತ್ತು ಸಮತೋಲಿತ ಗೊಬ್ಬರ ಬಳಕೆ ಸಲಹೆ.',
        'ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK) / ಮಣ್ಣು ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯಗಳು ಮತ್ತು ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಲಭ್ಯ.',
      ],
    },
    eligibility: {
      en: [
        'All farmers in Karnataka seeking scientific soil testing for their farmland.',
      ],
      kn: [
        'ತಮ್ಮ ಜಮೀನಿನ ವೈಜ್ಞಾನಿಕ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಬಯಸುವ ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ರೈತರು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card / FRUITS ID', 'Survey Number (RTC)', 'Mobile Number'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್ / FRUITS ID', 'ಸರ್ವೆ ಸಂಖ್ಯೆ (RTC)', 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ'],
    },
    steps: {
      en: [
        'Collect a soil sample from your field and submit it at your nearest Raitha Samparka Kendra (RSK) or soil testing lab.',
        'View or download your card on soilhealth.dac.gov.in.',
      ],
      kn: [
        'ನಿಮ್ಮ ಜಮೀನಿನ ಮಣ್ಣಿನ ಮಾದರಿಯನ್ನು ಸಮೀಪದ RSK ಅಥವಾ ಮಣ್ಣು ಪರೀಕ್ಷಾ ಕೇಂದ್ರಕ್ಕೆ ನೀಡಿ.',
        'soilhealth.dac.gov.in ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ನೋಡಿ ಅಥವಾ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.',
      ],
    },
    applyUrl: 'https://soilhealth.dac.gov.in',
    sourceUrl: 'https://soilhealth.dac.gov.in',
    sourceLabel: 'soilhealth.dac.gov.in (Official SHC Portal)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['soil health card', 'soil test', 'fertilizer', 'shc', 'ಮಣ್ಣು ಪರೀಕ್ಷೆ', 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್'],
  },
  {
    id: 'pkvy-organic-farming',
    featured: false,
    level: 'central',
    categoryId: 'agriculture-crops',
    beneficiaries: ['farmers', 'small-marginal', 'women-farmers'],
    name: {
      en: 'PKVY (Paramparagat Krishi Vikas Yojana — Organic Farming)',
      kn: 'ಪರಂಪರಾಗತ ಕೃಷಿ ವಿಕಾಸ ಯೋಜನೆ (ಸಾವಯವ ಕೃಷಿ)',
    },
    shortTitle: {
      en: 'PKVY Organic Farming Support',
      kn: 'PKVY ಸಾವಯವ ಕೃಷಿ ಬೆಂಬಲ',
    },
    department: {
      en: 'Ministry of Agriculture & Farmers Welfare (NCOF), India',
      kn: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    },
    benefitHighlight: {
      en: 'Cluster organic support & PGS certification',
      kn: 'ಸಾವಯವ ಕ್ಲಸ್ಟರ್ ನೆರವು ಮತ್ತು PGS ಪ್ರಮಾಣೀಕರಣ',
    },
    overview: {
      en: 'Supports farmer clusters adopting chemical-free organic farming with input assistance, training, and PGS-India organic certification.',
      kn: 'ರಾಸಾಯನಿಕ ಮುಕ್ತ ಸಾವಯವ ಕೃಷಿಯನ್ನು ಅಳವಡಿಸಿಕೊಳ್ಳುವ ರೈತರ ಗುಂಪುಗಳಿಗೆ ತರಬೇತಿ, ಸಾವಯವ ಪರಿಕರಗಳ ನೆರವು ಮತ್ತು PGS-India ಪ್ರಮಾಣೀಕರಣ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        'Financial assistance via DBT for organic inputs, cluster mobilization, training, and PGS-India certification (verify current per-hectare allocation at pgsindia-ncof.gov.in).',
      ],
      kn: [
        'ಸಾವಯವ ಪರಿಕರಗಳು, ತರಬೇತಿ ಮತ್ತು PGS-India ಪ್ರಮಾಣೀಕರಣಕ್ಕಾಗಿ DBT ಮೂಲಕ ಆರ್ಥಿಕ ನೆರವು (ಪ್ರಸಕ್ತ ಹಂಚಿಕೆಯನ್ನು pgsindia-ncof.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).',
      ],
    },
    eligibility: {
      en: [
        'Farmers participating in notified organic farming clusters formed through state agriculture agencies / regional councils.',
      ],
      kn: [
        'ರಾಜ್ಯ ಕೃಷಿ ಇಲಾಖೆ / ಪ್ರಾದೇಶಿಕ ಮಂಡಳಿಗಳ ಮೂಲಕ ರಚಿಸಲಾದ ಸಾವಯವ ಕೃಷಿ ಗುಂಪುಗಳಲ್ಲಿ (ಕ್ಲಸ್ಟರ್) ಸೇರುವ ರೈತರು.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', 'RTC / Land Record', 'FRUITS ID', 'Bank Passbook', 'Cluster Registration Details'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'RTC / ಪಹಣಿ', 'FRUITS ID', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಕ್ಲಸ್ಟರ್ ನೋಂದಣಿ ವಿವರ'],
    },
    steps: {
      en: [
        'Contact your District Agriculture Office / RSK to join an active organic cluster.',
        'Check PGS-India organic certification details on pgsindia-ncof.gov.in.',
      ],
      kn: [
        'ಸಕ್ರಿಯ ಸಾವಯವ ಕ್ಲಸ್ಟರ್ ಸೇರಲು ನಿಮ್ಮ ಜಿಲ್ಲಾ ಕೃಷಿ ಕಚೇರಿ / RSK ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        'pgsindia-ncof.gov.in ನಲ್ಲಿ PGS-India ಪ್ರಮಾಣೀಕರಣ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    applyUrl: 'https://pgsindia-ncof.gov.in',
    sourceUrl: 'https://pgsindia-ncof.gov.in',
    sourceLabel: 'pgsindia-ncof.gov.in (Official PGS-India Portal)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['pkvy', 'organic farming', 'pgs', 'natural farming', 'ಸಾವಯವ ಕೃಷಿ', 'ನೈಸರ್ಗಿಕ ಕೃಷಿ'],
  },
  {
    id: 'pmfme-food-processing',
    featured: false,
    level: 'joint',
    categoryId: 'loans-finance',
    beneficiaries: ['farmers', 'women-farmers', 'dairy-farmers', 'fish-farmers'],
    name: {
      en: 'PMFME (Micro Food Processing Enterprises Subsidy)',
      kn: 'ಪಿಎಂಎಫ್‌ಎಂಇ (ಸಣ್ಣ ಆಹಾರ ಸಂಸ್ಕರಣಾ ಘಟಕ ಸಹಾಯಧನ)',
    },
    shortTitle: {
      en: 'PMFME 35% Processing Subsidy',
      kn: 'PMFME ಶೇ. 35% ಸಂಸ್ಕರಣಾ ಸಹಾಯಧನ',
    },
    department: {
      en: 'Ministry of Food Processing Industries (MoFPI) & KAPPEC, Karnataka',
      kn: 'ಆಹಾರ ಸಂಸ್ಕರಣಾ ಕೈಗಾರಿಕೆಗಳ ಸಚಿವಾಲಯ (MoFPI) ಮತ್ತು KAPPEC, ಕರ್ನಾಟಕ',
    },
    benefitHighlight: {
      en: '35% credit-linked capital subsidy*',
      kn: 'ಶೇ. 35% ಸಾಲ-ಸಂಪರ್ಕಿತ ಬಂಡವಾಳ ಸಹಾಯಧನ*',
    },
    overview: {
      en: 'Helps farmers, SHGs, FPOs, and rural entrepreneurs establish or upgrade value-added food processing units (millet flour, dairy products, spices, pickles, oil mills, fish drying/processing).',
      kn: 'ರೈತರು, SHG, FPO ಮತ್ತು ಗ್ರಾಮೀಣ ಉದ್ಯಮಿಗಳು ಸಿರಿಧಾನ್ಯ, ಹಾಲು ಉತ್ಪನ್ನ, ಮಸಾಲೆ, ಎಣ್ಣೆ ಮಿಲ್, ಮೀನು ಸಂಸ್ಕರಣೆ ಮುಂತಾದ ಘಟಕಗಳನ್ನು ಸ್ಥಾಪಿಸಲು ಶೇ. 35% ಸಹಾಯಧನ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: {
      en: [
        '35% credit-linked capital subsidy on eligible project cost (verify current upper cap, such as ₹10 lakh for individual micro units, on pmfme.mofpi.gov.in).',
      ],
      kn: [
        'ಅರ್ಹ ಯೋಜನಾ ವೆಚ್ಚದ ಶೇ. 35% ಸಾಲ-ಸಂಪರ್ಕಿತ ಬಂಡವಾಳ ಸಹಾಯಧನ (ಗರಿಷ್ಠ ಮಿತಿಯನ್ನು pmfme.mofpi.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).',
      ],
    },
    eligibility: {
      en: [
        'Individual micro-entrepreneurs, farmer producers, FPOs, SHGs, and cooperatives aged 18+ meeting PMFME norms.',
      ],
      kn: [
        '18 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ವೈಯಕ್ತಿಕ ಉದ್ಯಮಿಗಳು, ರೈತರು, FPO, SHG ಮತ್ತು ಸಹಕಾರ ಸಂಸ್ಥೆಗಳು.',
      ],
    },
    documents: {
      en: ['Aadhaar & PAN', 'Project Proposal / DPR', 'Premises / Land Proof', 'Machinery Quotation', 'Bank Account Details'],
      kn: ['ಆಧಾರ್ ಮತ್ತು PAN', 'ಯೋಜನಾ ವರದಿ (DPR)', 'ಸ್ಥಳ/ಭೂ ದಾಖಲೆ', 'ಯಂತ್ರೋಪಕರಣ ಕೊಟೇಶನ್', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ'],
    },
    steps: {
      en: [
        'Register and apply online at pmfme.mofpi.gov.in (District Resource Persons in Karnataka can help prepare DPR).',
        'Complete bank loan sanction to avail the eligible 35% subsidy.',
      ],
      kn: [
        'pmfme.mofpi.gov.in ನಲ್ಲಿ ಆನ್‌ಲೈನ್ ನೋಂದಾಯಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (ಜಿಲ್ಲಾ ಸಂಪನ್ಮೂಲ ವ್ಯಕ್ತಿಗಳು DPR ಗೆ ನೆರವಾಗುತ್ತಾರೆ).',
        'ಬ್ಯಾಂಕ್ ಸಾಲ ಮಂಜೂರಾದ ನಂತರ ಅರ್ಹ ಶೇ. 35% ಸಹಾಯಧನ ಲಭ್ಯವಾಗುತ್ತದೆ.',
      ],
    },
    applyUrl: 'https://pmfme.mofpi.gov.in',
    sourceUrl: 'https://pmfme.mofpi.gov.in',
    sourceLabel: 'pmfme.mofpi.gov.in (MoFPI India)',
    lastVerified: VERIFIED_LAST_DATE,
    keywords: ['pmfme', 'food processing', '35%', 'millet processing', 'dairy unit', 'ಆಹಾರ ಸಂಸ್ಕರಣೆ', 'ಎಣ್ಣೆ ಮಿಲ್'],
  },
];

export const API_PROVIDER_COMPARISON = [
  {
    name: 'data.gov.in (OGD Platform India)',
    selected: true,
    free: 'Yes (100% Free)',
    registration: 'Simple email/mobile signup',
    panGst: 'No PAN / GST required',
    apiKey: 'Instant self-service key in My Account',
    coverage: 'Central & Karnataka tabular datasets (statistical/beneficiary)',
    notes: 'Selected single API provider. Paired with verified official-portal catalog because OGD hosts tabular datasets rather than full scheme eligibility text.',
  },
  {
    name: 'myScheme (myscheme.gov.in)',
    selected: false,
    free: 'Partner-only',
    registration: 'No self-service developer signup',
    panGst: 'Official government/institutional approval required',
    apiKey: 'Issued only via support-myscheme@digitalindia.gov.in',
    coverage: 'Best scheme-detail coverage + Kannada',
    notes: 'Not selected because there is no legitimate self-service public API key signup for individual developers.',
  },
  {
    name: 'API Setu (apisetu.gov.in)',
    selected: false,
    free: 'Sandbox free',
    registration: 'Organization onboarding only',
    panGst: 'Requires Org PAN, GST, Incorporation Cert, Authority Letter',
    apiKey: 'Requires manual org approval',
    coverage: 'Primarily KYC/document verification APIs',
    notes: 'Not selected because mandatory PAN/GST/business verification violates selection priorities.',
  },
  {
    name: 'Karnataka Open Data Portal',
    selected: false,
    free: 'Yes',
    registration: 'Same OGD platform account',
    panGst: 'No PAN / GST required',
    apiKey: 'Same OGD API key',
    coverage: 'Karnataka-only sparse statistical datasets',
    notes: 'Not selected as primary because it lacks Central government scheme datasets.',
  },
];
