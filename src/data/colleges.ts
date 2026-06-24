// @ts-nocheck
/* PursueU — college dataset + formatters ...*/
/* PursueU — college dataset + formatters (shared business logic)
 * Figures are representative public-domain facts (NIRF / placement reports,
 * rounded). Reviews are illustrative. No production DB was provided.
 */


export const L = 100000;        // 1 Lakh
export const CR = 10000000;     // 1 Crore

/* ---- Indian-format money helpers ---- */
export function rupeeShort(n) {
  if (n == null) return "—";
  if (n >= CR) return "₹" + trim(n / CR) + " Cr";
  if (n >= L) return "₹" + trim(n / L) + " L";
  if (n >= 1000) return "₹" + trim(n / 1000) + "K";
  return "₹" + n;
}
export function lpa(n) {
  if (n == null) return "—";
  return "₹" + trim(n / L) + " LPA";
}
function trim(x) {
  const r = Math.round(x * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}
export function num(n) {
  return n == null ? "—" : n.toLocaleString("en-IN");
}

export const STATES = ["Delhi", "Maharashtra", "Tamil Nadu", "Karnataka", "Telangana", "Uttar Pradesh", "Rajasthan", "West Bengal"];
export const TYPES = ["IIT", "NIT", "IIIT", "Private", "Government", "Medical"];
export const COURSES = ["Computer Science", "Electronics", "Mechanical", "Civil", "Electrical", "MBBS", "Data Science", "AI & ML"];
export const EXAMS = ["JEE Advanced", "JEE Main", "KCET", "COMEDK", "NEET", "BITSAT", "VITEEE"];

function review(author, role, year, rating, text) {
  return { author, role, year, rating, text };
}

export const COLLEGES = [
  {
    id: "iit-bombay", name: "IIT Bombay", short: "IITB",
    city: "Mumbai", state: "Maharashtra", type: "IIT", est: 1958,
    nirf: 3, rating: 4.8, reviews: 2140, placementRate: 88,
    feesYear: 2.3 * L, feesTotal: 9.2 * L, avgPkg: 21.8 * L, highPkg: 1.68 * CR,
    featured: true, exams: ["JEE Advanced"],
    tags: ["Institute of National Importance", "Public", "Top 5 NIRF"],
    about: "Established in 1958, IIT Bombay is among India's most prestigious engineering institutions, known for its powerhouse computer science program, vibrant startup culture, and a 550-acre lakeside campus in Powai.",
    campus: "550 acres", students: 11000, faculty: 720, accreditation: "NAAC A++ · NBA",
    recruiters: ["Google", "Microsoft", "Apple", "Goldman Sachs", "McKinsey", "Uber", "Qualcomm", "Jane Street", "Tower Research", "BCG"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 9.2 * L, seats: 130 },
      { name: "B.Tech Electrical Engineering", dur: "4 yr", fees: 9.2 * L, seats: 110 },
      { name: "B.Tech Mechanical Engineering", dur: "4 yr", fees: 9.2 * L, seats: 120 },
      { name: "B.Tech Aerospace Engineering", dur: "4 yr", fees: 9.2 * L, seats: 50 },
      { name: "B.Tech Chemical Engineering", dur: "4 yr", fees: 9.2 * L, seats: 90 },
    ],
    reviewList: [
      review("Aarav S.", "CSE · Batch of 2024", 2024, 5, "The peer group is unreal — you learn as much from classmates as from professors. Placements for CS are the best in the country."),
      review("Priya M.", "Mechanical · Batch of 2023", 2023, 4, "Academics are rigorous and the campus life is incredible. Core branches need you to be proactive about internships."),
      review("Rohan K.", "Electrical · Batch of 2025", 2025, 5, "Research opportunities from year one if you seek them out. The startup ecosystem (SINE) is a real advantage."),
    ],
  },
  {
    id: "iit-delhi", name: "IIT Delhi", short: "IITD",
    city: "New Delhi", state: "Delhi", type: "IIT", est: 1961,
    nirf: 2, rating: 4.8, reviews: 1980, placementRate: 81,
    feesYear: 2.5 * L, feesTotal: 10 * L, avgPkg: 20 * L, highPkg: 2.05 * CR,
    featured: true, exams: ["JEE Advanced"],
    tags: ["Institute of National Importance", "Public", "Top 5 NIRF"],
    about: "IIT Delhi, established in 1961 in Hauz Khas, is consistently ranked #2 in engineering by NIRF. Its central Delhi location drives the strongest consulting and finance recruiting among the IITs.",
    campus: "325 acres", students: 11500, faculty: 680, accreditation: "NAAC A++ · NBA",
    recruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs", "BCG", "McKinsey", "Bain & Company", "Barclays", "Nvidia", "DE Shaw"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 10 * L, seats: 120 },
      { name: "B.Tech Mathematics & Computing", dur: "4 yr", fees: 10 * L, seats: 60 },
      { name: "B.Tech Electrical Engineering", dur: "4 yr", fees: 10 * L, seats: 100 },
      { name: "B.Tech Mechanical Engineering", dur: "4 yr", fees: 10 * L, seats: 100 },
      { name: "B.Tech Chemical Engineering", dur: "4 yr", fees: 10 * L, seats: 80 },
    ],
    reviewList: [
      review("Ananya R.", "M&C · Batch of 2024", 2024, 5, "Highest consulting placement rate among IITs — McKinsey, BCG and Bain recruit aggressively. Delhi location is a huge plus."),
      review("Karan V.", "CSE · Batch of 2023", 2023, 5, "Strong alumni network in finance and policy. The coursework is demanding but worth it."),
      review("Sneha T.", "Chemical · Batch of 2025", 2025, 4, "Great professors and facilities. Core placements are improving every year."),
    ],
  },
  {
    id: "iit-madras", name: "IIT Madras", short: "IITM",
    city: "Chennai", state: "Tamil Nadu", type: "IIT", est: 1959,
    nirf: 1, rating: 4.9, reviews: 2310, placementRate: 90,
    feesYear: 2 * L, feesTotal: 8 * L, avgPkg: 19.6 * L, highPkg: 1.31 * CR,
    featured: true, exams: ["JEE Advanced"],
    tags: ["Institute of National Importance", "Public", "#1 NIRF Overall"],
    about: "Ranked #1 overall by NIRF for several consecutive years, IIT Madras sits on a 617-acre forested campus and leads India in research output, deep-tech incubation, and its pioneering online BSc degree.",
    campus: "617 acres", students: 10000, faculty: 650, accreditation: "NAAC A++ · NBA",
    recruiters: ["Microsoft", "Google", "Texas Instruments", "Qualcomm", "Intel", "Goldman Sachs", "Flipkart", "Zoho", "Nvidia", "Samsung"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 8 * L, seats: 90 },
      { name: "B.Tech Electrical Engineering", dur: "4 yr", fees: 8 * L, seats: 100 },
      { name: "B.Tech Engineering Physics", dur: "4 yr", fees: 8 * L, seats: 45 },
      { name: "B.Tech Aerospace Engineering", dur: "4 yr", fees: 8 * L, seats: 50 },
      { name: "Dual Degree Data Science", dur: "5 yr", fees: 10 * L, seats: 40 },
    ],
    reviewList: [
      review("Vikram N.", "EE · Batch of 2024", 2024, 5, "The research culture is the best in India. Shaastra and Saarang make campus life unforgettable."),
      review("Divya P.", "Aerospace · Batch of 2023", 2023, 5, "Incredible deep-tech ecosystem — many of my friends joined IITM-incubated startups. Faculty genuinely care."),
      review("Arjun L.", "CSE · Batch of 2025", 2025, 4, "Chennai weather aside, this is the most academically intense and rewarding place I could have chosen."),
    ],
  },
  {
    id: "iit-kanpur", name: "IIT Kanpur", short: "IITK",
    city: "Kanpur", state: "Uttar Pradesh", type: "IIT", est: 1959,
    nirf: 4, rating: 4.7, reviews: 1640, placementRate: 79,
    feesYear: 2.2 * L, feesTotal: 8.8 * L, avgPkg: 18.5 * L, highPkg: 1.2 * CR,
    featured: false, exams: ["JEE Advanced"],
    tags: ["Institute of National Importance", "Public"],
    about: "IIT Kanpur pioneered computer science education in India and is renowned for its rigorous academics, strong aerospace and electrical programs, and one of the largest residential campuses among the IITs.",
    campus: "1055 acres", students: 9000, faculty: 540, accreditation: "NAAC A++ · NBA",
    recruiters: ["Microsoft", "Google", "Amazon", "Intel", "Adobe", "Sprinklr", "Qualcomm", "Tower Research", "Wells Fargo", "Samsung"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 8.8 * L, seats: 110 },
      { name: "B.Tech Electrical Engineering", dur: "4 yr", fees: 8.8 * L, seats: 100 },
      { name: "B.Tech Aerospace Engineering", dur: "4 yr", fees: 8.8 * L, seats: 55 },
      { name: "B.Tech Mechanical Engineering", dur: "4 yr", fees: 8.8 * L, seats: 100 },
      { name: "B.Tech Materials Science", dur: "4 yr", fees: 8.8 * L, seats: 50 },
    ],
    reviewList: [
      review("Ishaan G.", "CSE · Batch of 2024", 2024, 5, "The academic foundation here is second to none. Profs push you hard and it pays off in placements."),
      review("Meera D.", "Aero · Batch of 2023", 2023, 4, "Beautiful huge campus and strong tech societies. Kanpur city is a bit isolated but campus has everything."),
    ],
  },
  {
    id: "nit-trichy", name: "NIT Tiruchirappalli", short: "NITT",
    city: "Tiruchirappalli", state: "Tamil Nadu", type: "NIT", est: 1964,
    nirf: 9, rating: 4.6, reviews: 1420, placementRate: 85,
    feesYear: 1.6 * L, feesTotal: 6.4 * L, avgPkg: 14.2 * L, highPkg: 62 * L,
    featured: true, exams: ["JEE Main"],
    tags: ["Institute of National Importance", "Public", "#1 NIT"],
    about: "NIT Trichy is consistently the top-ranked NIT in India, with placement outcomes that rival the older IITs and an exceptionally strong alumni network across product and consulting roles.",
    campus: "800 acres", students: 9500, faculty: 430, accreditation: "NAAC A++ · NBA",
    recruiters: ["Microsoft", "Amazon", "Goldman Sachs", "Qualcomm", "Cisco", "Oracle", "PayPal", "Texas Instruments", "Zoho", "Walmart"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 6.4 * L, seats: 110 },
      { name: "B.Tech Electronics & Comm.", dur: "4 yr", fees: 6.4 * L, seats: 105 },
      { name: "B.Tech Electrical Engineering", dur: "4 yr", fees: 6.4 * L, seats: 95 },
      { name: "B.Tech Mechanical Engineering", dur: "4 yr", fees: 6.4 * L, seats: 100 },
      { name: "B.Tech Production Engineering", dur: "4 yr", fees: 6.4 * L, seats: 60 },
    ],
    reviewList: [
      review("Sai Kiran", "ECE · Batch of 2024", 2024, 5, "Best NIT for placements, full stop. CS and ECE see crores in offers. Festember and Pragyan are legendary."),
      review("Lakshmi V.", "CSE · Batch of 2023", 2023, 5, "The culture of seniors helping juniors with prep is amazing. Genuinely felt like IIT-level outcomes at NIT fees."),
      review("Naveen R.", "Mechanical · Batch of 2025", 2025, 4, "Core branches require effort but the campus, clubs and alumni support are top class."),
    ],
  },
  {
    id: "nit-surathkal", name: "NIT Karnataka, Surathkal", short: "NITK",
    city: "Mangaluru", state: "Karnataka", type: "NIT", est: 1960,
    nirf: 17, rating: 4.5, reviews: 1180, placementRate: 82,
    feesYear: 1.6 * L, feesTotal: 6.4 * L, avgPkg: 13.5 * L, highPkg: 52 * L,
    featured: false, exams: ["JEE Main"],
    tags: ["Institute of National Importance", "Public", "Beachside campus"],
    about: "NIT Karnataka sits on a beachfront campus on the Arabian Sea coast and is one of India's most sought-after NITs, with strong placements and a thriving coding and quant culture.",
    campus: "295 acres", students: 8500, faculty: 380, accreditation: "NAAC A++ · NBA",
    recruiters: ["Amazon", "Microsoft", "Goldman Sachs", "JPMorgan", "Cisco", "Oracle", "Samsung", "Nutanix", "Sprinklr", "Walmart"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 6.4 * L, seats: 110 },
      { name: "B.Tech Information Technology", dur: "4 yr", fees: 6.4 * L, seats: 100 },
      { name: "B.Tech Electronics & Comm.", dur: "4 yr", fees: 6.4 * L, seats: 100 },
      { name: "B.Tech Mechanical Engineering", dur: "4 yr", fees: 6.4 * L, seats: 90 },
      { name: "B.Tech Civil Engineering", dur: "4 yr", fees: 6.4 * L, seats: 90 },
    ],
    reviewList: [
      review("Tejas H.", "CSE · Batch of 2024", 2024, 5, "A beach on campus and great placements — hard to beat. The quant and SDE prep culture is strong."),
      review("Pooja S.", "IT · Batch of 2023", 2023, 4, "Beautiful location, solid academics. Some hostels are old but the vibe more than makes up for it."),
    ],
  },
  {
    id: "bits-pilani", name: "BITS Pilani", short: "BITS",
    city: "Pilani", state: "Rajasthan", type: "Private", est: 1964,
    nirf: 20, rating: 4.6, reviews: 1560, placementRate: 86,
    feesYear: 5.4 * L, feesTotal: 21.6 * L, avgPkg: 18 * L, highPkg: 60 * L,
    featured: true, exams: ["BITSAT"],
    tags: ["Deemed University", "Private", "Flexible curriculum"],
    about: "BITS Pilani is India's premier private technical university, famous for its no-attendance policy, flexible dual-degree curriculum, the Practice School internship model, and an entrepreneurial alumni base.",
    campus: "328 acres", students: 4500, faculty: 320, accreditation: "NAAC A · UGC",
    recruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs", "Uber", "Atlassian", "Sprinklr", "Salesforce", "Visa", "Texas Instruments"],
    courses: [
      { name: "B.E. Computer Science", dur: "4 yr", fees: 21.6 * L, seats: 200 },
      { name: "B.E. Electronics & Comm.", dur: "4 yr", fees: 21.6 * L, seats: 180 },
      { name: "B.E. Electrical & Electronics", dur: "4 yr", fees: 21.6 * L, seats: 160 },
      { name: "M.Sc. Economics (Dual)", dur: "5 yr", fees: 24 * L, seats: 60 },
      { name: "B.E. Mechanical Engineering", dur: "4 yr", fees: 21.6 * L, seats: 150 },
    ],
    reviewList: [
      review("Aditya J.", "CSE · Batch of 2024", 2024, 5, "The freedom here builds real maturity — no attendance, pick your own path. Practice School lands you a 6-month industry internship."),
      review("Riya K.", "ENI · Batch of 2023", 2023, 4, "Worth the fees if you're self-driven. Alumni network in startups and product is phenomenal."),
      review("Sahil M.", "Eco (Dual) · Batch of 2025", 2025, 4, "Flexible curriculum let me switch into a finance career. Campus is remote but self-contained."),
    ],
  },
  {
    id: "iiit-hyderabad", name: "IIIT Hyderabad", short: "IIITH",
    city: "Hyderabad", state: "Telangana", type: "IIIT", est: 1998,
    nirf: 47, rating: 4.7, reviews: 980, placementRate: 92,
    feesYear: 3.5 * L, feesTotal: 14 * L, avgPkg: 25 * L, highPkg: 80 * L,
    featured: true, exams: ["JEE Main"],
    tags: ["Deemed University", "Public-private", "Research-first"],
    about: "IIIT Hyderabad is a research-led institute with a small cohort and an outsized reputation in CS, AI and systems. Its placement averages routinely rival the top IITs despite a fraction of the intake.",
    campus: "66 acres", students: 2500, faculty: 180, accreditation: "NAAC A · UGC",
    recruiters: ["Google", "Microsoft", "Apple", "Nvidia", "Adobe", "Uber", "DE Shaw", "Databricks", "Sprinklr", "Qualcomm"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 14 * L, seats: 180 },
      { name: "B.Tech CS + AI (Hons)", dur: "4 yr", fees: 14 * L, seats: 60 },
      { name: "B.Tech Electronics & Comm.", dur: "4 yr", fees: 14 * L, seats: 60 },
      { name: "Dual Degree CS + MS Research", dur: "5 yr", fees: 17 * L, seats: 120 },
      { name: "B.Tech CS + Computational Linguistics", dur: "4 yr", fees: 14 * L, seats: 40 },
    ],
    reviewList: [
      review("Nikhil A.", "CSE · Batch of 2024", 2024, 5, "If you want research + top placements, this is the place. The dual degree gives you a publication before you graduate."),
      review("Shreya B.", "CSD · Batch of 2023", 2023, 5, "Small batch means you actually know your professors. Best AI/ML curriculum in the country."),
    ],
  },
  {
    id: "vit-vellore", name: "VIT Vellore", short: "VIT",
    city: "Vellore", state: "Tamil Nadu", type: "Private", est: 1984,
    nirf: 11, rating: 4.2, reviews: 3200, placementRate: 80,
    feesYear: 1.98 * L, feesTotal: 7.9 * L, avgPkg: 8.5 * L, highPkg: 1.02 * CR,
    featured: false, exams: ["VITEEE"],
    tags: ["Deemed University", "Private", "Large intake"],
    about: "VIT Vellore is one of India's largest private engineering universities, known for its modern infrastructure, flexible FFCS course-registration system, and a high volume of mass-recruiter placements.",
    campus: "350 acres", students: 35000, faculty: 1500, accreditation: "NAAC A++ · UGC",
    recruiters: ["Amazon", "Microsoft", "PayPal", "Cognizant", "TCS", "Deloitte", "Accenture", "Wipro", "Infosys", "Cisco"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 7.9 * L, seats: 1200 },
      { name: "B.Tech CSE (AI & ML)", dur: "4 yr", fees: 8.6 * L, seats: 600 },
      { name: "B.Tech Electronics & Comm.", dur: "4 yr", fees: 7.9 * L, seats: 480 },
      { name: "B.Tech Mechanical Engineering", dur: "4 yr", fees: 7.9 * L, seats: 360 },
      { name: "B.Tech Information Technology", dur: "4 yr", fees: 7.9 * L, seats: 420 },
    ],
    reviewList: [
      review("Harsh P.", "CSE · Batch of 2024", 2024, 4, "FFCS lets you design your own timetable — huge plus. Placements are volume-driven so your CGPA and prep matter a lot."),
      review("Tanvi R.", "AI/ML · Batch of 2023", 2023, 4, "Great infrastructure and clubs. The top recruiters come for the high-CGPA crowd, so stay focused."),
      review("Mohit S.", "ECE · Batch of 2025", 2025, 3, "Solid for the fees. Large batch size means you have to be proactive to stand out."),
    ],
  },
  {
    id: "rvce-bengaluru", name: "RV College of Engineering", short: "RVCE",
    city: "Bengaluru", state: "Karnataka", type: "Private", est: 1963,
    nirf: 99, rating: 4.4, reviews: 1340, placementRate: 84,
    feesYear: 2.1 * L, feesTotal: 8.4 * L, avgPkg: 9.8 * L, highPkg: 52 * L,
    featured: false, exams: ["KCET", "COMEDK"],
    tags: ["Autonomous", "Private", "Bengaluru tech hub"],
    about: "RVCE is one of Karnataka's most respected autonomous engineering colleges, with a prime Bengaluru location that gives students direct access to the country's largest startup and product-tech ecosystem.",
    campus: "53 acres", students: 6000, faculty: 400, accreditation: "NAAC A+ · NBA",
    recruiters: ["Amazon", "Cisco", "Goldman Sachs", "Texas Instruments", "Bosch", "Wells Fargo", "Juniper", "Mercedes-Benz R&D", "Walmart", "Intel"],
    courses: [
      { name: "B.E. Computer Science", dur: "4 yr", fees: 8.4 * L, seats: 240 },
      { name: "B.E. Information Science", dur: "4 yr", fees: 8.4 * L, seats: 180 },
      { name: "B.E. Electronics & Comm.", dur: "4 yr", fees: 8.4 * L, seats: 180 },
      { name: "B.E. AI & Machine Learning", dur: "4 yr", fees: 8.9 * L, seats: 120 },
      { name: "B.E. Mechanical Engineering", dur: "4 yr", fees: 8.4 * L, seats: 120 },
    ],
    reviewList: [
      review("Kavya N.", "CSE · Batch of 2024", 2024, 5, "Being in Bengaluru is a cheat code — internships and product company drives are everywhere. Strong alumni in Big Tech."),
      review("Deepak R.", "ECE · Batch of 2023", 2023, 4, "Good balance of academics and placements. COMEDK and KCET both feed into it, so the cohort is competitive."),
    ],
  },
  {
    id: "pes-bengaluru", name: "PES University", short: "PES",
    city: "Bengaluru", state: "Karnataka", type: "Private", est: 1972,
    nirf: 101, rating: 4.3, reviews: 1490, placementRate: 81,
    feesYear: 4 * L, feesTotal: 16 * L, avgPkg: 9.2 * L, highPkg: 55 * L,
    featured: false, exams: ["KCET", "COMEDK"],
    tags: ["Private University", "Bengaluru tech hub"],
    about: "PES University in south Bengaluru is known for its strong computer science program, an active developer and research culture, and recruiters who specifically target its CS and ECE cohorts.",
    campus: "29 acres", students: 12000, faculty: 600, accreditation: "NAAC A · UGC",
    recruiters: ["Google", "Amazon", "Microsoft", "Cisco", "PhonePe", "Walmart", "Nutanix", "Intuit", "Arista", "Goldman Sachs"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 16 * L, seats: 720 },
      { name: "B.Tech CSE (AI & ML)", dur: "4 yr", fees: 17 * L, seats: 240 },
      { name: "B.Tech Electronics & Comm.", dur: "4 yr", fees: 16 * L, seats: 240 },
      { name: "B.Tech Electrical & Electronics", dur: "4 yr", fees: 16 * L, seats: 120 },
      { name: "B.Tech Mechanical Engineering", dur: "4 yr", fees: 16 * L, seats: 120 },
    ],
    reviewList: [
      review("Anika G.", "CSE · Batch of 2024", 2024, 4, "CS placements are genuinely strong for a private university. PESU I/O and the dev culture set it apart."),
      review("Varun M.", "AI/ML · Batch of 2023", 2023, 4, "Bengaluru location plus a focused CS curriculum. Fees are on the higher side but outcomes justify it."),
    ],
  },
  {
    id: "dtu-delhi", name: "Delhi Technological University", short: "DTU",
    city: "New Delhi", state: "Delhi", type: "Government", est: 1941,
    nirf: 36, rating: 4.4, reviews: 1720, placementRate: 83,
    feesYear: 1.9 * L, feesTotal: 7.6 * L, avgPkg: 12.5 * L, highPkg: 88 * L,
    featured: false, exams: ["JEE Main"],
    tags: ["State University", "Government", "Delhi NCR"],
    about: "Formerly Delhi College of Engineering, DTU is a leading state government university whose CS and software branches see placement outcomes close to the older NITs, helped by its prime Delhi location.",
    campus: "164 acres", students: 9000, faculty: 450, accreditation: "NAAC A+ · NBA",
    recruiters: ["Google", "Amazon", "Microsoft", "Samsung", "Adobe", "Sprinklr", "Goldman Sachs", "Paytm", "Optum", "American Express"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 7.6 * L, seats: 240 },
      { name: "B.Tech Software Engineering", dur: "4 yr", fees: 7.6 * L, seats: 120 },
      { name: "B.Tech Information Technology", dur: "4 yr", fees: 7.6 * L, seats: 180 },
      { name: "B.Tech Electronics & Comm.", dur: "4 yr", fees: 7.6 * L, seats: 180 },
      { name: "B.Tech Mechanical Engineering", dur: "4 yr", fees: 7.6 * L, seats: 120 },
    ],
    reviewList: [
      review("Yash B.", "CSE · Batch of 2024", 2024, 4, "Excellent value — government fees with Delhi placements. The CS and SE branches are the ones to target."),
      review("Nisha K.", "IT · Batch of 2023", 2023, 4, "Strong coding culture and great alumni in Big Tech. Infrastructure is improving steadily."),
    ],
  },
  {
    id: "aiims-delhi", name: "AIIMS New Delhi", short: "AIIMS",
    city: "New Delhi", state: "Delhi", type: "Medical", est: 1956,
    nirf: 1, rating: 4.9, reviews: 1260, placementRate: null,
    feesYear: 6 * 1000, feesTotal: 30000, avgPkg: null, highPkg: null,
    featured: false, exams: ["NEET"],
    tags: ["Institute of National Importance", "#1 Medical NIRF"],
    about: "AIIMS New Delhi is India's foremost medical institution, ranked #1 in medical by NIRF every year. Admission via NEET-UG is the most competitive in the country, with nominal fees and unmatched clinical exposure.",
    campus: "200 acres", students: 3000, faculty: 800, accreditation: "NMC · Institute of National Importance",
    recruiters: ["AIIMS Residency", "Top hospital networks", "Global fellowships"],
    courses: [
      { name: "MBBS", dur: "5.5 yr", fees: 30000, seats: 125 },
      { name: "B.Sc Nursing (Hons)", dur: "4 yr", fees: 24000, seats: 60 },
      { name: "MD / MS (PG)", dur: "3 yr", fees: 18000, seats: 850 },
      { name: "B.Sc Paramedical", dur: "3 yr", fees: 18000, seats: 80 },
    ],
    reviewList: [
      review("Dr. AISwarya", "MBBS · Batch of 2024", 2024, 5, "The clinical exposure is unparalleled — you see cases here you'd never see elsewhere. Nominal fees, world-class faculty."),
      review("Rahul D.", "MBBS · Batch of 2023", 2023, 5, "The most competitive seat in India for a reason. Research and residency opportunities are extraordinary."),
    ],
  },
  {
    id: "manipal-mit", name: "Manipal Institute of Technology", short: "MIT Manipal",
    city: "Manipal", state: "Karnataka", type: "Private", est: 1957,
    nirf: 56, rating: 4.3, reviews: 2080, placementRate: 78,
    feesYear: 4.2 * L, feesTotal: 16.8 * L, avgPkg: 8.8 * L, highPkg: 50 * L,
    featured: false, exams: ["MET"],
    tags: ["Deemed University", "Private", "University town"],
    about: "Manipal Institute of Technology anchors the iconic university town of Manipal. It offers a broad range of engineering branches, modern campus life, and a strong international exchange and placement program.",
    campus: "600 acres", students: 28000, faculty: 1200, accreditation: "NAAC A++ · UGC",
    recruiters: ["Microsoft", "Amazon", "Cisco", "Oracle", "Bosch", "L&T", "Deloitte", "Schneider Electric", "Juniper", "Walmart"],
    courses: [
      { name: "B.Tech Computer Science", dur: "4 yr", fees: 16.8 * L, seats: 540 },
      { name: "B.Tech CSE (Data Science)", dur: "4 yr", fees: 17.6 * L, seats: 240 },
      { name: "B.Tech Electronics & Comm.", dur: "4 yr", fees: 16.8 * L, seats: 300 },
      { name: "B.Tech Mechanical Engineering", dur: "4 yr", fees: 16.8 * L, seats: 240 },
      { name: "B.Tech Information Technology", dur: "4 yr", fees: 16.8 * L, seats: 240 },
    ],
    reviewList: [
      review("Sanya T.", "CSE · Batch of 2024", 2024, 4, "Manipal as a town is built around students — the campus life is unmatched. Placements are good if you stay in the top half."),
      review("Aryan V.", "ECE · Batch of 2023", 2023, 4, "Great exposure, international tie-ups and clubs. On the pricier side but the experience is worth it."),
    ],
  },
];

export function findCollege(id) {
  return COLLEGES.find((c) => c.id === id) || null;
}
