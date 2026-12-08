export interface ToolFaqItem {
  q: string;
  a: string;
}

export interface ToolGuide {
  title?: string;
  title_km?: string;
  intro: string;
  intro_km?: string;
  steps: string[];
  steps_km?: string[];
  details?: string[];
  details_km?: string[];
  faqs?: ToolFaqItem[];
  faqs_km?: ToolFaqItem[];
  note: string;
  note_km?: string;
}

export const TOOL_GUIDES: Record<string, ToolGuide> = {
  "cv-builder": {
    title: "Build a clean bilingual CV in minutes.",
    title_km: "បង្កើត CV ពីរភាសាស្អាតៗក្នុងរយៈពេលប៉ុន្មាននាទី។",
    intro:
      "Build a job-focused CV in English, Khmer, or both languages without creating an account. Runs independently from the news and CMS APIs for uninterrupted availability.",
    intro_km:
      "បង្កើត CV សម្រាប់ដាក់ពាក្យការងារជាភាសាអង់គ្លេស ខ្មែរ ឬទាំងពីរភាសាព្រមគ្នា ដោយមិនចាំបាច់បង្កើតគណនីឡើយ។",
    steps: [
      "Enter your contact details, a short profile, and relevant experience. Write the text for each language you want to include.",
      "Choose one of 30 free templates and review the live preview. List the most recent experience first and leave out unnecessary sensitive information.",
      "Choose Print / save PDF (or Send to Telegram / QR to deliver via @CamTech_Blog_bot), select Save as PDF and A4 paper, and download before leaving or refreshing.",
    ],
    steps_km: [
      "បំពេញព័ត៌មានទំនាក់ទំនង សេចក្តីសង្ខេប និងបទពិសោធន៍ការងារ។ សរសេរអត្ថបទតាមភាសាខ្មែរ អង់គ្លេស ឬទាំងពីរភាសា។",
      "ជ្រើសរើសគំរូ CV ឥតគិតថ្លៃណាមួយក្នុងចំណោម ៣០ ម៉ូដ និងពិនិត្យមើលផ្ទាល់លើទំព័រ A4។ ដាក់បទពិសោធន៍ថ្មីបំផុតនៅខាងលើ។",
      "ចុច បោះពុម្ព / រក្សាទុក PDF ឬ ផ្ញើទៅ Telegram / QR តាមរយៈ @CamTech_Blog_bot មុនពេលចាកចេញ ឬ refresh ទំព័រ។",
    ],
    details: [
      "When applying in Cambodia, international organizations and tech companies generally prefer clean single-column ATS-friendly layouts on A4 paper, while local corporate roles often appreciate bilingual Khmer–English headers and a clear headshot.",
      "Keep each job entry focused on measurable outcomes (for example, revenue handled, turnaround times reduced, or systems maintained) rather than copying generic job descriptions.",
    ],
    faqs: [
      {
        q: "Should I pick an ATS template or a studio layout?",
        a: "Use a clean single-column ATS template when submitting through online recruitment portals that parse PDF text automatically. Studio two-column layouts work best when emailing a hiring manager directly.",
      },
      {
        q: "Does the CV builder save my personal details on a server?",
        a: "No. Your draft stays in browser memory while the tab is open. Only an optional Telegram handoff caches a single-use PDF in memory for up to 15 minutes.",
      },
    ],
    note: "Drafts exist only in the open page. No account or database storage is used. When you tap Send to Telegram, a single-session temporary PDF is held in isolated memory cache for up to 15 minutes until your Telegram / QR handoff completes.",
    note_km:
      "ទិន្នន័យ CV ស្ថិតតែក្នុងទំព័រដែលកំពុងបើកប៉ុណ្ណោះ ដោយមិនរក្សាទុកក្នុងគណនី ឬ Database ឡើយ។ នៅពេលអ្នកចុច ផ្ញើទៅ Telegram ឯកសារ PDF បណ្ដោះអាសន្នតែមួយត្រូវបានផ្ទុកក្នុង RAM cache ត្រឹម ១៥ នាទី រហូតដល់ផ្ញើរួច។",
  },

  "cambodia-salary-tax-calculator": {
    title: "Estimate Cambodia Tax on Salary (ToS) and net pay.",
    intro:
      "Break down monthly gross salary into Cambodian General Department of Taxation (GDT) progressive Tax on Salary brackets, dependent deductions, National Social Security Fund (NSSF) contributions, and net take-home pay in USD and KHR.",
    steps: [
      "Enter your monthly gross salary in USD or KHR along with any taxable allowances or fringe benefits.",
      "Select residency status and enter qualifying dependents (non-working spouse and dependent children under GDT deduction rules).",
      "Review the tier-by-tier progressive tax calculation, NSSF pension deduction, effective tax rate, and estimated monthly net pay.",
    ],
    details: [
      "Cambodia taxes resident employees on a progressive marginal scale (0%, 5%, 10%, 15%, and 20% tiers denominated in Cambodian Riel). Moving into a higher bracket only increases the tax rate on the portion of income inside that bracket, not on your entire salary.",
      "Dependent relief is deducted in KHR from monthly taxable salary before applying marginal brackets. Because official GDT filings use KHR, payroll departments convert USD salaries using the official monthly GDT/NBC exchange rate.",
    ],
    faqs: [
      {
        q: "How are non-resident employees taxed?",
        a: "Under Cambodian tax law, non-residents (typically present in Cambodia fewer than 182 days in a 12-month period) are taxed at a flat 20% on Cambodia-source salary without dependent deductions.",
      },
      {
        q: "Does my employer pay a separate NSSF contribution?",
        a: "Yes. Employers contribute toward occupational risk, healthcare, and a matching share of the mandatory pension scheme in addition to the employee's payroll deduction.",
      },
    ],
    note: "Calculations are estimates for planning purposes. Official payroll withholding depends on the current month's GDT exchange rate, fringe benefit rules (20% flat tax), and updated Prakas regulations.",
  },

  "cambodia-property-tax-calculator": {
    title: "Estimate Cambodia property transfer tax and stamp duty.",
    intro:
      "Calculate Cambodian GDT real estate transfer taxes, 4% Stamp Duty (ពន្ធប្រថាប់ត្រា), direct-relative exemptions, and cadastral registration fees for Hard Title (L-MAP) and Soft Title transactions.",
    steps: [
      "Select your property valuation in USD ($) or KHR (៛).",
      "Choose your transaction category: Standard Sale, Direct Relative Gift (ឪពុកម្តាយ-កូន / ប្តី-ប្រពន្ធ), or Inheritance.",
      "Review the breakdown for Stamp Duty, eligible family deductions, cadastral fees, and seller capital gains estimates.",
      "Copy or print the worksheet to cross-check against official title transfer assessments.",
    ],
    details: [
      "Standard immovable property transfers in Cambodia incur a 4% registration tax (stamp duty) calculated on the higher of the contract price or the GDT zonal base value table. Eligible first-time or direct-relative transfers follow specific deduction thresholds set by the Ministry of Economy and Finance.",
      "Hard Titles (L-MAP) are registered centrally at the Ministry of Land Management, Urban Planning and Construction and require GDT tax clearance before ownership is reissued. Soft Titles are typically recorded at the local Sangkat or district office.",
    ],
    faqs: [
      {
        q: "Which value does the tax office use for the 4% stamp duty?",
        a: "GDT assesses stamp duty using its official per-square-meter valuation table for the property's province, district, and street classification unless the declared value is higher.",
      },
      {
        q: "Who normally pays the 4% transfer tax in Cambodia?",
        a: "By law the transferee (buyer) is responsible for registration tax, though buyers and sellers sometimes negotiate who absorbs the cost in the sale and purchase agreement.",
      },
    ],
    note: "Calculated in accordance with Cambodian General Department of Taxation (GDT) guidelines. Always confirm parcel base valuations, temporary exemption extensions, and capital gains effective dates with GDT officers or a licensed conveyancer.",
  },

  "cambodia-change-calculator": {
    title: "Calculate exact mixed USD and KHR cash change.",
    intro:
      "Solve everyday dual-currency checkout math in Cambodia when a bill is priced in USD or KHR and the customer pays with US dollars, Cambodian Riel, or a mix of both.",
    steps: [
      "Set the exchange rate you use at the counter (commonly 4,000, 4,050, or 4,100 KHR per USD).",
      "Enter the total bill amount and the cash received in USD and/or KHR notes.",
      "Read the exact change due in USD, KHR, or split change (whole dollar notes plus Riel for cents), along with a banknote breakdown.",
    ],
    details: [
      "In Cambodian retail, cents below $1 are routinely given back in Riel because US coins do not circulate. For example, at 4,000 KHR per USD, $0.25 equals 1,000 Riel, $0.50 equals 2,000 Riel, and $0.75 equals 3,000 Riel.",
      "Using the banknote counter (50,000, 20,000, 10,000, 5,000, 2,000, 1,000, 500, and 100 KHR) speeds up end-of-shift drawer counting and reduces rounding mistakes.",
    ],
    faqs: [
      {
        q: "Why do shops quote 4,000 KHR instead of the bank rate?",
        a: "Many cafes and markets round to 4,000 or 4,100 KHR per USD to keep mental math fast and avoid carrying tiny bills. Supermarkets and KHQR apps usually apply closer to the daily National Bank of Cambodia market rate.",
      },
      {
        q: "Does this calculator round to the nearest 100 Riel?",
        a: "Yes. Because 100 KHR is the smallest note in wide circulation, cash change totals are rounded cleanly for physical payout.",
      },
    ],
    note: "Runs completely offline in your browser once loaded. Verify the active rate posted at your shop or bank before completing large cash exchanges.",
  },

  "edc-electricity-calculator": {
    title: "Estimate monthly EDC electricity bills from your meter.",
    intro:
      "Compute residential electricity costs under Electricité du Cambodge (EDC) tiered tariffs using either monthly kilowatt-hour (kWh) usage or previous and current meter readings.",
    steps: [
      "Enter your total kWh consumed, or subtract your previous meter reading from your current meter reading.",
      "Select the tariff category matching your connection (standard residential tiers or flat rental rates if applicable).",
      "Inspect the KHR and USD cost breakdown to see which usage tier applies to your household this billing cycle.",
    ],
    details: [
      "Under EDC's residential subsidy structure, lower-consumption households pay reduced per-kWh rates (starting at 380 KHR/kWh for up to 10 kWh, 480 KHR/kWh for 11–50 kWh, 610 KHR/kWh for 51–200 kWh, and 730 KHR/kWh above 200 kWh under standard residential policy).",
      "Air conditioners are usually the largest driver of bills in Phnom Penh and provincial towns. Running a single 1.5 HP unit (about 1.1 kW) for 8 hours per night adds roughly 260 kWh per month.",
    ],
    faqs: [
      {
        q: "Why is my apartment electricity rate higher than EDC tiers?",
        a: "Private landlords and serviced apartments sometimes bill a flat commercial or building rate to cover generator backup and common-area power. You can compare their rate against EDC's direct residential bill here.",
      },
      {
        q: "How do I read an EDC electricity meter?",
        a: "Record the whole-number digits from left to right (ignoring red decimal digits) and subtract last month's reading printed on your EDC invoice or mobile app.",
      },
    ],
    note: "Tariff rates reflect published EDC residential tiers and may exclude municipal waste collection fees or private sub-meter surcharges. Confirm final charges on your official EDC bill.",
  },

  "khmer-holiday-calculator": {
    title: "Plan around Cambodia public holidays and lunar festivals.",
    intro:
      "Track official Royal Government of Cambodia public holidays from 2026 to 2029, see countdowns to Khmer New Year, Pchum Ben, and the Water Festival, and spot long-weekend bridge opportunities.",
    steps: [
      "Select the calendar year you want to inspect.",
      "Filter upcoming holidays or view countdowns to major multi-day festivals.",
      "Check which weekday each holiday lands on to plan annual leave, payroll cutoffs, or provincial travel early.",
    ],
    details: [
      "Fixed-date holidays (such as International New Year, Victory over Genocide Day, Independence Day, and International Women's Day) stay on the same Gregorian calendar date every year. Lunar festivals — including Meak Bochea, Visak Bochea, Royal Ploughing Ceremony, Pchum Ben, and the Water Festival (Bon Om Touk) — shift each year based on the Khmer lunisolar calendar.",
      "Intercity buses, flights, and guesthouses around Siem Reap, Kampot, Kep, and Mondulkiri fill up rapidly during Khmer New Year (mid-April) and Pchum Ben (September/October).",
    ],
    faqs: [
      {
        q: "Are substitute days granted if a holiday falls on a Sunday?",
        a: "Official substitute day rules are announced each year in the Royal Government of Cambodia sub-decree (Anukret) and Ministry of Labour prakas.",
      },
      {
        q: "How accurate are future lunar festival dates?",
        a: "Future lunar dates follow astronomical Khmer calendar calculations, though the exact official days off are confirmed annually by government sub-decree.",
      },
    ],
    note: "Always cross-check HR payroll calendars against the official annual Sub-Decree issued by the Royal Government of Cambodia and the Ministry of Labour and Vocational Training.",
  },

  "cambodia-weather-air-quality": {
    title: "Check live weather and PM2.5 air quality across Cambodia.",
    intro:
      "Monitor current temperatures, humidity, rainfall outlook, and fine particulate matter (PM2.5) air quality readings for Phnom Penh and provincial destinations using Open-Meteo open meteorological data.",
    steps: [
      "Choose a Cambodian city or province from the selector.",
      "Review current temperature, apparent ('feels like') heat, wind, humidity, and rain indicators.",
      "Check the PM2.5 / AQI card before scheduling outdoor exercise, motorbike trips, or travel with young children.",
    ],
    details: [
      "Cambodia experiences two main monsoon seasons: the cool-to-hot dry season (November to April, peaking in heat during March–April) and the southwest monsoon wet season (May to October, typically characterized by afternoon downpours).",
      "PM2.5 measures airborne particles 2.5 micrometers or smaller that can penetrate deep into the lungs. Levels tend to rise during dry-season months (December to March) due to traffic, construction dust, and regional agricultural burning.",
    ],
    faqs: [
      {
        q: "Where do the weather and AQI numbers come from?",
        a: "This monitor fetches live forecast and atmospheric model estimates directly from Open-Meteo's public API in your browser.",
      },
      {
        q: "When should I wear a mask or limit outdoor running?",
        a: "Sensitive groups should reduce prolonged outdoor exertion when PM2.5 exceeds moderate thresholds (above 35 µg/m³ on a 24-hour basis).",
      },
    ],
    note: "Modelled air quality data can differ slightly from street-level physical sensors. For severe storm alerts, follow the Ministry of Water Resources and Meteorology (MOWRAM).",
  },

  "cambodia-isp-checker": {
    title: "Inspect your public IP, ISP, and network latency.",
    intro:
      "Identify your current public IP address, Autonomous System Number (ASN), network provider (such as Smart, Cellcard, Metfone, Ezecom, or Sinet), and approximate browser latency to common public endpoints.",
    steps: [
      "Open the tool on the Wi-Fi or mobile connection you want to diagnose.",
      "Inspect the detected IP address, approximate city/region, ISP name, and ASN.",
      "Run the multi-endpoint latency check to compare response times across DNS and API hosts.",
    ],
    details: [
      "Browser-based latency tests measure HTTP/HTTPS round-trip times (which include TLS handshake or fetch overhead on the first request), so repeat the test once or twice to separate cold-connection overhead from steady-state ping.",
      "Knowing whether your connection exits through a Carrier-Grade NAT (CGNAT) IP or a VPN node helps troubleshoot slow international routing, banking app verification issues, and DNS problems.",
    ],
    faqs: [
      {
        q: "Why does the city show Phnom Penh when I am in a province?",
        a: "IP geolocation databases map your ISP's exit gateway rather than your device's GPS. Most Cambodian mobile and fiber providers route regional traffic through Phnom Penh hubs.",
      },
      {
        q: "Does this page log my IP address in a database?",
        a: "Lookups run directly from your browser to public diagnostic endpoints without creating a user profile or storing history on CamTech.Blog.",
      },
    ],
    note: "Browser fetch timing cannot replace low-level ICMP `ping` or `traceroute` for diagnosing packet loss inside a local router.",
  },

  "crypto-khr-converter": {
    title: "Convert USDT and major crypto assets to USD and KHR.",
    intro:
      "Estimate live market values for USDT, Bitcoin (BTC), Ethereum (ETH), and other digital assets in USD and Cambodian Riel, with an optional spread/fee adjustment for comparing exchange quotes.",
    steps: [
      "Select the cryptocurrency and enter the amount you want to convert.",
      "Review the live USD spot rate and adjust the KHR exchange rate or fee percentage margin if needed.",
      "Compare the gross market value against the net estimated payout after fees.",
    ],
    details: [
      "Even small percentage spreads add up on larger conversions: a 1.5% fee on $1,000 equals $15 (60,000 KHR at 4,000 KHR/USD). Entering the spread explicitly lets you compare quoted rates transparently.",
      "Live spot prices reflect aggregated public market feeds (CoinGecko) and do not include blockchain network gas fees or withdrawal charges.",
    ],
    faqs: [
      {
        q: "Does CamTech.Blog buy, sell, or broker cryptocurrency?",
        a: "No. This page is strictly an informational calculator powered by public price feeds. It does not custody funds or connect to wallets.",
      },
      {
        q: "Why does my quote differ from the calculator?",
        a: "Quotes vary across markets based on liquidity, withdrawal network fees (TRC-20 vs ERC-20), order book spread, and local exchange rate rules.",
      },
    ],
    note: "Informational reference only — not financial advice. Always comply with National Bank of Cambodia (NBC) and local regulatory rules governing digital assets and payments.",
  },

  "dns-lookup-inspector": {
    title: "Inspect DNS records directly via DNS-over-HTTPS.",
    intro:
      "Query live A, AAAA, CNAME, MX, TXT (SPF, DKIM, DMARC), and NS records for any public domain directly from your browser using Google Public DNS over HTTPS (RFC 8484).",
    steps: [
      "Enter a bare domain name (for example, `example.com`) without `https://` or a trailing path.",
      "Select a record type (`A`, `AAAA`, `MX`, `TXT`, `CNAME`, `NS`) or inspect all common records.",
      "Check the returned values and TTL (Time To Live, in seconds) to verify DNS propagation after a migration.",
    ],
    details: [
      "When verifying email deliverability, check three things: `MX` records pointing to your mail provider, a `TXT` SPF record (`v=spf1 ...`) listing authorized senders, and a `_dmarc` `TXT` record specifying policy.",
      "TTL controls how long recursive resolvers cache a record. Lowering TTL to 300 seconds a day before changing servers helps traffic cut over cleanly.",
    ],
    faqs: [
      {
        q: "Why does a newly added DNS record not show up immediately?",
        a: "Resolvers cache old records (and negative NXDOMAIN answers) until the previous TTL expires. Propagation typically settles within 5 minutes to a few hours.",
      },
      {
        q: "Can I look up internal or local network hostnames?",
        a: "No. Public DNS-over-HTTPS resolvers only answer for publicly delegated domain names on the internet.",
      },
    ],
    note: "DNS lookups are sent from your browser to Google Public DNS (`dns.google`) and reflect its current cached view of global authoritative nameservers.",
  },

  "knowledge-search-tool": {
    title: "Look up public reference topics in English and Khmer.",
    intro:
      "Query quick encyclopedic summaries and public reference definitions from Wikipedia and DuckDuckGo open APIs without tracking cookies or account sign-in.",
    steps: [
      "Type a person, place, scientific term, or historical topic into the search field.",
      "Switch between English and Khmer language sources where available.",
      "Open the linked primary Wikipedia article whenever you need full citations and references.",
    ],
    details: [
      "This lightweight lookup retrieves the opening summary extract and source link from open public knowledge APIs so you can verify spellings, dates, or definitions quickly.",
      "For academic citations, journalism, or legal matters, always click through to verify the underlying primary sources listed at the bottom of the encyclopedia entry.",
    ],
    note: "Summaries come from third-party open reference APIs (Wikipedia / DuckDuckGo) under their respective licenses and are not authored by CamTech.Blog.",
  },

  "compound-interest-calculator": {
    title: "Model compound interest and recurring savings growth.",
    intro:
      "Project how an initial principal and regular monthly or annual contributions grow over time under compound interest, comparing total money deposited against interest earned.",
    steps: [
      "Enter your starting balance (principal) and optional recurring deposit amount.",
      "Set the expected annual interest rate (%) and time horizon in years.",
      "Choose the compounding frequency (monthly, quarterly, or annually) and inspect the milestone chart and breakdown.",
    ],
    details: [
      "Compound interest uses the standard formula A = P(1 + r/n)^(nt), where P is initial principal, r is the annual nominal interest rate (as a decimal), n is the number of compounding periods per year, and t is years. With recurring contributions, each deposit earns interest for the remaining periods.",
      "Even modest differences in rate or starting early matter greatly because later-year gains are earned on previously accumulated interest rather than principal alone.",
    ],
    faqs: [
      {
        q: "What is the difference between APR and APY?",
        a: "APR is the nominal annual interest rate without intra-year compounding. APY (effective annual rate) includes compounding inside the year — for example, 6% compounded monthly equals about 6.17% APY.",
      },
      {
        q: "Does this calculator account for inflation or withholding tax?",
        a: "It shows nominal growth. To approximate inflation-adjusted purchasing power, subtract expected annual inflation (for example, 2–3%) from your interest rate.",
      },
    ],
    note: "Fixed-rate projections are for educational and financial planning purposes. Bank deposit rates and investment returns fluctuate and may be subject to withholding tax.",
  },

  "loan-calculator": {
    title: "Calculate monthly loan payments and total interest.",
    intro:
      "Estimate fixed monthly installments (EMI), total interest paid over the life of a loan, and the balance between principal and interest for personal loans, auto finance, or mortgages.",
    steps: [
      "Enter the loan amount you plan to borrow (after subtracting any down payment).",
      "Enter the annual interest rate (%) quoted by your lender.",
      "Choose the repayment term in months or years to view the monthly payment, total interest, and total repayment.",
    ],
    details: [
      "Standard amortizing loans use the formula M = P × [r(1 + r)^n] / [(1 + r)^n − 1], where P is the loan principal, r is the monthly interest rate (annual rate ÷ 12), and n is total monthly payments.",
      "Watch out for the difference between declining-balance interest (used by this formula) and flat-rate interest advertised by some lenders. A 10% flat rate costs significantly more in total interest than a 10% declining-balance rate because interest is charged on the original principal every month.",
    ],
    faqs: [
      {
        q: "Why is most of my early payment going toward interest?",
        a: "On a declining-balance loan, monthly interest is calculated on the remaining unpaid principal. Because the balance is highest in year one, interest takes a larger share early on and drops steadily as you pay down principal.",
      },
      {
        q: "How can I reduce total interest paid?",
        a: "Making a larger down payment, choosing a shorter term, or making extra principal repayments (when allowed without penalty) reduces the balance generating interest.",
      },
    ],
    note: "Does not include origination fees, appraisal costs, late penalties, or insurance premiums. Request an official amortization schedule and APR disclosure from your bank or microfinance institution before signing.",
  },

  "salary-freelance-calculator": {
    title: "Convert between annual salary and freelance hourly rates.",
    intro:
      "Determine a sustainable freelance hourly or daily billing rate from a target take-home income — factoring in non-billable admin time, holidays, taxes, and business expenses.",
    steps: [
      "Enter your target monthly or annual income (or current full-time salary equivalent).",
      "Adjust realistic billable hours per week, paid leave weeks, overhead expenses (software, internet, gear), and estimated tax reserve.",
      "Review the recommended hourly, daily, and project day-rate figures in USD and KHR.",
    ],
    details: [
      "A common mistake when moving from full-time employment to freelancing is dividing annual salary by 2,080 hours (40 hours × 52 weeks). In practice, freelancers spend substantial time on proposals, invoicing, client calls, and unpaid leave — leaving closer to 1,000–1,400 billable hours per year.",
      "Building a buffer for health insurance, equipment replacement, and slower months prevents underpricing your work.",
    ],
    faqs: [
      {
        q: "How many billable hours per week is realistic?",
        a: "Most solo freelancers average 20 to 30 billable hours per week after accounting for marketing, client communication, bookkeeping, and breaks.",
      },
      {
        q: "Should I quote clients hourly or per project?",
        a: "Use your calculated hourly rate as an internal floor to estimate project hours plus a 15–25% scope buffer, then offer fixed-price quotes when deliverables are well defined.",
      },
    ],
    note: "Figures are planning estimates. Consult an accountant regarding Cambodian patent tax, VAT thresholds, or self-employed income reporting requirements.",
  },

  "percentage-calculator": {
    title: "Solve everyday percentage problems instantly.",
    intro:
      "Compute common percentage questions in one place: finding a percentage of a number, determining what percentage one value is of another, and calculating percentage increase or decrease.",
    steps: [
      "Pick the calculation mode that matches your question (percentage of X, X as a % of Y, or % change from old to new).",
      "Type your two known numbers — decimals and negative values are supported where applicable.",
      "Read the updated result immediately and double-check the direction of change (increase vs decrease).",
    ],
    details: [
      "Three core formulas power nearly every percentage task: (1) X% of Y = (X ÷ 100) × Y; (2) X is what % of Y = (X ÷ Y) × 100; (3) Percentage change = [(New − Old) ÷ |Old|] × 100.",
      "Be careful not to reverse a percentage change by subtracting the same percentage. If a $100 item drops 20% to $80, it takes a 25% increase (+$20 on $80) — not 20% — to return to $100.",
    ],
    faqs: [
      {
        q: "What is the difference between percent (%) and percentage points?",
        a: "If an interest rate rises from 4% to 6%, that is an increase of 2 percentage points, or a 50% relative increase ((6 − 4) ÷ 4 × 100).",
      },
      {
        q: "How do I add or remove 10% VAT?",
        a: "To add 10% VAT, multiply the net price by 1.10. To extract the pre-VAT price from a VAT-inclusive total, divide by 1.10 (do not subtract 10%).",
      },
    ],
    note: "All calculations execute locally in browser floating-point arithmetic. Round currency outputs according to your invoice or accounting rules.",
  },

  "discount-calculator": {
    title: "Check final sale prices and real savings.",
    intro:
      "Calculate the exact final price after a percentage discount, check how much cash you actually save, and compare stacked markdowns or promo codes before buying.",
    steps: [
      "Enter the item's original sticker price.",
      "Enter the discount percentage (for example, 15%, 25%, or 50%).",
      "Check both the final payable price and the exact amount saved.",
    ],
    details: [
      "Discount math uses two formulas: Amount Saved = Original Price × (Discount % ÷ 100), and Sale Price = Original Price × (1 − Discount % ÷ 100).",
      "Note that stacked discounts do NOT simply add together. A '20% off, plus an extra 10% off' promotion reduces a $100 item to $80 first, then takes 10% off $80 ($8), for a final price of $72 — a 28% combined discount, not 30%.",
    ],
    faqs: [
      {
        q: "Does tax apply before or after the discount?",
        a: "In most retail transactions, sales tax or VAT is calculated on the discounted selling price after store markdowns are applied.",
      },
      {
        q: "Which is better: $15 off or 20% off?",
        a: "$15 off beats 20% off on any item priced below $75 ($75 × 0.20 = $15). Above $75, 20% off saves you more.",
      },
    ],
    note: "Verify whether store promotions apply before tax, exclude clearance items, or cap the maximum discount amount.",
  },

  "profit-calculator": {
    title: "Separate profit margin from retail markup.",
    intro:
      "Calculate gross profit per unit, gross profit margin percentage, and markup percentage from your product cost and selling price to price inventory accurately.",
    steps: [
      "Enter your landed unit cost (purchase price plus shipping, packaging, or transaction fees).",
      "Enter your selling price (or target margin depending on the mode).",
      "Review gross profit, margin %, and markup % side by side.",
    ],
    details: [
      "Margin and markup use the same dollar profit (Revenue − Cost) but different denominators: Profit Margin = (Profit ÷ Selling Price) × 100, while Markup = (Profit ÷ Cost) × 100.",
      "For example, buying a product for $60 and selling it for $100 gives $40 gross profit: your profit margin is 40% ($40 ÷ $100), whereas your markup is 66.7% ($40 ÷ $60). Margin can never exceed 100%, while markup can exceed 100%.",
    ],
    faqs: [
      {
        q: "Why did I lose money after giving a 30% discount on a 30% markup?",
        a: "A 30% markup on a $100 item sets the price at $130. Taking 30% off $130 removes $39, leaving $91 — a $9 loss per unit.",
      },
      {
        q: "What costs should I include in unit cost?",
        a: "Include wholesale cost, delivery/freight, payment gateway fees, packaging, and average spoilage or return costs for an accurate gross margin.",
      },
    ],
    note: "Gross profit excludes fixed operating overheads such as rent, staff salaries, electricity, and marketing spend.",
  },

  "age-calculator": {
    title: "Compute exact chronological age and birthday countdowns.",
    intro:
      "Find your exact age in years, months, and days on today's date or any past or future target date, plus total weeks, days, hours lived, and the day of the week you were born.",
    steps: [
      "Enter the date of birth using the date picker.",
      "Keep the target date set to today, or pick a specific past/future date (for school enrollment, visa forms, or retirement eligibility).",
      "View the exact calendar breakdown, birth weekday, cumulative totals, and days remaining until the next birthday.",
    ],
    details: [
      "Calendar months vary in length (28, 29, 30, or 31 days) and leap years occur every 4 years (except century years not divisible by 400, such as 1900 vs 2000). This calculator respects exact Gregorian calendar month lengths and leap days rather than approximating a year as 365 days.",
      "In legal and official documents, chronological age increments strictly on the anniversary date of birth.",
    ],
    faqs: [
      {
        q: "How are February 29 leap-day birthdays handled?",
        a: "Total days lived counts every exact calendar day between both dates, including all leap days. In non-leap years, administrative rules typically observe legal age rollover on February 28 or March 1.",
      },
      {
        q: "Can I calculate the age of a historical event or business?",
        a: "Yes — enter any founding date or historical milestone as the start date and compare it against today or another date.",
      },
    ],
    note: "Calculations run strictly in your browser using local Gregorian calendar dates. Birth dates are never transmitted to any server.",
  },

  "date-calculator": {
    title: "Count exact days or working days between two dates.",
    intro:
      "Measure the exact number of calendar days, weeks, months, and Monday–Friday working days between two dates, or add and subtract a fixed number of days from a starting date.",
    steps: [
      "Select the start date and end date (or choose add/subtract mode with a day count).",
      "Decide whether you need total calendar days or weekday-only estimates.",
      "Use the result to track project deadlines, contract notice periods, visa stays, or rental billing windows.",
    ],
    details: [
      "Always verify whether a contract or visa counts dates inclusively or exclusively. For example, from January 1 to January 30 is 29 nights/elapsed days, or 30 calendar days if both start and end dates are counted.",
      "Leap years add February 29 every four years, shifting multi-month durations by one day whenever a leap day falls inside the range.",
    ],
    faqs: [
      {
        q: "Do business days exclude Cambodian public holidays?",
        a: "Standard weekday counts exclude Saturdays and Sundays. For official Cambodian national holidays like Khmer New Year or Pchum Ben, cross-check the Cambodia Public Holidays tool.",
      },
      {
        q: "How do visa stay limits count arrival day?",
        a: "Many immigration authorities count the day of entry as Day 1. Check the exact stamp date printed on your passport or e-Visa notice.",
      },
    ],
    note: "All date arithmetic runs locally in your browser without timezone drift for date-only inputs.",
  },

  "unit-converter": {
    title: "Convert metric, imperial, and digital units accurately.",
    intro:
      "Convert values across length, mass/weight, temperature, area, speed, and digital storage between International System (SI/metric) and US/imperial standards.",
    steps: [
      "Choose a measurement category (such as length, weight, temperature, area, speed, or data).",
      "Select the source unit and destination unit.",
      "Type a number to see the converted value immediately; swap units to reverse the conversion.",
    ],
    details: [
      "Key everyday exact conversion factors include: 1 inch = 2.54 cm, 1 foot = 30.48 cm, 1 mile = 1.609344 km, 1 pound = 0.45359237 kg, and 1 hectare = 10,000 m² (roughly 2.471 acres).",
      "Temperature conversions are offset rather than purely multiplicative: °F = (°C × 9/5) + 32, and Kelvin = °C + 273.15.",
    ],
    faqs: [
      {
        q: "What is the difference between MB and MiB in digital storage?",
        a: "Decimal megabytes (MB) use powers of 1,000 (1 MB = 1,000 KB), used by drive manufacturers. Binary mebibytes (MiB) use powers of 1,024 (1 MiB = 1,024 KiB), commonly displayed by operating systems.",
      },
      {
        q: "How big is a hectare in Cambodian land listings?",
        a: "One hectare equals 10,000 square meters (100 m × 100 m). One square kilometer equals 100 hectares.",
      },
    ],
    note: "Suitable for everyday engineering, cooking, travel, and study conversions. For regulated laboratory or trade measurements, apply certified rounding rules.",
  },

  "json-formatter": {
    title: "Format, minify, and validate JSON payloads locally.",
    intro:
      "Turn a compact JSON response into readable indented data, minify formatted JSON for transport, or locate syntax errors down to the exact line and character before using it in your project.",
    steps: [
      "Paste JSON into the input. Remove passwords, access tokens, and private customer data first as a good habit.",
      "Format, minify, or validate it, then inspect any syntax error message for the unexpected token location.",
      "Copy the cleaned result back into your editor or API client.",
    ],
    details: [
      "Valid JSON (RFC 8259) is stricter than JavaScript object literals: all object keys and string values must use double quotes (`\"key\"`), trailing commas after the final element in an array or object are forbidden, and comments (`//` or `/* */`) are not allowed.",
      "Formatting runs entirely inside your browser via native `JSON.parse` and `JSON.stringify`, so request/response payloads never leave your machine.",
    ],
    faqs: [
      {
        q: "Why does valid JavaScript fail JSON validation?",
        a: "Common culprits are single-quoted strings, unquoted keys, trailing commas, `undefined` values, or inline comments.",
      },
      {
        q: "Can large 64-bit integer IDs lose precision?",
        a: "JavaScript `Number` safely represents integers up to 2^53 − 1 (9,007,199,254,740,991). Keep Snowflake or 64-bit database IDs as strings in JSON APIs.",
      },
    ],
    note: "Valid JSON can still contain incorrect application data. Formatting does not verify an API schema or make untrusted content safe to execute.",
  },

  "uuid-generator": {
    title: "Generate UUID v4, UUID v7, and NanoID identifiers.",
    intro:
      "Create collision-resistant identifiers for database records, distributed systems, test fixtures, or API idempotency keys using your browser's Web Crypto API.",
    steps: [
      "Choose an identifier format: random UUID v4, time-ordered UUID v7, or compact URL-safe NanoID.",
      "Select how many identifiers you need and adjust formatting preferences.",
      "Copy individual values or the entire batch into your seed script, migration, or config.",
    ],
    details: [
      "UUID v4 embeds 122 random bits and is ideal when identifiers should not leak creation order. UUID v7 (standardized in RFC 9562) puts a 48-bit Unix millisecond timestamp in the leading bits followed by random data, giving B-tree database indexes (PostgreSQL, MySQL) dramatically better insert locality and less index fragmentation.",
      "NanoID offers similar collision resistance to UUID v4 in a shorter 21-character URL-safe string by drawing from a 64-character alphabet.",
    ],
    faqs: [
      {
        q: "When should I prefer UUID v7 over UUID v4?",
        a: "Choose UUID v7 for primary keys in relational databases where chronological sorting and insert performance matter. Use UUID v4 when you want to avoid exposing creation timestamps.",
      },
      {
        q: "Are UUIDs cryptographically secure tokens?",
        a: "No. UUID v7 reveals creation time and standard UUIDs should never replace dedicated random session tokens, API keys, or passwords.",
      },
    ],
    note: "Generated locally via `crypto.getRandomValues`. Always enforce a `UNIQUE` constraint at the database layer as well.",
  },

  "base64-converter": {
    title: "Encode and decode Base64 text and files safely.",
    intro:
      "Convert UTF-8 text (including Khmer Unicode characters) or small local files and images into Base64 strings and data URLs, or decode Base64 payloads back to plain text directly in your browser.",
    steps: [
      "Choose Encode (text/file → Base64) or Decode (Base64 → text).",
      "Paste your input or drop a small local file into the converter.",
      "Copy the encoded output or inspect the decoded UTF-8 string immediately.",
    ],
    details: [
      "Base64 represents every 3 bytes (24 bits) of binary data as 4 printable ASCII characters (`A–Z`, `a–z`, `0–9`, `+`, `/`, padded with `=`). Because of this ratio, Base64 encoding increases payload size by roughly 33%.",
      "Plain browser `btoa()` throws errors on multi-byte Unicode text like Khmer or emoji; proper converters first encode text to UTF-8 bytes before applying Base64.",
    ],
    faqs: [
      {
        q: "Is Base64 a form of encryption?",
        a: "No! Base64 is strictly an encoding format for safely transporting binary bytes inside text protocols (JSON, email, HTTP headers). Anyone can decode it instantly without a key.",
      },
      {
        q: "When should I embed images as Base64 data URLs?",
        a: "Only for tiny icons or inline SVGs (typically under 2–4 KB). Larger photos should stay as regular `.webp`/`.jpg` assets so browsers can cache them independently.",
      },
    ],
    note: "Runs strictly client-side. Avoid encoding sensitive secrets into public frontend code or repository files.",
  },

  "url-encoder": {
    title: "Percent-encode URLs and inspect query parameters.",
    intro:
      "Escape reserved characters inside URL query strings safely, decode messy percent-encoded links (including Khmer UTF-8 slugs), and inspect query parameters as clean key-value pairs.",
    steps: [
      "Paste a raw string, full URL, or percent-encoded link into the input box.",
      "Switch between Encode and Decode modes (or view parsed query parameters).",
      "Copy the sanitized URL component back into your app, webhook, or redirect rule.",
    ],
    details: [
      "URLs only allow a limited set of unreserved ASCII characters directly. Spaces become `%20` (or `+` in `application/x-www-form-urlencoded` form bodies), and reserved delimiters like `?`, `&`, `=`, `/`, and `#` must be encoded when embedded inside a parameter value.",
      "In JavaScript, `encodeURIComponent()` encodes parameter values (including `&` and `=`), whereas `encodeURI()` preserves the structure of a full URL.",
    ],
    faqs: [
      {
        q: "Why do Khmer links turn into long `%E1%9E%...` strings when copied?",
        a: "Non-ASCII Unicode characters are encoded as UTF-8 bytes and percent-escaped per RFC 3986 for transport. Decoding reveals the original readable Khmer text.",
      },
      {
        q: "Should I strip `utm_*` tracking parameters?",
        a: "When sharing links or storing canonical URLs, removing `utm_source`, `fbclid`, and similar tracking parameters keeps URLs cleaner and avoids duplicate indexing.",
      },
    ],
    note: "All parsing happens in your browser. Never paste active OAuth tokens or password-reset links into third-party websites you do not trust.",
  },

  "csv-to-json": {
    title: "Convert CSV tables and JSON arrays both ways.",
    intro:
      "Transform spreadsheet exports (CSV) into structured JSON objects for APIs, scripts, and web apps — or flatten JSON arrays back into clean CSV rows ready for Excel or Google Sheets.",
    steps: [
      "Paste CSV text (with header column names in the first row) or a JSON array of objects.",
      "Select the conversion direction and verify quoted values or delimiters in the table preview.",
      "Copy or download the converted file for your project.",
    ],
    details: [
      "Well-formed CSV (RFC 4180) wraps fields containing commas, line breaks, or double quotes inside double quotes, escaping literal quotes by doubling them (`\"\"`). Simple `line.split(',')` scripts break on addresses or currency strings like `\"$1,250.00\"`.",
      "When exporting Khmer text to CSV for older versions of Microsoft Excel, ensure UTF-8 encoding is preserved so Khmer script glyphs do not render as garbled characters.",
    ],
    faqs: [
      {
        q: "What happens to nested JSON objects when converting to CSV?",
        a: "CSV is a flat two-dimensional grid. Nested objects or arrays are serialized or flattened so every row aligns cleanly with the header columns.",
      },
      {
        q: "Are my spreadsheets uploaded to a server?",
        a: "No. Parsing and conversion execute locally inside your browser tab.",
      },
    ],
    note: "Inspect numeric strings with leading zeros (such as Cambodian phone numbers starting with `012`) before re-opening CSV exports in spreadsheet software.",
  },

  "password-generator": {
    title: "Generate high-entropy passwords and passphrases.",
    intro:
      "Create unpredictable passwords and memorable multi-word passphrases locally using your browser's cryptographically secure Web Crypto generator (`crypto.getRandomValues`).",
    steps: [
      "Pick standard random password mode (16+ characters recommended) or passphrase mode (4–6 random words).",
      "Toggle character sets (uppercase, lowercase, numbers, symbols) to fit the destination site's requirements.",
      "Generate, copy directly into a reputable password manager, and clear your clipboard when done.",
    ],
    details: [
      "Password strength is governed by entropy (measured in bits), not whether you swap `a` for `@`. Every extra character multiplies the search space exponentially: a 16-character random password from a 72-character pool has ~98 bits of entropy, compared to ~49 bits for an 8-character password.",
      "Never reuse passwords across sites. Credential-stuffing attacks automatically test leaked email/password pairs from one breach against banking, email, and social accounts.",
    ],
    faqs: [
      {
        q: "Are random words (passphrases) really strong?",
        a: "Yes — when selected uniformly at random from a large dictionary (Diceware-style). Four to five genuinely random words are both easier to type on mobile and extremely hard to brute-force.",
      },
      {
        q: "Do I still need two-factor authentication (2FA)?",
        a: "Yes. Strong unique passwords stop guessing and reuse attacks, while 2FA (authenticator apps or passkeys) adds a second barrier against phishing and keyloggers.",
      },
    ],
    note: "Passwords are generated strictly inside your browser memory using Web Crypto and are never transmitted, logged, or stored.",
  },

  "hash-generator": {
    title: "Verify checksums and compute cryptographic hashes.",
    intro:
      "Calculate SHA-256, SHA-384, SHA-512, and SHA-1 digests for text snippets or local files right inside your browser using the Web Crypto `SubtleCrypto` API.",
    steps: [
      "Paste text or drop a downloaded file into the hash input area.",
      "Wait a moment for large local files to finish hashing in memory.",
      "Compare the resulting hex digest character-for-character against the vendor's published checksum.",
    ],
    details: [
      "A cryptographic hash function is one-way and deterministic: changing even a single bit or trailing newline completely alters the resulting digest (the avalanche effect). You cannot 'decrypt' a hash back into the original file.",
      "Use SHA-256 or SHA-512 for modern file integrity verification and webhooks. Avoid SHA-1 for security-critical signatures because practical collision attacks exist.",
    ],
    faqs: [
      {
        q: "Should I use plain SHA-256 to hash user passwords in my database?",
        a: "No. Fast hashes like SHA-256 can be brute-forced at billions of guesses per second on GPUs. Always use a slow, salted memory-hard password hash like Argon2id, scrypt, or bcrypt.",
      },
      {
        q: "Why did my text hash not match `echo 'hello' | sha256sum`?",
        a: "`echo` appends a trailing newline (`\\n`) by default. Use `printf 'hello' | sha256sum` when comparing against bare text without a newline.",
      },
    ],
    note: "Files are hashed entirely on your device using Web Crypto without being uploaded over the network.",
  },

  "qr-code-generator": {
    title: "Create clean, scannable QR codes for links and Wi-Fi.",
    intro:
      "Make a crisp, downloadable QR code for a website URL, Wi-Fi network login, phone number, email address, or plain text message directly in your browser.",
    steps: [
      "Enter the destination URL or text you want the QR code to encode, checking spelling and `https://` carefully.",
      "Choose your sizing and contrast preferences (dark foreground on a bright white background scans most reliably).",
      "Download the image and scan it with two different phones before printing flyers, menus, or packaging.",
    ],
    details: [
      "QR codes include built-in Reed–Solomon error correction so they remain scannable even with minor smudges or creases. Always preserve a blank 'quiet zone' (at least 4 modules wide) around all four edges of the code.",
      "Shorter URLs produce less dense QR grids with larger squares, which scan faster from farther away and in dim lighting.",
    ],
    faqs: [
      {
        q: "Can these QR codes expire?",
        a: "No. These are static QR codes that encode your destination directly inside the pattern with zero intermediary redirect service — they work as long as your destination link works.",
      },
      {
        q: "Can I use this to generate a Bakong KHQR payment code?",
        a: "No. Bank payment QR codes must be issued directly by your bank or official Bakong merchant app to carry verified settlement identifiers.",
      },
    ],
    note: "A QR code does not verify the safety of the destination URL. Always inspect printed codes before publishing.",
  },

  "image-compressor": {
    title: "Compress JPEG, PNG, and WebP photos in your browser.",
    intro:
      "Reduce photo file sizes before emailing documents, uploading to a website, or sharing on Telegram and Messenger — without uploading your pictures to any remote server.",
    steps: [
      "Select or drop a JPEG, PNG, or WebP image from your device.",
      "Adjust the quality slider or maximum pixel dimensions and compare the preview against the original size.",
      "Download the compressed image while keeping your original file if you need lossless prints later.",
    ],
    details: [
      "Resizing dimensions often saves more bytes than lowering quality alone: a 4000×3000 px phone photo scaled down to 1600×1200 px reduces total pixels by 84% while staying sharp on laptops and mobile screens.",
      "Choose WebP or JPEG (75–85% quality) for real-world photographs. Use PNG only when you need crisp sharp-edged screenshots, line diagrams, or lossless transparency.",
    ],
    faqs: [
      {
        q: "Does compressing a photo strip GPS/EXIF metadata?",
        a: "Re-encoding through an HTML5 `<canvas>` discards embedded camera EXIF tags (including GPS location), which both reduces file size and helps protect privacy when sharing photos publicly.",
      },
      {
        q: "Why did my already-optimized PNG get slightly larger as PNG?",
        a: "PNG is lossless. Converting photographic PNGs to JPEG or WebP yields dramatic size reductions.",
      },
    ],
    note: "Smaller files may soften fine text or shadows. Always inspect the downloaded image at 100% zoom before publishing.",
  },

  "color-contrast-checker": {
    title: "Test text readability against WCAG 2.2 standards.",
    intro:
      "Verify contrast ratios between foreground text and background colors in both light and dark themes to meet WCAG 2.2 Level AA and Level AAA web accessibility guidelines.",
    steps: [
      "Enter hex color codes (or use the pickers) for your text color and background surface.",
      "Check the live contrast ratio (on a scale from 1:1 to 21:1) and AA/AAA pass badges for normal text, large text, and UI graphics.",
      "Adjust lightness until both primary body copy and muted captions stay legible outdoors and on low-contrast screens.",
    ],
    details: [
      "Under WCAG 2.2, normal body text requires at least 4.5:1 contrast for Level AA (7:1 for Level AAA). Large text (at least 18 pt / 24 px regular, or 14 pt / ~18.67 px bold) requires 3:1 for Level AA (4.5:1 for AAA). Non-text UI controls and icons require 3:1.",
      "Relative luminance weights green much more heavily than blue (0.2126 R + 0.7152 G + 0.0722 B), which is why pure yellow on white has very low contrast while dark navy on white scores very high.",
    ],
    faqs: [
      {
        q: "Do placeholder text and disabled buttons need 4.5:1 contrast?",
        a: "Placeholder text acting as hints or labels should meet 4.5:1 so visitors can read forms. Inactive/disabled controls are technically exempt from WCAG minimum contrast, though keeping them discernible improves usability.",
      },
      {
        q: "Does Khmer script need extra contrast or line height?",
        a: "Because Khmer stacks subscript consonants and vowel marks vertically, generous contrast (≥ 4.5:1), slightly larger font sizes, and open line-height make long articles far easier to scan.",
      },
    ],
    note: "Good contrast benefits everyone — not only people with low vision — especially mobile readers in bright sunlight.",
  },

  "word-counter": {
    title: "Count words, characters, and reading time cleanly.",
    intro:
      "Check the length of a draft, a short bio, a social caption, an academic essay, or an article before you publish it, complete with live reading and speaking time estimates.",
    steps: [
      "Paste or type your draft into the text area — every metric updates instantly as you edit.",
      "Compare character and word totals against platform limits (such as meta descriptions at ~155 chars, X posts at 280 chars, or essay caps).",
      "Use reading and speaking time estimates to pace presentations and blog posts.",
    ],
    details: [
      "Standard silent reading estimates average around 200–230 words per minute for English prose, while comfortable public speaking runs closer to 125–150 words per minute (roughly 650–750 words for a 5-minute talk).",
      "Checking sentence and paragraph length alongside word count helps break up dense walls of text so mobile readers stay engaged.",
    ],
    faqs: [
      {
        q: "How does word counting handle Khmer script?",
        a: "Traditional space-delimited counting treats space-separated Khmer phrases as single tokens because Khmer does not put spaces between every word. Use character count (excluding spaces) for more consistent Khmer length estimates.",
      },
      {
        q: "Is the text I paste saved anywhere?",
        a: "No. Counting runs strictly inside your browser tab with no network requests.",
      },
    ],
    note: "Words are counted using spaces. Languages such as Khmer may need language-aware segmentation for a precise word count. Reading and speaking times are estimates, not measured durations.",
  },

  "markdown-previewer": {
    title: "Write Markdown with live preview and clean HTML output.",
    intro:
      "Draft structured documentation, README files, blog articles, or notes in Markdown syntax while inspecting the formatted output and HTML markup side by side.",
    steps: [
      "Write or paste Markdown on the editor side using `#` headings, `**bold**`, lists, links, blockquotes, or fenced code blocks.",
      "Review the live formatted preview for hierarchy, broken links, or table alignment.",
      "Copy either the source Markdown or exported HTML when ready to publish.",
    ],
    details: [
      "Quick syntax cheat sheet: `# H1` through `### H3` for headings, `**text**` for bold, `*text*` for italic, `` `code` `` for inline code, `[label](https://example.com)` for links, and `- item` for bullet lists.",
      "Use headings sequentially (`H1` → `H2` → `H3`) without skipping levels so screen readers and search engines understand your document outline accurately.",
    ],
    faqs: [
      {
        q: "Is raw HTML inside untrusted Markdown safe?",
        a: "Always sanitize converted HTML on the server or with a strict allowlist sanitizer before rendering user-submitted Markdown publicly to prevent cross-site scripting (XSS).",
      },
      {
        q: "Why did two lines merge into one paragraph?",
        a: "Standard Markdown treats a single line break as a space. Leave a blank line between blocks to start a new paragraph, or end a line with two spaces for a soft break.",
      },
    ],
    note: "Editing and preview happen entirely in your browser. Save a local copy before closing or refreshing the tab.",
  },
};

export function resolveToolGuide(slug: string, lang: string) {
  const guide = TOOL_GUIDES[slug];
  if (!guide) return null;
  const isKm = lang === "km";
  return {
    title:
      (isKm && guide.title_km) ||
      guide.title ||
      (isKm ? "ការប្រើប្រាស់ឧបករណ៍នេះឱ្យមានប្រសិទ្ធភាព" : "Make the most of this tool."),
    intro: (isKm && guide.intro_km) || guide.intro,
    steps: (isKm && guide.steps_km) || guide.steps,
    details: (isKm && guide.details_km) || guide.details,
    faqs: (isKm && guide.faqs_km) || guide.faqs,
    note: (isKm && guide.note_km) || guide.note,
  };
}
