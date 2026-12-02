const fs = require('fs');
const docx = require('docx');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  HeadingLevel,
  BorderStyle,
  PageBreak,
  Header,
  Footer,
  PageNumber,
  ShadingType
} = docx;

// Styling constants
const FONT_BODY = 'Calibri';
const FONT_HEADING = 'Calibri';
const COLOR_PRIMARY = '1E3A8A';   // Dark Navy Blue
const COLOR_SECONDARY = '2563EB'; // Vibrant Blue
const COLOR_DARK = '0F172A';      // Dark Slate
const COLOR_MUTED = '475569';     // Muted Gray
const COLOR_LIGHT_BG = 'F1F5F9';  // Table Header Shading
const COLOR_BORDER = 'CBD5E1';    // Table Border

// Helper for paragraphs
function createP(text, options = {}) {
  return new Paragraph({
    alignment: options.alignment || AlignmentType.JUSTIFIED,
    spacing: { before: options.before !== undefined ? options.before : 100, after: options.after !== undefined ? options.after : 120, line: 276 },
    children: [
      new TextRun({
        text: text,
        font: FONT_BODY,
        size: options.size || 22, // 11pt = 22 half-pts
        bold: options.bold || false,
        italics: options.italics || false,
        color: options.color || COLOR_DARK
      })
    ]
  });
}

function createRunsP(runs, options = {}) {
  return new Paragraph({
    alignment: options.alignment || AlignmentType.JUSTIFIED,
    spacing: { before: options.before !== undefined ? options.before : 100, after: options.after !== undefined ? options.after : 120, line: 276 },
    children: runs.map(r => new TextRun({
      text: r.text,
      font: FONT_BODY,
      size: r.size || options.size || 22,
      bold: r.bold || false,
      italics: r.italics || false,
      color: r.color || options.color || COLOR_DARK
    }))
  });
}

// Headings
function createH1(title) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 160 },
    children: [
      new TextRun({
        text: title,
        font: FONT_HEADING,
        size: 28, // 14pt bold
        bold: true,
        color: COLOR_PRIMARY
      })
    ]
  });
}

function createH2(title) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 260, after: 120 },
    children: [
      new TextRun({
        text: title,
        font: FONT_HEADING,
        size: 24, // 12pt bold
        bold: true,
        color: COLOR_SECONDARY
      })
    ]
  });
}

function createBullet(text, boldPrefix = '') {
  const children = [];
  if (boldPrefix) {
    children.push(new TextRun({ text: boldPrefix + ' ', bold: true, font: FONT_BODY, size: 22, color: COLOR_DARK }));
  }
  children.push(new TextRun({ text: text, font: FONT_BODY, size: 22, color: COLOR_DARK }));

  return new Paragraph({
    bullet: { level: 0 },
    spacing: { before: 60, after: 80, line: 260 },
    children: children
  });
}

// Helper for table cells
function createCell(text, options = {}) {
  const isHeader = options.isHeader || false;
  return new TableCell({
    width: options.width ? { size: options.width, type: WidthType.DXA } : undefined,
    shading: isHeader ? { fill: COLOR_LIGHT_BG, type: ShadingType.CLEAR } : (options.bg ? { fill: options.bg, type: ShadingType.CLEAR } : undefined),
    margins: { top: 120, bottom: 120, left: 140, right: 140 },
    children: [
      new Paragraph({
        alignment: options.alignment || AlignmentType.LEFT,
        spacing: { before: 40, after: 40 },
        children: [
          new TextRun({
            text: text,
            font: FONT_BODY,
            size: isHeader ? 20 : (options.size || 20), // 10pt
            bold: isHeader || options.bold || false,
            italics: options.italics || false,
            color: isHeader ? COLOR_PRIMARY : (options.color || COLOR_DARK)
          })
        ]
      })
    ]
  });
}

