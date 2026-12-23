# Raita Mitra (ರೈತ ಮಿತ್ರ)

> **⚠️ Important Accuracy Disclaimer (Vibe-Coded Project):** This application was **vibe-coded with AI assistance**. Some scheme details, subsidy amounts, eligibility conditions, dates, or links may be inaccurate, incomplete, or outdated. **Always verify every detail against real official government portals (`.gov.in` / `.karnataka.gov.in`) or your local Raitha Samparka Kendra (RSK) / department office before relying on it.**

A bilingual (Kannada & English) web application helping farmers and allied-sector beneficiaries in Karnataka discover Central and Karnataka State Government schemes, check benefits and eligibility, prepare required documents, and follow official application links.

## Single API Provider Selection

After evaluating `myScheme`, `API Setu`, `Karnataka Open Data Portal`, `OpenCity`, and `data.gov.in`:

- **Selected single provider:** **Open Government Data (OGD) Platform India (`data.gov.in`)**
  - **Free API access:** Yes (100% free).
  - **Registration:** Simple email/mobile OTP signup.
  - **No PAN, GST, or business verification** required.
  - **Self-service API key:** Generated directly under *My Account → API Key*.
  - **Official government source:** NIC / MeitY (`https://api.data.gov.in/resource/{resource_id}`).
- **Why others were not selected:**
  - `myScheme` (`myscheme.gov.in`) offers the richest scheme catalog + Kannada text, **but has no self-service public API key signup** (restricted to institutional/government partners via `support-myscheme@digitalindia.gov.in`).
  - `API Setu` (`apisetu.gov.in`) requires **organization onboarding with Organization PAN, GST Certificate, Certificate of Incorporation, and Authority Letter**.
  - `Karnataka Open Data Portal` lacks Central Government scheme coverage.
- **Honest coverage limitation:** `data.gov.in` primarily publishes tabular statistical/beneficiary datasets rather than full legal eligibility text and step-by-step application procedures for every scheme. Therefore, Raita Mitra combines the live **server-side `data.gov.in` proxy** with a **verified official-source fallback catalog of 36 real Karnataka State & Central Government schemes** spanning all 10 required categories (zero fabricated benefit amounts or eligibility rules).

## Security Architecture (No Exposed API Keys)

- `DATA_GOV_API_KEY` is **never** prefixed with `VITE_` and **never** bundled into frontend JavaScript.
- Local development (`npm run dev`) routes `/api/ogd-status` and `/api/ogd-schemes` through the server middleware in `vite.config.js` using `server/ogdProxy.js`.
- Production on **Vercel** routes `/api/ogd-status` and `/api/ogd-schemes` through `api/ogd-status.js` and `api/ogd-schemes.js` (configured in `vercel.json`).
- Production on **Netlify** routes `/api/ogd-status` and `/api/ogd-schemes` through `netlify/functions/ogd-schemes.js` (configured in `netlify.toml`).
- `.env` is ignored in `.gitignore`.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure your free `data.gov.in` API key (optional for browsing the verified catalog, required for live `api.data.gov.in` records):
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add:
   ```env
   DATA_GOV_API_KEY=your_data_gov_in_api_key
   DATA_GOV_RESOURCE_ID=your_dataset_uuid
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Free Deployment

### Option 1: Vercel (Recommended — serverless API proxy pre-configured)
1. Import **`Rahul-Gowda-KL/raita-mitra`** at [vercel.com/new](https://vercel.com/new).
2. Build settings auto-load from `vercel.json` (`framework: vite`, `npm run build`, output `dist`, serverless functions in `api/`).
3. *(Optional for live `data.gov.in` records)* Add `DATA_GOV_API_KEY` and `DATA_GOV_RESOURCE_ID` under **Project Settings → Environment Variables**.
4. Deploy!

### Option 2: Netlify (Also pre-configured — secure serverless API proxy)
1. Push this repository to GitHub (confirm `.env` is NOT committed).
2. Import the repository on [Netlify](https://app.netlify.com).
3. Build settings are pre-configured in `netlify.toml` (`npm run build`, publish `dist`, functions `netlify/functions`).
4. Under **Site settings → Environment variables**, add `DATA_GOV_API_KEY` and `DATA_GOV_RESOURCE_ID`.
5. Deploy!

### Option 3: GitHub Pages (Static verified catalog only)
Hash-based routing (`#/schemes`, `#/scheme/<id>`) and `base: './'` are already enabled so the static build runs on GitHub Pages; however, GitHub Pages cannot execute serverless proxy functions, so live `data.gov.in` API calls require Netlify/another serverless host to keep your API key secret.

## Categories Covered (10)
1. Agriculture and Crop Cultivation
2. Animal Husbandry
3. Dairy Development
4. Poultry Farming
5. Fisheries and Aquaculture
6. Farm Equipment and Mechanisation
7. Irrigation and Water Management
8. Loans and Financial Assistance
9. Crop and Livestock Insurance
10. Farmer Welfare and Pensions

## Disclaimer
Raita Mitra is an informational guide. It has no login, user accounts, payments, or application forms. Always verify legal eligibility rules and apply only on official `.gov.in` / `.karnataka.gov.in` portals or at your local Raitha Samparka Kendra (RSK).