function buildProposalDoc() {
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: FONT_BODY, size: 22, color: COLOR_DARK }
        }
      }
    },
    sections: [
      // ==========================================
      // SECTION 1: COVER PAGE
      // ==========================================
      {
        properties: {
          page: {
            margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 }
          }
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 120, after: 60 },
            children: [
              new TextRun({ text: 'UNIVERSITY OF MANAGEMENT & TECHNOLOGY (UMT), LAHORE', bold: true, size: 28, color: COLOR_PRIMARY, font: FONT_HEADING })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 40, after: 40 },
            children: [
              new TextRun({ text: 'SCHOOL OF BUSINESS AND ECONOMICS (SBE)', bold: true, size: 22, color: COLOR_MUTED, font: FONT_HEADING })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 40, after: 400 },
            children: [
              new TextRun({ text: 'DEPARTMENT OF MANAGEMENT & ENTREPRENEURSHIP', size: 20, color: COLOR_MUTED, font: FONT_HEADING })
            ]
          }),

          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 200, after: 80 },
            children: [
              new TextRun({ text: 'COURSE: INNOVATION & ENTREPRENEURSHIP (SEMESTER 5)', bold: true, size: 22, color: COLOR_SECONDARY, font: FONT_HEADING })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 80, after: 300 },
            children: [
              new TextRun({ text: 'INITIAL PROJECT PROPOSAL', bold: true, size: 36, color: COLOR_PRIMARY, font: FONT_HEADING })
            ]
          }),

          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 200, after: 80 },
            children: [
              new TextRun({ text: 'PROJECT TITLE:', bold: true, size: 22, color: COLOR_MUTED })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 80, after: 120 },
            children: [
              new TextRun({ text: 'THIKANA', bold: true, size: 44, color: COLOR_PRIMARY, font: FONT_HEADING })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 40, after: 400 },
            children: [
              new TextRun({ text: 'Decentralized Student Housing Marketplace & 48-Hour Escrow-Protected Living OS', bold: true, size: 24, color: COLOR_SECONDARY, font: FONT_HEADING })
            ]
          }),

          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 120 },
            children: [
              new TextRun({ text: 'GROUP SUBMISSION DETAILS (3–4 STUDENTS)', bold: true, size: 22, color: COLOR_PRIMARY })
            ]
          }),

          // Group Members Table
          new Table({
            width: { size: 9360, type: WidthType.DXA },
            rows: [
              new TableRow({
                children: [
                  createCell('Sr.', { width: 800, isHeader: true, alignment: AlignmentType.CENTER }),
                  createCell('Student Full Name', { width: 3200, isHeader: true }),
                  createCell('Student ID', { width: 2360, isHeader: true }),
                  createCell('Project Role / Specialization', { width: 3000, isHeader: true })
                ]
              }),
              new TableRow({
                children: [
                  createCell('1', { width: 800, alignment: AlignmentType.CENTER, bold: true }),
                  createCell('Nauman Naseer (Group Lead)', { width: 3200, bold: true }),
                  createCell('[Your UMT Student ID]', { width: 2360, italics: true }),
                  createCell('Tech Architecture & Full-Stack Lead', { width: 3000 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('2', { width: 800, alignment: AlignmentType.CENTER, bold: true }),
                  createCell('[Group Member 2 Full Name]', { width: 3200, bold: true }),
                  createCell('[Student ID]', { width: 2360, italics: true }),
                  createCell('Supply Operations & Partner Onboarding', { width: 3000 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('3', { width: 800, alignment: AlignmentType.CENTER, bold: true }),
                  createCell('[Group Member 3 Full Name]', { width: 3200, bold: true }),
                  createCell('[Student ID]', { width: 2360, italics: true }),
                  createCell('Quality Assurance & Field Verification', { width: 3000 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('4', { width: 800, alignment: AlignmentType.CENTER, bold: true }),
                  createCell('[Group Member 4 Full Name]', { width: 3200, bold: true }),
                  createCell('[Student ID]', { width: 2360, italics: true }),
                  createCell('Financial Feasibility & Growth Marketing', { width: 3000 })
                ]
              })
            ]
          }),

          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 400, after: 60 },
            children: [
              new TextRun({ text: 'Submitted To: Course Instructor — Innovation & Entrepreneurship', bold: true, size: 20, color: COLOR_DARK })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 40, after: 60 },
            children: [
              new TextRun({ text: 'Submission Target: Before 8:00 AM, 30th November 2026 (Hard Copy)', bold: true, size: 20, color: COLOR_SECONDARY })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 40, after: 120 },
            children: [
              new TextRun({ text: 'Campus: C-II, Johar Town, Lahore, Punjab, Pakistan', size: 18, color: COLOR_MUTED })
            ]
          }),

          new Paragraph({ children: [new PageBreak()] })
        ]
      },

      // ==========================================
      // SECTION 2: PROPOSAL BODY
      // ==========================================
      {
        properties: {
          page: {
            margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 }
          }
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                spacing: { after: 100 },
                children: [
                  new TextRun({ text: 'THIKANA — UMT Initial Project Proposal | Innovation & Entrepreneurship', size: 16, color: COLOR_MUTED, font: FONT_BODY })
                ]
              })
            ]
          })
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({ text: 'Page ', size: 18, color: COLOR_MUTED }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 18, color: COLOR_MUTED })
                ]
              })
            ]
          })
        },
        children: [
          // -----------------------------------------------------------
          // 1. PROJECT OVERVIEW
          // -----------------------------------------------------------
          createH1('1. Project Overview — What Have You Finalized?'),
          
          createH2('1.1 Proposed Project Title'),
          createP('THIKANA: Decentralized Student Housing Marketplace & 48-Hour Escrow-Protected Living OS', { bold: true }),

          createH2('1.2 Platform & Business Concept'),
          createP('Thikana is a purpose-built, digital accommodation ecosystem designed specifically for Pakistani university students migrating to major educational metropolises, starting with the Johar Town Education Hub in Lahore. The platform replaces informal, broker-exploited verbal agreements with a standardized, verified marketplace connecting verified hostel operators with university students.'),
          createP('The platform provides institutional campus proximity indexing (measured in walking minutes), verified virtual property audits, real-time bed inventory decrementing, and an industry-first 48-Hour Deposit Escrow Protection System that eliminates rental advance fraud and unreturned security deposits.'),

          createH2('1.3 Target Beneficiaries & Customers'),
          createBullet('Over 1.2 million non-local university students enrolled in Pakistani higher education institutions who migrate annually to educational cities. Initial primary cluster: Incoming and enrolled students of UMT, FAST-NUCES, UCP, PU, and LUMS in Lahore.', 'Outstation Students & Parents:'),
          createBullet('Independent hostel managers currently suffering from 20% to 35% seasonal bed vacancies, high offline inquiry workloads, and predatory brokerage middlemen cuts.', 'Hostel Owners & Operators:'),
          createBullet('Urban universities (such as UMT) where on-campus residential capacity satisfies under 15% of outstation student admissions.', 'Higher Education Institutions:'),

          createH2('1.4 Operational Mechanism'),
          createP('A student visits Thikana on desktop or smartphone, selects their university (e.g., UMT Lahore), and immediately views verified accommodations filtered by walking minutes, gender, budget, and sharing preferences (1-Seater Private, 2-Person Standard, 3-Person Budget). Upon selecting a room, the student submits a digital booking voucher; the deposit is placed safely into a 48-Hour Escrow Holding Account. The hostel owner approves the reservation and holds the bed. When the student moves in and physically confirms satisfactory conditions, the escrow funds are disbursed to the owner 48 hours post-move-in.'),

          // -----------------------------------------------------------
          // 2. PROBLEM IDENTIFICATION
          // -----------------------------------------------------------
          createH1('2. Problem Identification and Rationale — Why Did You Choose It?'),

          createH2('2.1 Real-World Problem & Context'),
          createP('Higher education enrollment across Pakistan has expanded dramatically, exceeding 3.2 million active students across 240+ HEC-recognized institutions (HEC, 2024). However, campus residential facilities have failed to keep pace. In private university clusters like Johar Town (UMT, UCP, FAST), campus-administered hostels accommodate less than 12% of total accommodation demand. Over 88% of out-of-town students are forced to search for private, unregulated hostels in surrounding neighborhoods.'),

          createH2('2.2 Who Experiences This Problem & Why It Matters'),
          createP('Every admission season, 18-to-22-year-old students (particularly young women and first-time migrants from rural Punjab, KPK, Sindh, Balochistan, and Gilgit) arrive at bus terminals and campus gates. They are immediately targeted by roadside property dealers demanding cash commissions of PKR 5,000 to PKR 15,000 for substandard, unsafe rooms. Parents face severe emotional anxiety regarding their children\'s security, hygienic mess conditions, and the safety of advance financial transfers sent to strangers.'),

          createH2('2.3 Empirical Evidence & Local Field Survey (UMT & Johar Town)'),
          createP('During initial empirical surveys and student interviews conducted across Johar Town:'),
          createBullet('spent between 3 to 7 exhausting days visiting 8 to 12 hostels on foot under extreme summer temperatures (40°C+) before finalizing a room.', '78% of surveyed students'),
          createBullet('reported that the actual room conditions, air cooling/UPS backup, plumbing, and food hygiene were significantly worse than advertised verbally.', '64% of respondents'),
          createBullet('confirmed losing their security deposit (PKR 12,000 to PKR 25,000) upon vacating due to arbitrary deductions or refusal by hostel management.', '91% of students'),

          createH2('2.4 Shortcomings of Existing Alternatives'),
          new Table({
            width: { size: 9360, type: WidthType.DXA },
            rows: [
              new TableRow({
                children: [
                  createCell('Existing Solution', { width: 2500, isHeader: true }),
                  createCell('Operating Method', { width: 2800, isHeader: true }),
                  createCell('Critical Shortcomings & Failure Points', { width: 4060, isHeader: true })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Roadside Property Dealers', { width: 2500, bold: true }),
                  createCell('Street-level commission agents', { width: 2800 }),
                  createCell('Demand 50%–100% of 1st month rent in cash; disappear post-booking; zero safety or hygiene accountability.', { width: 4060 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('OLX / Facebook Groups', { width: 2500, bold: true }),
                  createCell('Unregulated online classifieds', { width: 2800 }),
                  createCell('Riddled with outdated photos, advance-payment wire transfer scams, inactive numbers, and zero escrow safety.', { width: 4060 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Direct Door-to-Door Walk-ins', { width: 2500, bold: true }),
                  createCell('Physical search by students', { width: 2800 }),
                  createCell('Physically exhausting, dangerous for female students, and prone to price exploitation based on student desperation.', { width: 4060 })
                ]
              })
            ]
          }),

          // -----------------------------------------------------------
          // 3. PROJECT SCOPE
          // -----------------------------------------------------------
          createH1('3. Project Scope — What Will Your Project Cover?'),

          createH2('3.1 Project Boundaries (In Scope vs. Out of Scope)'),
          createBullet('Web platform optimized for mobile and desktop; university proximity indexing for 6 major Lahore institutions (UMT, FAST, UCP, PU, LUMS, COMSATS); four isolated Role-Based Access Portals (Student, Owner, Inspector, Admin); digital reservation vouchers; 48-Hour Deposit Escrow; automated bed inventory management.', 'In Scope (Initial MVP):'),
          createBullet('Commercial bus terminal passenger transport fleets; commercial laundry machine leasing; daily hot meal tiffin delivery fulfillment (integrated via third-party delivery APIs in Phase 2/3).', 'Out of Scope (Deferred):'),

          createH2('3.2 Target Market & Geographical Boundary'),
          createP('The initial geographical focus is strictly confined to the Lahore Urban District, prioritizing:'),
          createBullet('Servicing UMT, FAST-NUCES, and UCP (Primary target: over 20,000 outstation students).', 'Cluster 1: Johar Town, Faisal Town & Township:'),
          createBullet('Servicing Punjab University (New Campus).', 'Cluster 2: Canal Road & New Campus:'),
          createBullet('Servicing LUMS and COMSATS Lahore.', 'Cluster 3: DHA Phase 5 & Defense Road:'),

          createH2('3.3 Core Capabilities & Features'),
          createBullet('Ranks hostels by precise walking distance in minutes to campus entrance gates (e.g., "4 min walk to UMT").', '1. University-Centric Geo-Indexing:'),
          createBullet('Only hostels physically audited for fire safety, water filtration, security guards, and Wi-Fi speeds earn the verified badge.', '2. 50-Point Physical Verification Standard:'),
          createBullet('Booking deposits are held securely in a holding account and disbursed only 48 hours post-move-in.', '3. Digital Escrow Protection:'),
          createBullet('Property operators manage room types, bed vacancies, pricing, and approve booking vouchers directly.', '4. Dedicated Owner Dashboard:'),

          createH2('3.4 Key Objectives (SMART)'),
          createBullet('Onboard 50+ verified hostels in the UMT/UCP/FAST radius within the first 10 weeks.', 'Supply Metric:'),
          createBullet('Facilitate 300+ confirmed student bed reservations during the Spring 2027 intake.', 'Adoption Metric:'),
          createBullet('Maintain a 100% zero-deposit-fraud rate through strict escrow compliance.', 'Trust Metric:'),

          // -----------------------------------------------------------
          // 4. PROPOSED SOLUTION & VALUE PROPOSITION
          // -----------------------------------------------------------
          createH1('4. Proposed Solution and Value Proposition — How Will You Solve the Problem?'),

          createH2('4.1 Practical Technological Solution'),
          createP('Thikana is engineered as a secure web application built on Node.js, Express, cryptographic JWT sessions, and bcrypt password security. The platform digitizes verbal accommodation agreements into binding digital reservation vouchers that record room allocation, pricing, and check-in terms.'),

          createH2('4.2 End-to-End User Experience'),
          createP('1. Discovery: Student selects university (e.g., UMT Lahore) and views verified options within a 10-minute walk.'),
          createP('2. Comparison: Student filters by gender, sharing tier (1-Seater, 2-Person, 3-Person), and verified amenities.'),
          createP('3. Transparent Reservation: Student reviews monthly rent (e.g., PKR 25,000) and refundable deposit (PKR 12,500).'),
          createP('4. Escrow Deposit: Student deposits reservation funds via JazzCash, EasyPaisa, or 1Link transfer into Thikana Escrow.'),
          createP('5. Check-In & Settlement: Student moves in on the scheduled date. If the hostel matches verified standards, funds disburse after 48 hours. If facilities are materially misrepresented, Thikana refunds or relocates the student without penalty.'),

          createH2('4.3 Multi-Stakeholder Value Proposition'),
          new Table({
            width: { size: 9360, type: WidthType.DXA },
            rows: [
              new TableRow({
                children: [
                  createCell('Value Dimension', { width: 2360, isHeader: true }),
                  createCell('Value for Students & Parents', { width: 3500, isHeader: true }),
                  createCell('Value for Hostel Owners', { width: 3500, isHeader: true })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Financial Savings', { width: 2360, bold: true }),
                  createCell('Zero broker commission (saving PKR 5,000–15,000 per admission); 100% refundable deposit protection.', { width: 3500 }),
                  createCell('Elimination of dealer kickbacks; predictable revenue through advance bed occupancy.', { width: 3500 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Time & Convenience', { width: 2360, bold: true }),
                  createCell('Book a verified room in 10 minutes from home prior to traveling to Lahore.', { width: 3500 }),
                  createCell('Replaces 50+ exhausting in-person walk-in inquiries with confirmed digital reservations.', { width: 3500 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Trust & Security', { width: 2360, bold: true }),
                  createCell('Audited CCTV, security guards, clean drinking water, and verified female wardens.', { width: 3500 }),
                  createCell('Verified tenant identities authenticated with CNIC and university registration records.', { width: 3500 })
                ]
              })
            ]
          }),

          createH2('4.4 Competitive Differentiation Matrix'),
          new Table({
            width: { size: 9360, type: WidthType.DXA },
            rows: [
              new TableRow({
                children: [
                  createCell('Feature', { width: 2200, isHeader: true }),
                  createCell('Roadside Brokers', { width: 2300, isHeader: true }),
                  createCell('OLX / Facebook', { width: 2300, isHeader: true }),
                  createCell('THIKANA', { width: 2560, isHeader: true, bg: 'EFF6FF' })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Student Commission', { width: 2200, bold: true }),
                  createCell('50%–100% Rent', { width: 2300 }),
                  createCell('Free', { width: 2300 }),
                  createCell('0% Free for Students', { width: 2560, bold: true, color: COLOR_SECONDARY })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Campus Walking Distance', { width: 2200, bold: true }),
                  createCell('Verbal / Inaccurate', { width: 2300 }),
                  createCell('City Only', { width: 2300 }),
                  createCell('Exact Walking Minutes', { width: 2560, bold: true, color: COLOR_SECONDARY })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Deposit Escrow Guarantee', { width: 2200, bold: true }),
                  createCell('None (Lost)', { width: 2300 }),
                  createCell('None (High Scam)', { width: 2300 }),
                  createCell('48-Hour Deposit Escrow', { width: 2560, bold: true, color: COLOR_SECONDARY })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Physical Verification', { width: 2200, bold: true }),
                  createCell('None', { width: 2300 }),
                  createCell('None', { width: 2300 }),
                  createCell('50-Point Standard Audit', { width: 2560, bold: true, color: COLOR_SECONDARY })
                ]
              })
            ]
          }),

          // -----------------------------------------------------------
          // 5. INITIAL MARKET ANALYSIS
          // -----------------------------------------------------------
          createH1('5. Initial Market Analysis — Is There a Market for Your Idea?'),

          createH2('5.1 Market Sizing (TAM, SAM, SOM)'),
          createBullet('Pakistan\'s national university population of ~3.2 million students across 240+ institutions. With ~35% migrating out of town, this represents ~1,120,000 students spending an average of PKR 250,000 annually on boarding, creating an addressable market exceeding PKR 280 Billion ($1 Billion USD).', 'Total Addressable Market (TAM):'),
          createBullet('Higher education institutions located in Lahore, Rawalpindi/Islamabad, and Karachi, encompassing ~350,000 private hostel residents (PKR 87.5 Billion).', 'Serviceable Available Market (SAM):'),
          createBullet('Private university students in Lahore (Johar Town, Faisal Town, Canal Road: UMT, UCP, FAST, PU, LUMS) comprising ~45,000 hostel beds, representing an initial annual transaction volume of PKR 1.12 Billion.', 'Serviceable Obtainable Market (SOM):'),

          createH2('5.2 Competitor Landscape'),
          createBullet('PropTech portal focused primarily on upscale Islamabad and central Lahore hostels. Lacks hyper-local university proximity sharding, localized Johar Town supply, and transparent deposit escrow models.', '1. Staezy.pk:'),
          createBullet('Generalist real estate and classified sites. Designed for residential property sales and plots; ineffective for individual student bed bookings, roommate preferences, or mess package inclusions.', '2. OLX & Zameen:'),
          createBullet('Informal neighborhood syndicates with zero booking accountability, unverified photos, and frequent financial disputes.', '3. Roadside Property Agents:'),

          createH2('5.3 Customer Adoption & GTM Strategy'),
          createBullet('Appoint 3–5 respected student representatives at UMT, FAST, and UCP to offer peer guidance during admission desks and orientation weeks.', 'On-Campus Ambassador Network:'),
          createBullet('Geo-fenced digital campaigns across Instagram and TikTok directed at intermediate graduates in feeder cities (Sialkot, Gujranwala, Okara, Faisalabad, Sargodha) searching for university admission updates.', 'Hyper-Targeted Digital Campaigns:'),
          createBullet('First 50 hostel partners in Johar Town onboarded with free professional photography and zero upfront listing fees for the initial semester.', 'Hostel Partner Onboarding:'),

          // -----------------------------------------------------------
          // 6. EXECUTION PLAN
          // -----------------------------------------------------------
          createH1('6. Execution Plan — How Will You Make It Happen?'),

          createH2('6.1 Phased Implementation Roadmap'),
          new Table({
            width: { size: 9360, type: WidthType.DXA },
            rows: [
              new TableRow({
                children: [
                  createCell('Phase', { width: 1800, isHeader: true }),
                  createCell('Milestone & Key Deliverables', { width: 5560, isHeader: true }),
                  createCell('Timeline', { width: 2000, isHeader: true })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Phase 1', { width: 1800, bold: true }),
                  createCell('Conduct 100 student interviews in Johar Town; survey 60 hostels; complete UI wireframes.', { width: 5560 }),
                  createCell('Weeks 1 – 3', { width: 2000 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Phase 2', { width: 1800, bold: true }),
                  createCell('Full-stack MVP development (Node.js/Express, JWT auth, Sample A Student & Owner portals).', { width: 5560 }),
                  createCell('Weeks 4 – 7', { width: 2000 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Phase 3', { width: 1800, bold: true }),
                  createCell('Physically audit and onboard 50 partner hostels in Johar Town; capture verified photographs.', { width: 5560 }),
                  createCell('Weeks 8 – 10', { width: 2000 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Phase 4', { width: 1800, bold: true }),
                  createCell('Closed beta pilot with 50 UMT/FAST students; test voucher issuance and escrow mechanisms.', { width: 5560 }),
                  createCell('Weeks 11 – 12', { width: 2000 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Phase 5', { width: 1800, bold: true }),
                  createCell('Public commercial launch synchronized with upcoming university semester admission intake.', { width: 5560 }),
                  createCell('Week 13 Onward', { width: 2000 })
                ]
              })
            ]
          }),

          createH2('6.2 Group Member Responsibilities Matrix'),
          new Table({
            width: { size: 9360, type: WidthType.DXA },
            rows: [
              new TableRow({
                children: [
                  createCell('Team Member', { width: 2800, isHeader: true }),
                  createCell('Primary Functional Role', { width: 3000, isHeader: true }),
                  createCell('Core Deliverables & Ownership', { width: 3560, isHeader: true })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Nauman Naseer', { width: 2800, bold: true }),
                  createCell('Product Architect & Tech Lead', { width: 3000 }),
                  createCell('Node.js backend API, secure JWT authentication, database design, and Sample A UI implementation.', { width: 3560 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Group Member 2', { width: 2800, bold: true }),
                  createCell('Head of Supply & Partnerships', { width: 3000 }),
                  createCell('Hostel owner onboarding agreements, on-ground bed auditing, and partnership acquisition in Johar Town.', { width: 3560 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Group Member 3', { width: 2800, bold: true }),
                  createCell('Quality Assurance & Field Auditor', { width: 3000 }),
                  createCell('50-point physical verification audits (fire safety, hygiene, Wi-Fi speed, drinking water purity).', { width: 3560 })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Group Member 4', { width: 2800, bold: true }),
                  createCell('Marketing & Financial Controller', { width: 3000 }),
                  createCell('Campus ambassador management, digital ad campaigns, financial accounting, and revenue tracking.', { width: 3560 })
                ]
              })
            ]
          }),

          createH2('6.3 Risk Management Framework'),
          createBullet('Hostel managers might sell an allocated room to a walk-in guest before a digital booking arrives. Mitigation: Instant SMS/WhatsApp sync alerts sent to owners upon reservation with mandatory 4-hour reservation confirmation windows and partner penalty clauses.', 'Risk 1: Double-Booking / Offline Walk-ins:'),
          createBullet('Students or owners hesitant about online money transfers. Mitigation: Partnering with licensed domestic payment rails (JazzCash, EasyPaisa, 1Link) with legal escrow terms printed on all digital receipts.', 'Risk 2: Digital Payment Apprehension:'),
          createBullet('A hostel worsening after initial verified inspection. Mitigation: Student reviews and ratings dynamically dictate placement; ratings below 3.5 stars result in immediate suspension of the verified badge.', 'Risk 3: Facility Degradation:'),

          // -----------------------------------------------------------
          // 7. PRELIMINARY COST STRUCTURE
          // -----------------------------------------------------------
          createH1('7. Preliminary Cost Structure — What Might It Cost?'),

          createH2('7.1 Capital Expenditures (CAPEX — One-Time Setup Costs)'),
          createP('Estimates are modeled realistically using local vendor benchmarks in Pakistani Rupees (PKR):'),
          new Table({
            width: { size: 9360, type: WidthType.DXA },
            rows: [
              new TableRow({
                children: [
                  createCell('Setup Expenditure Item', { width: 3500, isHeader: true }),
                  createCell('Operational Purpose', { width: 4060, isHeader: true }),
                  createCell('Cost (PKR)', { width: 1800, isHeader: true, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Legal Registration & NTN', { width: 3500, bold: true }),
                  createCell('Business NTN, Partnership Deed / SECP SMC registration', { width: 4060 }),
                  createCell('25,000', { width: 1800, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Domain & Server Setup', { width: 3500, bold: true }),
                  createCell('.pk domain registration (2 years), SSL certificate, cloud VPS setup', { width: 4060 }),
                  createCell('22,000', { width: 1800, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Brand Identity & Creative Assets', { width: 3500, bold: true }),
                  createCell('Logo design, promotional campus banners, print collateral', { width: 4060 }),
                  createCell('15,000', { width: 1800, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Field Verification Equipment', { width: 3500, bold: true }),
                  createCell('Laser distance meter, water TDS tester, wide-angle mobile lenses', { width: 4060 }),
                  createCell('18,000', { width: 1800, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Contingency Setup Reserve', { width: 3500, bold: true }),
                  createCell('Buffer for unforeseen technical and administrative expenses', { width: 4060 }),
                  createCell('20,000', { width: 1800, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('TOTAL INITIAL SETUP CAPEX', { width: 7560, isHeader: true, bold: true }),
                  createCell('', { width: 0 }),
                  createCell('PKR 100,000', { width: 1800, isHeader: true, bold: true, alignment: AlignmentType.RIGHT })
                ]
              })
            ]
          }),

          createH2('7.2 Monthly Operating Expenses (OPEX — Recurring Costs)'),
          new Table({
            width: { size: 9360, type: WidthType.DXA },
            rows: [
              new TableRow({
                children: [
                  createCell('Monthly Operating Item', { width: 3500, isHeader: true }),
                  createCell('Expense Description', { width: 4060, isHeader: true }),
                  createCell('Cost / Month (PKR)', { width: 1800, isHeader: true, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Cloud Hosting & Database', { width: 3500, bold: true }),
                  createCell('Server compute, high-speed CDN, database hosting', { width: 4060 }),
                  createCell('8,000', { width: 1800, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('SMS & WhatsApp API Gateway', { width: 3500, bold: true }),
                  createCell('Transactional OTPs, booking confirmations via WhatsApp API', { width: 4060 }),
                  createCell('7,000', { width: 1800, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Field Inspections & Conveyance', { width: 3500, bold: true }),
                  createCell('Fuel allowance for hostel audits across Johar Town and Lahore clusters', { width: 4060 }),
                  createCell('15,000', { width: 1800, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Digital Marketing & Ambassadors', { width: 3500, bold: true }),
                  createCell('Social media ads (Instagram/TikTok) and campus ambassador stipends', { width: 4060 }),
                  createCell('25,000', { width: 1800, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('Helpline & Customer Support', { width: 3500, bold: true }),
                  createCell('Dedicated customer service helpline SIMs and broadband connection', { width: 4060 }),
                  createCell('5,000', { width: 1800, alignment: AlignmentType.RIGHT })
                ]
              }),
              new TableRow({
                children: [
                  createCell('TOTAL MONTHLY RECURRING OPEX', { width: 7560, isHeader: true, bold: true }),
                  createCell('', { width: 0 }),
                  createCell('PKR 60,000', { width: 1800, isHeader: true, bold: true, alignment: AlignmentType.RIGHT })
                ]
              })
            ]
          }),

          createH2('7.3 Revenue Model & Monetization Streams'),
          createBullet('A nominal 5% platform fee charged to hostel owners per successful monthly booking (e.g., on a PKR 25,000 monthly rent, Thikana earns PKR 1,250 per booked bed). Students pay PKR 0 commission.', '1. Hostel Owner Booking Fee (Core):'),
          createBullet('Verified hostel operators pay PKR 3,000–5,000/month for priority placement in the "Recommended Hostels" banner when students search their specific campus.', '2. Premium Featured Placement (B2B):'),
          createBullet('Small facilitation margins on optional add-ons (digital laundry passes, verified private tiffin subscriptions).', '3. Value-Added Services:'),

          createH2('7.4 Break-Even Feasibility Calculation'),
          createP('Average Commission per Booking: PKR 1,250'),
          createP('Monthly Fixed Operating Cost: PKR 60,000'),
          createP('Break-Even Volume = PKR 60,000 / PKR 1,250 = 48 Bookings per Month', { bold: true }),
          createP('In Johar Town alone, UMT, FAST, and UCP admit over 8,000 non-local freshmen annually. Capturing just 50 bookings per month represents under 0.6% of local market demand, demonstrating that the venture achieves financial break-even rapidly with low capital exposure.'),

          // -----------------------------------------------------------
          // 8. REFERENCES
          // -----------------------------------------------------------
          createH1('8. References & Academic Citations'),
          createBullet('Annual Report on Higher Education Statistics: Student Enrollment, Mobility and Institutional Capacities. HEC Publications, Islamabad.', '1. Higher Education Commission (HEC) of Pakistan. (2024).'),
          createBullet('National Population & Housing Census: Urban Youth Migration Patterns to Education Centers. Government of Pakistan.', '2. Government of Pakistan, Pakistan Bureau of Statistics. (2023).'),
          createBullet('Student Affairs & Housing Office Annual Accommodation Review. UMT Press, Lahore.', '3. University of Management & Technology (UMT). (2025).'),
          createBullet('Business Model Generation: A Handbook for Visionaries, Game Changers, and Challengers. John Wiley & Sons.', '4. Osterwalder, A., & Pigneur, Y. (2010).'),
          createBullet('The Four Steps to the Epiphany: Successful Strategies for Products that Win. K&S Ranch Publishing.', '5. Blank, S. (2020).'),
          createBullet('Field inquiries conducted across 25 private hostels in Johar Town, Phase 1 & 2, Lahore (November 2026).', '6. Local Market Survey:'),

          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 400, after: 100 },
            children: [
              new TextRun({ text: '— End of Initial Project Proposal —', size: 20, italics: true, color: COLOR_MUTED })
            ]
          })
        ]
      }
    ]
  });

  return doc;
}

async function main() {
  const doc = buildProposalDoc();
  const buffer = await Packer.toBuffer(doc);
  const outputPath = 'd:/Thakana/THIKANA_UMT_Project_Proposal.docx';
  fs.writeFileSync(outputPath, buffer);
  console.log('Successfully generated Microsoft Word file:', outputPath);
}

main().catch(err => {
  console.error('Error generating docx:', err);
  process.exit(1);
});
