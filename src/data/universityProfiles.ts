export type UniversityProfile = {
  id: string;
  name: string;
  shortName: string;
  established: number;
  type: string;
  city: string;
  province: string;
  address: string;
  website: string;
  phone: string;
  email: string;
  vc: string;
  hecRank: string;
  rating: number;
  totalReviews: number;
  accreditation: string;
  stats: { programs: number; faculty: number; students: number; researchPapers: number; alumni: number };
  rankings: Record<string, string>;
  about: string;
  vision: string;
  mission: string;
  achievements: string[];
  notableAlumni: { name: string; role: string; year: string }[];
  schools: { name: string; programs: { name: string; duration: string; credits: number }[] }[];
  admissions: {
    status: string;
    deadline: string;
    entryTest: string;
    meritHistory: { year: string; aggregate: string }[];
    documents: string[];
    feeStructure: Record<string, string>;
    scholarships: { name: string; type: string; coverage: string }[];
  };
  campusLife: {
    hostel: {
      boys: { capacity: number; fee: string; amenities: string[] };
      girls: { capacity: number; fee: string; amenities: string[] };
    };
    transport: string;
    dining: string[];
    sports: string[];
    societies: string[];
    events: { name: string; description: string }[];
  };
  research: {
    centers: { name: string; focus: string }[];
    stats: { totalPublications: number; hIndex: string; internationalCollaborations: number };
  };
  reviews: { author: string; program: string; year: string; rating: number; text: string; pros: string; cons: string }[];
};

export const universityProfiles: Record<string, UniversityProfile> = {
  lums: {
    id: "lums",
    name: "Lahore University of Management Sciences",
    shortName: "LUMS",
    established: 1985,
    type: "Private",
    city: "Lahore",
    province: "Punjab",
    address: "DHA, Lahore Cantt. 54792, Lahore, Pakistan",
    website: "https://lums.edu.pk",
    phone: "+92-42-35608000",
    email: "admissions@lums.edu.pk",
    vc: "Dr. Arshad Ahmad",
    hecRank: "W1",
    rating: 4.8,
    totalReviews: 3200,
    accreditation: "HEC Recognized, AACSB Accredited (Business School)",
    stats: { programs: 45, faculty: 350, students: 5200, researchPapers: 8500, alumni: 18000 },
    rankings: { hec: "W1 — Excellent", qs: "#1 in Pakistan (QS Asia 2024)", times: "Top 500 Globally (THE 2024)" },
    about: "LUMS is Pakistan's premier institution of higher learning, consistently ranked as the #1 university in the country. Founded in 1985 by visionary sponsors from Pakistan's corporate sector, LUMS has grown into a world-class research university with five schools offering undergraduate, graduate, and doctoral programs. Known for rigorous academic standards, need-blind admissions, and vibrant campus life.",
    vision: "To be a world-class institution of higher learning that creates leaders in the pursuit of knowledge and its innovative application for societal advancement.",
    mission: "LUMS advances intellectual discovery, educates future leaders, and cultivates an engaged community committed to learning and serving the public good.",
    achievements: [
      "AACSB Accreditation — Only business school in Pakistan with this global gold standard",
      "Ranked #1 in Pakistan by QS World University Rankings for 5 consecutive years",
      "National Outreach Programme — 100% funded scholarships for talented underprivileged students",
      "Over 8,500 research publications across internationally recognized journals",
      "Partnerships with MIT, Stanford, Oxford, Cambridge, and 50+ global institutions",
      "Produced Rhodes Scholars, Fulbright Fellows, and McKinsey consultants",
    ],
    notableAlumni: [
      { name: "Mian Muhammad Mansha", role: "Chairman, MCB Bank & Nishat Group", year: "1990" },
      { name: "Faisal Mushtaq", role: "Founder, Roots School System", year: "1995" },
      { name: "Sana Mir", role: "Former Captain, Pakistan Women's Cricket Team", year: "2008" },
      { name: "Ali Moeen Nawazish", role: "World Record — 23 A's in A-Levels", year: "2009" },
      { name: "Shehryar Hydri", role: "Actor & Model", year: "2005" },
      { name: "Usman Mukhtar", role: "Filmmaker & Actor", year: "2007" },
    ],
    schools: [
      { name: "Suleman Dawood School of Business (SDSB)", programs: [
        { name: "BSc (Hons) Accounting & Finance", duration: "4 years", credits: 130 },
        { name: "BSc (Hons) Management Sciences", duration: "4 years", credits: 130 },
        { name: "MBA", duration: "2 years", credits: 66 },
        { name: "Executive MBA", duration: "2 years", credits: 54 },
        { name: "MS Finance", duration: "1.5 years", credits: 30 },
        { name: "PhD Management", duration: "4-5 years", credits: 48 },
      ]},
      { name: "Mushtaq Ahmad Gurmani School of Humanities & Social Sciences", programs: [
        { name: "BA (Hons) Economics", duration: "4 years", credits: 130 },
        { name: "BA (Hons) Political Science", duration: "4 years", credits: 130 },
        { name: "BA (Hons) Sociology & Anthropology", duration: "4 years", credits: 130 },
        { name: "BA (Hons) English", duration: "4 years", credits: 130 },
        { name: "MS Economics", duration: "2 years", credits: 30 },
        { name: "MS Development Studies", duration: "2 years", credits: 30 },
      ]},
      { name: "Syed Babar Ali School of Science & Engineering (SBASSE)", programs: [
        { name: "BS Computer Science", duration: "4 years", credits: 130 },
        { name: "BS Electrical Engineering", duration: "4 years", credits: 136 },
        { name: "BS Biology", duration: "4 years", credits: 130 },
        { name: "BS Chemistry", duration: "4 years", credits: 130 },
        { name: "BS Mathematics", duration: "4 years", credits: 130 },
        { name: "BS Physics", duration: "4 years", credits: 130 },
        { name: "MS Computer Science", duration: "2 years", credits: 30 },
        { name: "PhD Computer Science", duration: "4-5 years", credits: 48 },
      ]},
      { name: "Shaikh Ahmad Hassan School of Law (SAHSOL)", programs: [
        { name: "BA-LLB (Hons)", duration: "5 years", credits: 170 },
        { name: "LLM", duration: "1 year", credits: 30 },
      ]},
      { name: "School of Education (SOE)", programs: [
        { name: "MA Education Leadership", duration: "2 years", credits: 36 },
        { name: "MS Education", duration: "2 years", credits: 30 },
        { name: "PhD Education", duration: "4-5 years", credits: 48 },
      ]},
    ],
    admissions: {
      status: "OPEN", deadline: "March 31, 2026", entryTest: "LUMS SBAT / SAT",
      meritHistory: [{ year: "2025", aggregate: "82%+" }, { year: "2024", aggregate: "80%+" }, { year: "2023", aggregate: "78%+" }],
      documents: ["Matric/O-Level Certificate", "FSc/A-Level Certificate", "CNIC/B-Form", "Photographs (4)", "SAT/SBAT Score", "Recommendation Letters (2)", "Personal Statement", "Financial Aid Application"],
      feeStructure: { tuitionPerSemester: "PKR 350,000 — 480,000", hostel: "PKR 120,000 / semester", security: "PKR 20,000 (refundable)", registration: "PKR 15,000 (one-time)" },
      scholarships: [
        { name: "National Outreach Programme (NOP)", type: "Need-based", coverage: "100% Tuition + Hostel + Stipend" },
        { name: "LUMS Need-Based Financial Aid", type: "Need-based", coverage: "Up to 100% Tuition" },
        { name: "Merit Scholarship", type: "Merit-based", coverage: "25% - 100% Tuition" },
        { name: "Sports Scholarship", type: "Sports", coverage: "50% - 100% Tuition" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 800, fee: "PKR 120,000/sem", amenities: ["Wi-Fi", "Laundry", "Common Room", "Gym", "Study Lounges"] },
        girls: { capacity: 600, fee: "PKR 120,000/sem", amenities: ["Wi-Fi", "Laundry", "Common Room", "Kitchen", "Study Lounges"] },
      },
      transport: "Free shuttle service covering 15+ routes across Lahore",
      dining: ["Khoka (iconic café)", "PDC Café", "SDSB Café", "Pepsi Dining Centre", "Subway", "Food stalls"],
      sports: ["Olympic Swimming Pool", "Cricket Ground", "Football Field", "Tennis Courts", "Basketball Courts", "Indoor Gym", "Squash Courts"],
      societies: ["Drama Club", "Music Society", "Entrepreneurship Society", "Adventure Society", "Debating Society", "Community Service (LCSS)", "Photography Society", "Investment Society", "Women in STEM", "Film Society (Psifi)"],
      events: [
        { name: "LUMS Olympiad", description: "Pakistan's largest inter-school academic competition" },
        { name: "Raunaq", description: "Annual cultural festival with concerts" },
        { name: "TEDxLUMS", description: "Annual ideas conference" },
        { name: "Career Fair", description: "100+ companies recruit on campus" },
      ],
    },
    research: {
      centers: [
        { name: "LUMS Energy Institute (LEI)", focus: "Renewable energy & sustainability" },
        { name: "Centre for Water Informatics & Technology", focus: "Water resource management using AI/IoT" },
        { name: "National Centre for Big Data & Cloud Computing", focus: "AI, ML, Data Science" },
        { name: "Centre for Business & Society", focus: "Corporate governance, social impact" },
        { name: "Centre for Governance & Policy", focus: "Public policy research" },
      ],
      stats: { totalPublications: 8500, hIndex: "Multiple faculty H-index > 30", internationalCollaborations: 50 },
    },
    reviews: [
      { author: "Ahmad R.", program: "BS Computer Science", year: "2024", rating: 5, text: "LUMS completely transformed my career. The CS department is world-class with faculty from MIT and Stanford.", pros: "Academics, Faculty, Campus", cons: "Fee is high without scholarship" },
      { author: "Sara K.", program: "MBA", year: "2023", rating: 4.5, text: "The MBA program at SDSB is incredibly rigorous. The case-study approach and networking are unmatched.", pros: "Career placements, Network", cons: "Intense workload" },
      { author: "Bilal M.", program: "BA-LLB", year: "2024", rating: 5, text: "SAHSOL is the best law school in Pakistan. Moot court competitions give incredible practical experience.", pros: "Faculty, Practical training", cons: "Limited seats" },
      { author: "Fatima Z.", program: "BS Electrical Engineering", year: "2023", rating: 4, text: "SBASSE has excellent labs and research opportunities. Got to work on cutting-edge projects.", pros: "Research, Labs, Campus life", cons: "Challenging coursework" },
    ],
  },

  nust: {
    id: "nust",
    name: "National University of Sciences & Technology",
    shortName: "NUST",
    established: 1991,
    type: "Public",
    city: "Islamabad",
    province: "Islamabad",
    address: "H-12 Sector, Islamabad 44000, Pakistan",
    website: "https://nust.edu.pk",
    phone: "+92-51-90856000",
    email: "admissions@nust.edu.pk",
    vc: "Lt Gen (R) Engr. Javed Mahmood Bukhari",
    hecRank: "W1",
    rating: 4.7,
    totalReviews: 4100,
    accreditation: "HEC Recognized, PEC Accredited, ABET Equivalent",
    stats: { programs: 62, faculty: 800, students: 12000, researchPapers: 12000, alumni: 35000 },
    rankings: { hec: "W1 — Excellent", qs: "#2 in Pakistan (QS Asia 2024)", times: "Top 400 Globally (THE 2024)" },
    about: "NUST is Pakistan's leading STEM university, established by the Pakistan Army in 1991. Spread over a massive 700-acre campus in H-12 Islamabad, NUST houses multiple constituent colleges and schools. It's consistently ranked among the top engineering universities in Asia and is known for producing Pakistan's finest engineers, scientists, and tech entrepreneurs.",
    vision: "To emerge as a comprehensive, research-led university with global impact through innovation and technology.",
    mission: "To develop leaders in science, technology, and management who contribute to national development and global progress.",
    achievements: [
      "Ranked #2 in Pakistan and Top 400 globally by QS World University Rankings",
      "700-acre state-of-the-art campus — largest single-campus university in Pakistan",
      "NUST Technology Incubation Center — launched 100+ startups",
      "PEC Gold Medal recipients every year across all engineering disciplines",
      "Partnership with Chinese universities under CPEC for joint research programs",
      "National Science & Technology Park — Pakistan's first S&T park for innovation",
    ],
    notableAlumni: [
      { name: "Gen. Qamar Javed Bajwa", role: "Former Chief of Army Staff", year: "1980" },
      { name: "Aamir Atta", role: "CEO, National Incubation Center", year: "2005" },
      { name: "Osman Khalid Butt", role: "Actor & Director", year: "2009" },
      { name: "Maria Umar", role: "Founder, Women's Digital League", year: "2007" },
      { name: "Faizan Buzdar", role: "Tech Entrepreneur, Silicon Valley", year: "2010" },
    ],
    schools: [
      { name: "School of Electrical Engineering & Computer Science (SEECS)", programs: [
        { name: "BE Electrical Engineering", duration: "4 years", credits: 136 },
        { name: "BS Computer Science", duration: "4 years", credits: 130 },
        { name: "BS Information Technology", duration: "4 years", credits: 130 },
        { name: "MS Computer Science", duration: "2 years", credits: 30 },
        { name: "MS Electrical Engineering", duration: "2 years", credits: 30 },
        { name: "PhD Computer Science", duration: "4-5 years", credits: 48 },
      ]},
      { name: "School of Mechanical & Manufacturing Engineering (SMME)", programs: [
        { name: "BE Mechanical Engineering", duration: "4 years", credits: 136 },
        { name: "BE Mechatronics Engineering", duration: "4 years", credits: 136 },
        { name: "MS Mechanical Engineering", duration: "2 years", credits: 30 },
        { name: "PhD Mechanical Engineering", duration: "4-5 years", credits: 48 },
      ]},
      { name: "School of Civil & Environmental Engineering (SCEE)", programs: [
        { name: "BE Civil Engineering", duration: "4 years", credits: 136 },
        { name: "BE Environmental Engineering", duration: "4 years", credits: 136 },
        { name: "MS Civil Engineering", duration: "2 years", credits: 30 },
      ]},
      { name: "NUST Business School (NBS)", programs: [
        { name: "BBA", duration: "4 years", credits: 130 },
        { name: "MBA", duration: "2 years", credits: 66 },
        { name: "MS Project Management", duration: "2 years", credits: 30 },
      ]},
      { name: "School of Art, Design & Architecture (SADA)", programs: [
        { name: "B.Arch Architecture", duration: "5 years", credits: 170 },
        { name: "BDes Industrial Design", duration: "4 years", credits: 130 },
      ]},
      { name: "Atta-ur-Rahman School of Applied Biosciences (ASAB)", programs: [
        { name: "BS Bioinformatics", duration: "4 years", credits: 130 },
        { name: "BS Biotechnology", duration: "4 years", credits: 130 },
        { name: "MS Biotechnology", duration: "2 years", credits: 30 },
      ]},
    ],
    admissions: {
      status: "OPEN", deadline: "April 15, 2026", entryTest: "NUST Entry Test (NET)",
      meritHistory: [{ year: "2025", aggregate: "78%+" }, { year: "2024", aggregate: "76%+" }, { year: "2023", aggregate: "75%+" }],
      documents: ["Matric Certificate & Transcript", "FSc/A-Level Certificate", "CNIC/B-Form", "Photographs (4)", "NET Score Card", "Domicile Certificate", "Character Certificate"],
      feeStructure: { tuitionPerSemester: "PKR 150,000 — 250,000", hostel: "PKR 40,000 / semester", security: "PKR 15,000 (refundable)", registration: "PKR 10,000 (one-time)" },
      scholarships: [
        { name: "NUST Need-Based Scholarship", type: "Need-based", coverage: "Up to 100% Tuition" },
        { name: "NUST Merit Scholarship", type: "Merit-based", coverage: "25% - 75% Tuition" },
        { name: "PM Laptop Scheme", type: "Government", coverage: "Free Laptop" },
        { name: "PEEF Scholarship", type: "Need-based", coverage: "Full Tuition" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 3000, fee: "PKR 40,000/sem", amenities: ["Wi-Fi", "Laundry", "Mess Hall", "Common Room", "Study Hall"] },
        girls: { capacity: 1500, fee: "PKR 40,000/sem", amenities: ["Wi-Fi", "Laundry", "Mess Hall", "Common Room", "Kitchen"] },
      },
      transport: "University buses cover 20+ routes across Islamabad/Rawalpindi",
      dining: ["Main Mess", "SEECS Café", "NBS Café", "SADA Café", "Juice bars & food stalls"],
      sports: ["Cricket Ground", "Football Field", "Tennis Courts", "Basketball Courts", "Badminton Courts", "Swimming Pool", "Gym", "Table Tennis"],
      societies: ["IEEE NUST", "ACM NUST", "Google DSC", "NUST Entrepreneurship Club", "Debating Society", "Drama Club", "Adventure Club", "Community Service Club", "Photography Society", "Robotics Club"],
      events: [
        { name: "NUST Olympiad", description: "Inter-university academic & sports competition" },
        { name: "DEMO Day", description: "Annual startup showcase from incubation center" },
        { name: "TechFest", description: "Technology exhibition & hackathon" },
        { name: "Convocation", description: "Annual graduation ceremony" },
      ],
    },
    research: {
      centers: [
        { name: "National Science & Technology Park (NSTP)", focus: "Innovation, startups, tech transfer" },
        { name: "NUST Technology Incubation Center", focus: "Startup incubation & acceleration" },
        { name: "Research Centre for Modelling & Simulation", focus: "Computational modeling, simulation" },
        { name: "Institute of Environmental Sciences & Engineering", focus: "Climate, water, sustainability" },
        { name: "Centre for Advanced Mathematics & Physics", focus: "Theoretical physics, math research" },
      ],
      stats: { totalPublications: 12000, hIndex: "Multiple faculty H-index > 25", internationalCollaborations: 80 },
    },
    reviews: [
      { author: "Hassan A.", program: "BE Electrical Engineering", year: "2024", rating: 5, text: "NUST's engineering program is second to none. The NET is tough but worth it. Campus life on 700 acres is incredible.", pros: "Campus, Engineering labs, Job placement", cons: "Military-style discipline" },
      { author: "Ayesha S.", program: "BS Computer Science", year: "2024", rating: 4.5, text: "SEECS is amazing for CS. Google, Microsoft, and Amazon recruit directly from campus. Research opportunities are abundant.", pros: "Tech placements, Research, NSTP", cons: "Heavy course load" },
      { author: "Zain M.", program: "BBA", year: "2023", rating: 4, text: "NBS gave me a solid business foundation. The campus facilities are world-class but the business school is relatively newer.", pros: "Campus, Facilities, Network", cons: "Business school still growing" },
    ],
  },

  fast: {
    id: "fast",
    name: "FAST National University of Computer & Emerging Sciences",
    shortName: "FAST-NUCES",
    established: 2000,
    type: "Private",
    city: "Lahore / Islamabad / Karachi / Peshawar / Chiniot-Faisalabad",
    province: "Punjab",
    address: "Block-B, Faisal Town, Lahore (Main Campus)",
    website: "https://nu.edu.pk",
    phone: "+92-42-35169393",
    email: "admissions@nu.edu.pk",
    vc: "Dr. Aftab Ahmad Malik",
    hecRank: "W1",
    rating: 4.5,
    totalReviews: 2800,
    accreditation: "HEC Recognized, PEC Accredited",
    stats: { programs: 30, faculty: 500, students: 8000, researchPapers: 5000, alumni: 25000 },
    rankings: { hec: "W1 — Excellent", qs: "Top 5 in Pakistan for CS", times: "Ranked in Asia (THE 2024)" },
    about: "FAST-NUCES is Pakistan's premier computer science university, established by the FAST Foundation. With 5 campuses across Pakistan, it is synonymous with producing top-tier software engineers, AI researchers, and tech entrepreneurs. The university's rigorous CS curriculum is modeled after MIT and is considered the gold standard for computing education in Pakistan.",
    vision: "To be a globally recognized center of excellence in computing, emerging sciences, and technology-driven innovation.",
    mission: "To produce world-class computing professionals who drive technological innovation and contribute to Pakistan's knowledge economy.",
    achievements: [
      "#1 CS university in Pakistan — highest number of ACM-ICPC qualifiers",
      "Alumni working at Google, Meta, Amazon, Microsoft, and top Silicon Valley companies",
      "5 campuses across Pakistan ensuring nationwide access to quality CS education",
      "FAST alumni founded multiple unicorn-track startups in Pakistan's tech ecosystem",
      "Highest pass rate for international software certification exams",
      "Industry partnerships with IBM, Oracle, SAP, and Huawei",
    ],
    notableAlumni: [
      { name: "Nabeel Hyatt", role: "Venture Capitalist, Silicon Valley", year: "2002" },
      { name: "Ahmed Chinoy", role: "Oscar-winning Documentary Filmmaker", year: "2001" },
      { name: "Umar Saif", role: "Former Chairman, Punjab IT Board", year: "1998" },
      { name: "Amir Husain", role: "AI Entrepreneur, Author", year: "2000" },
    ],
    schools: [
      { name: "Department of Computer Science", programs: [
        { name: "BS Computer Science", duration: "4 years", credits: 130 },
        { name: "BS Artificial Intelligence", duration: "4 years", credits: 130 },
        { name: "BS Software Engineering", duration: "4 years", credits: 130 },
        { name: "BS Data Science", duration: "4 years", credits: 130 },
        { name: "MS Computer Science", duration: "2 years", credits: 30 },
        { name: "MS Data Science", duration: "2 years", credits: 30 },
        { name: "PhD Computer Science", duration: "4-5 years", credits: 48 },
      ]},
      { name: "Department of Electrical Engineering", programs: [
        { name: "BS Electrical Engineering", duration: "4 years", credits: 136 },
        { name: "MS Electrical Engineering", duration: "2 years", credits: 30 },
      ]},
      { name: "Department of Business Administration", programs: [
        { name: "BBA", duration: "4 years", credits: 130 },
        { name: "MBA", duration: "2 years", credits: 66 },
      ]},
    ],
    admissions: {
      status: "OPEN", deadline: "July 31, 2026", entryTest: "FAST Entry Test (NU Test)",
      meritHistory: [{ year: "2025", aggregate: "75%+" }, { year: "2024", aggregate: "73%+" }, { year: "2023", aggregate: "72%+" }],
      documents: ["Matric Certificate", "FSc/A-Level Certificate", "CNIC/B-Form", "Photographs (4)", "NU Test Score", "Domicile"],
      feeStructure: { tuitionPerSemester: "PKR 180,000 — 250,000", hostel: "PKR 50,000 / semester", security: "PKR 10,000 (refundable)", registration: "PKR 10,000 (one-time)" },
      scholarships: [
        { name: "FAST Merit Scholarship", type: "Merit-based", coverage: "25% - 100% Tuition" },
        { name: "FAST Need-Based Aid", type: "Need-based", coverage: "Up to 50% Tuition" },
        { name: "PEEF Scholarship", type: "Government", coverage: "Full Tuition" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 400, fee: "PKR 50,000/sem", amenities: ["Wi-Fi", "Laundry", "Common Room", "Study Hall"] },
        girls: { capacity: 200, fee: "PKR 50,000/sem", amenities: ["Wi-Fi", "Laundry", "Common Room", "Kitchen"] },
      },
      transport: "Point buses available on select routes",
      dining: ["Campus Café", "Food Court", "Juice Corner"],
      sports: ["Cricket Ground", "Football Field", "Basketball Court", "Table Tennis", "Gym"],
      societies: ["FAST Computing Society", "ACM Chapter", "Google DSC", "IEEE FAST", "Debating Society", "Drama Club", "Sports Society", "Entrepreneurship Cell"],
      events: [
        { name: "SOFTEC", description: "Pakistan's largest student-run IT competition" },
        { name: "NASCON", description: "National computing conference" },
        { name: "ProBattle", description: "Programming contest" },
        { name: "Career Fair", description: "Top tech companies recruit on campus" },
      ],
    },
    research: {
      centers: [
        { name: "Centre for AI & Deep Learning", focus: "Machine learning, NLP, computer vision" },
        { name: "Cybersecurity Research Lab", focus: "Information security, ethical hacking" },
        { name: "Data Science & Analytics Centre", focus: "Big data, analytics, visualization" },
        { name: "Software Engineering Research Group", focus: "Software quality, DevOps, testing" },
      ],
      stats: { totalPublications: 5000, hIndex: "Faculty H-index > 15 avg", internationalCollaborations: 30 },
    },
    reviews: [
      { author: "Ali K.", program: "BS Computer Science", year: "2024", rating: 5, text: "If you want to be a software engineer, FAST is THE place. The rigor is intense but it prepares you like no other.", pros: "CS curriculum, Industry jobs, Coding culture", cons: "High failure rate in courses" },
      { author: "Mehwish Z.", program: "BS AI", year: "2024", rating: 4.5, text: "The AI program is cutting-edge. Labs are well-equipped and faculty includes PhDs from top global universities.", pros: "AI focus, Research, Faculty", cons: "Limited campus life" },
      { author: "Fahad S.", program: "BS Software Engineering", year: "2023", rating: 4, text: "Great program but be ready to work hard. The coding culture here is unmatched.", pros: "Programming skills, Job readiness", cons: "Stressful exams" },
    ],
  },

  iba: {
    id: "iba",
    name: "Institute of Business Administration",
    shortName: "IBA Karachi",
    established: 1955,
    type: "Public",
    city: "Karachi",
    province: "Sindh",
    address: "University Road, Karachi 75270, Pakistan",
    website: "https://iba.edu.pk",
    phone: "+92-21-38104700",
    email: "admissions@iba.edu.pk",
    vc: "Dr. S Akbar Zaidi",
    hecRank: "W1",
    rating: 4.6,
    totalReviews: 1800,
    accreditation: "HEC Recognized, AACSB Candidate",
    stats: { programs: 25, faculty: 200, students: 4000, researchPapers: 3500, alumni: 20000 },
    rankings: { hec: "W1 — Excellent", qs: "Top 3 in Pakistan for Business", times: "Ranked in Asia (THE 2024)" },
    about: "IBA Karachi is the oldest business school in Asia outside Japan, established in 1955 with technical assistance from the Wharton School, University of Pennsylvania. It is Pakistan's most prestigious institution for business education and has expanded into Computer Science, Social Sciences, and Economics. IBA is known for its merit-based admissions, outstanding alumni network, and world-class faculty.",
    vision: "To be a world-class institution that develops ethical business leaders and innovators for Pakistan and beyond.",
    mission: "To provide quality education through rigorous academic programs that produce leaders equipped to meet the challenges of a dynamic global environment.",
    achievements: [
      "Oldest business school in Asia outside Japan — established 1955 with Wharton School assistance",
      "IBA alumni hold CEO/CFO positions at most major Pakistani companies",
      "Center of Excellence for Business Education — recognized by HEC as a model institution",
      "IBA Entrepreneurship Center — launched 200+ startups through incubation",
      "Strategic partnerships with Wharton, London Business School, and HEC Paris",
      "100% job placement rate for MBA graduates",
    ],
    notableAlumni: [
      { name: "Shaukat Aziz", role: "Former Prime Minister of Pakistan", year: "1967" },
      { name: "Murtaza Hashwani", role: "CEO, Hashoo Group & PC Hotels", year: "1990" },
      { name: "Sadia Khan", role: "CEO, Engro Corporation", year: "1995" },
      { name: "Imran Ahmad Khan", role: "Secretary General, ICC", year: "1985" },
    ],
    schools: [
      { name: "School of Business Studies (SBS)", programs: [
        { name: "BBA", duration: "4 years", credits: 130 },
        { name: "BS Accounting & Finance", duration: "4 years", credits: 130 },
        { name: "MBA", duration: "2 years", credits: 66 },
        { name: "Executive MBA", duration: "2 years", credits: 54 },
        { name: "MS Finance", duration: "1.5 years", credits: 30 },
        { name: "PhD Business Administration", duration: "4-5 years", credits: 48 },
      ]},
      { name: "School of Computer Science", programs: [
        { name: "BS Computer Science", duration: "4 years", credits: 130 },
        { name: "MS Computer Science", duration: "2 years", credits: 30 },
      ]},
      { name: "School of Economics & Social Sciences", programs: [
        { name: "BS Economics", duration: "4 years", credits: 130 },
        { name: "BS Social Sciences", duration: "4 years", credits: 130 },
        { name: "MS Economics", duration: "2 years", credits: 30 },
      ]},
      { name: "School of Mathematics & Natural Sciences", programs: [
        { name: "BS Mathematics", duration: "4 years", credits: 130 },
      ]},
    ],
    admissions: {
      status: "OPEN", deadline: "May 15, 2026", entryTest: "IBA Entry Test",
      meritHistory: [{ year: "2025", aggregate: "80%+" }, { year: "2024", aggregate: "78%+" }, { year: "2023", aggregate: "76%+" }],
      documents: ["Matric Certificate", "FSc/A-Level Certificate", "CNIC/B-Form", "Photographs (4)", "IBA Test Score", "Domicile"],
      feeStructure: { tuitionPerSemester: "PKR 180,000 — 300,000", hostel: "PKR 60,000 / semester", security: "PKR 15,000 (refundable)", registration: "PKR 12,000 (one-time)" },
      scholarships: [
        { name: "IBA Need-Based Scholarship", type: "Need-based", coverage: "Up to 100% Tuition" },
        { name: "IBA Merit Scholarship", type: "Merit-based", coverage: "25% - 75% Tuition" },
        { name: "Ehsaas Scholarship", type: "Government", coverage: "Full Tuition + Stipend" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 500, fee: "PKR 60,000/sem", amenities: ["Wi-Fi", "Laundry", "Mess", "Common Room", "Gym"] },
        girls: { capacity: 300, fee: "PKR 60,000/sem", amenities: ["Wi-Fi", "Laundry", "Mess", "Common Room", "Kitchen"] },
      },
      transport: "University buses cover major routes in Karachi",
      dining: ["IBA Main Café", "Tabba Building Café", "Aman Centre Food Court", "Juice Bar"],
      sports: ["Cricket Ground", "Football Field", "Basketball Court", "Tennis Court", "Gym", "Table Tennis"],
      societies: ["IBA Entrepreneurship Society", "Finance Society", "Debating Society", "Drama Club", "Music Society", "Community Service Society", "Marketing Society", "Tech Society"],
      events: [
        { name: "IBA Concours", description: "Annual inter-university business competition" },
        { name: "TEDxIBA", description: "Annual ideas conference" },
        { name: "Career Fair", description: "Top companies recruit on campus" },
        { name: "IBA Leadership Conference", description: "National leadership summit" },
      ],
    },
    research: {
      centers: [
        { name: "Centre for Entrepreneurial Development", focus: "Startup incubation, innovation" },
        { name: "Centre for Excellence in Islamic Finance", focus: "Islamic banking, Shariah compliance" },
        { name: "Social Enterprise Development Centre", focus: "Social entrepreneurship, NGO management" },
        { name: "Centre for Business & Economic Research", focus: "Economic policy, market analysis" },
      ],
      stats: { totalPublications: 3500, hIndex: "Faculty H-index > 15 avg", internationalCollaborations: 25 },
    },
    reviews: [
      { author: "Zara A.", program: "BBA", year: "2024", rating: 5, text: "IBA is THE business school of Pakistan. The alumni network opens doors everywhere. Getting in is hard but totally worth it.", pros: "Prestige, Alumni network, Placements", cons: "High competition, Limited campus space" },
      { author: "Omar H.", program: "BS Computer Science", year: "2024", rating: 4, text: "CS at IBA is underrated. Small batch size means personalized attention. Career services are excellent.", pros: "Small class size, Career support", cons: "Not as recognized for CS as FAST" },
      { author: "Nadia K.", program: "MBA", year: "2023", rating: 5, text: "IBA MBA changed my life. Went from a mid-level manager to a director in 2 years.", pros: "Career growth, Network, Faculty", cons: "Karachi traffic to campus" },
    ],
  },

  giki: {
    id: "giki",
    name: "Ghulam Ishaq Khan Institute of Engineering Sciences & Technology",
    shortName: "GIKI",
    established: 1993,
    type: "Private",
    city: "Topi, Swabi",
    province: "KPK",
    address: "Topi, District Swabi, KPK, Pakistan",
    website: "https://giki.edu.pk",
    phone: "+92-938-271858",
    email: "admissions@giki.edu.pk",
    vc: "Prof. Dr. Fazal Ahmad Khalid",
    hecRank: "W1",
    rating: 4.6,
    totalReviews: 1200,
    accreditation: "HEC Recognized, PEC Accredited, ABET Substantial Equivalent",
    stats: { programs: 15, faculty: 150, students: 2800, researchPapers: 3000, alumni: 8000 },
    rankings: { hec: "W1 — Excellent", qs: "Top 5 in Pakistan for Engineering", times: "Ranked in Asia" },
    about: "GIKI is an elite residential engineering institute named after Pakistan's former president. Located in Topi, KPK, it offers a secluded, focused academic environment with world-class labs and faculty. GIKI graduates are highly sought after by top engineering firms and tech companies globally. The residential campus ensures 24/7 immersion in academics and campus life.",
    vision: "To be internationally recognized as a center of excellence in engineering, science, and technology education and research.",
    mission: "To produce well-rounded engineers and scientists who are creative problem-solvers and ethical leaders.",
    achievements: [
      "Top 5 engineering university in Pakistan consistently",
      "100% residential campus ensuring immersive learning",
      "GIKI alumni at NASA, Google, Boeing, and leading global firms",
      "State-of-the-art labs funded by international partnerships",
      "Highest per-capita research output among private engineering universities",
    ],
    notableAlumni: [
      { name: "Asad Umar", role: "Former Finance Minister of Pakistan", year: "1995" },
      { name: "Ammar Jaffri", role: "Cybersecurity Expert", year: "2000" },
      { name: "Saad Hamid", role: "Tech Evangelist & Startup Mentor", year: "2005" },
    ],
    schools: [
      { name: "Faculty of Engineering Sciences", programs: [
        { name: "BE Computer Science & Engineering", duration: "4 years", credits: 136 },
        { name: "BE Electrical Engineering", duration: "4 years", credits: 136 },
        { name: "BE Mechanical Engineering", duration: "4 years", credits: 136 },
        { name: "BE Engineering Sciences", duration: "4 years", credits: 136 },
        { name: "MS Computer Engineering", duration: "2 years", credits: 30 },
        { name: "MS Electrical Engineering", duration: "2 years", credits: 30 },
        { name: "PhD Engineering", duration: "4-5 years", credits: 48 },
      ]},
      { name: "Faculty of Management Sciences", programs: [
        { name: "BS Management Sciences", duration: "4 years", credits: 130 },
        { name: "MBA", duration: "2 years", credits: 66 },
      ]},
    ],
    admissions: {
      status: "OPEN", deadline: "August 31, 2026", entryTest: "GIKI Admission Test / SAT",
      meritHistory: [{ year: "2025", aggregate: "80%+" }, { year: "2024", aggregate: "78%+" }, { year: "2023", aggregate: "77%+" }],
      documents: ["Matric Certificate", "FSc/A-Level Certificate", "CNIC/B-Form", "Photographs", "GIKI Test/SAT Score"],
      feeStructure: { tuitionPerSemester: "PKR 350,000 — 450,000", hostel: "PKR 80,000 / semester (mandatory)", security: "PKR 20,000 (refundable)", registration: "PKR 15,000" },
      scholarships: [
        { name: "GIKI Merit Scholarship", type: "Merit-based", coverage: "25% - 100% Tuition" },
        { name: "GIKI Need-Based Aid", type: "Need-based", coverage: "Up to 75% Tuition" },
        { name: "HEC Scholarship", type: "Government", coverage: "Full Tuition" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 2000, fee: "PKR 80,000/sem", amenities: ["Wi-Fi", "Laundry", "Mess", "Common Room", "Gym", "TV Lounge"] },
        girls: { capacity: 500, fee: "PKR 80,000/sem", amenities: ["Wi-Fi", "Laundry", "Mess", "Common Room", "Kitchen"] },
      },
      transport: "Campus shuttles to nearby cities on weekends",
      dining: ["Main Mess (3 meals/day)", "Khoka (campus café)", "Pizza Point", "Juice bars"],
      sports: ["Cricket Ground", "Football Field", "Tennis Courts", "Squash Courts", "Swimming Pool", "Gym", "Basketball Court"],
      societies: ["IEEE GIKI", "ACM GIKI", "Debating Society", "Drama Club", "Music Club", "Adventure Club", "Photography Society", "Community Service"],
      events: [
        { name: "Olympiad", description: "Annual inter-university competition" },
        { name: "Open House", description: "Industry visits and project exhibitions" },
        { name: "Cultural Night", description: "Annual cultural festival" },
      ],
    },
    research: {
      centers: [
        { name: "Centre for Advanced Studies in Engineering", focus: "Advanced materials, nano-tech" },
        { name: "Energy Systems Lab", focus: "Renewable energy, smart grids" },
        { name: "Artificial Intelligence Lab", focus: "AI, robotics, automation" },
      ],
      stats: { totalPublications: 3000, hIndex: "Faculty H-index > 12 avg", internationalCollaborations: 20 },
    },
    reviews: [
      { author: "Hamza T.", program: "BE Computer Science", year: "2024", rating: 5, text: "GIKI's residential campus creates bonds for life. The engineering rigor is intense but the experience is unforgettable.", pros: "Campus brotherhood, Engineering excellence", cons: "Remote location" },
      { author: "Saba N.", program: "BE Electrical Engineering", year: "2023", rating: 4.5, text: "World-class labs and hands-on learning. Being residential means you're always surrounded by brilliant minds.", pros: "Labs, Residential life, Faculty", cons: "Far from major cities" },
    ],
  },

  comsats: {
    id: "comsats",
    name: "COMSATS University Islamabad",
    shortName: "COMSATS",
    established: 1998,
    type: "Public",
    city: "Islamabad / Lahore / Abbottabad / Wah / Sahiwal / Attock / Vehari",
    province: "Islamabad",
    address: "Park Road, Tarlai Kalan, Islamabad 45550, Pakistan",
    website: "https://www.comsats.edu.pk",
    phone: "+92-51-9247000",
    email: "admissions@comsats.edu.pk",
    vc: "Prof. Dr. Sajid Qamar",
    hecRank: "W1",
    rating: 4.3,
    totalReviews: 3600,
    accreditation: "HEC Recognized, PEC Accredited",
    stats: { programs: 80, faculty: 1200, students: 35000, researchPapers: 15000, alumni: 60000 },
    rankings: { hec: "W1 — Excellent", qs: "Top 10 in Pakistan", times: "Top 800 Globally (THE 2024)" },
    about: "COMSATS University Islamabad is one of Pakistan's largest public-sector universities with 7 campuses across the country. Known for providing quality education at affordable fees, COMSATS has become a gateway for middle-class Pakistani students to access top-tier education in CS, Telecom, Business, and Sciences. Its research output consistently ranks among the highest in Pakistan.",
    vision: "To be a globally competitive university producing socially responsible graduates who are agents of change.",
    mission: "To provide quality education and conduct cutting-edge research that addresses societal challenges.",
    achievements: [
      "7 campuses across Pakistan — largest reach among public universities",
      "Highest research output per faculty member among Pakistani universities",
      "Affordable fees making quality education accessible to all",
      "Over 15,000 research publications in international journals",
      "Strategic partnerships with universities in China, Turkey, and Europe",
    ],
    notableAlumni: [
      { name: "Dr. Atta-ur-Rahman", role: "Former HEC Chairman (associated)", year: "2000" },
      { name: "Ali Zafar (honorary)", role: "Singer, Actor, Artist", year: "2005" },
      { name: "Hundreds of tech professionals", role: "Working in Pakistan's IT industry", year: "Various" },
    ],
    schools: [
      { name: "Department of Computer Science", programs: [
        { name: "BS Computer Science", duration: "4 years", credits: 130 },
        { name: "BS Software Engineering", duration: "4 years", credits: 130 },
        { name: "MS Computer Science", duration: "2 years", credits: 30 },
        { name: "PhD Computer Science", duration: "4-5 years", credits: 48 },
      ]},
      { name: "Department of Electrical & Computer Engineering", programs: [
        { name: "BS Electrical Engineering", duration: "4 years", credits: 136 },
        { name: "BS Telecom Engineering", duration: "4 years", credits: 136 },
        { name: "MS Electrical Engineering", duration: "2 years", credits: 30 },
      ]},
      { name: "Department of Management Sciences", programs: [
        { name: "BBA", duration: "4 years", credits: 130 },
        { name: "MBA", duration: "2 years", credits: 66 },
        { name: "MS Management Sciences", duration: "2 years", credits: 30 },
      ]},
      { name: "Department of Pharmacy", programs: [
        { name: "Pharm D", duration: "5 years", credits: 170 },
        { name: "MS Pharmacy", duration: "2 years", credits: 30 },
      ]},
      { name: "Department of Mathematics", programs: [
        { name: "BS Mathematics", duration: "4 years", credits: 130 },
        { name: "MS Mathematics", duration: "2 years", credits: 30 },
      ]},
    ],
    admissions: {
      status: "OPEN", deadline: "September 30, 2026", entryTest: "NTS / COMSATS Entry Test",
      meritHistory: [{ year: "2025", aggregate: "65%+" }, { year: "2024", aggregate: "63%+" }, { year: "2023", aggregate: "62%+" }],
      documents: ["Matric Certificate", "FSc/A-Level Certificate", "CNIC/B-Form", "Photographs", "NTS Score"],
      feeStructure: { tuitionPerSemester: "PKR 60,000 — 120,000", hostel: "PKR 25,000 / semester", security: "PKR 10,000 (refundable)", registration: "PKR 5,000" },
      scholarships: [
        { name: "COMSATS Merit Scholarship", type: "Merit-based", coverage: "25% - 100% Tuition" },
        { name: "COMSATS Need-Based Aid", type: "Need-based", coverage: "Up to 100% Tuition" },
        { name: "Ehsaas Scholarship", type: "Government", coverage: "Full Tuition + Stipend" },
        { name: "PM Laptop Scheme", type: "Government", coverage: "Free Laptop" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 1500, fee: "PKR 25,000/sem", amenities: ["Wi-Fi", "Mess", "Common Room", "Study Hall"] },
        girls: { capacity: 800, fee: "PKR 25,000/sem", amenities: ["Wi-Fi", "Mess", "Common Room", "Kitchen"] },
      },
      transport: "University buses cover major routes in Islamabad/Rawalpindi",
      dining: ["Main Cafeteria", "CUI Café", "Food Court", "Juice Corner"],
      sports: ["Cricket Ground", "Football Field", "Volleyball Court", "Basketball Court", "Table Tennis", "Gym"],
      societies: ["IEEE COMSATS", "ACM Chapter", "Google DSC", "Debating Society", "Literary Society", "Sports Society", "Community Service", "Entrepreneurship Club"],
      events: [
        { name: "TechFest", description: "Annual technology festival" },
        { name: "COMSATS Olympiad", description: "Inter-campus competition" },
        { name: "Career Fair", description: "Industry recruitment drive" },
      ],
    },
    research: {
      centers: [
        { name: "Interdisciplinary Research Centre in Biomedical Materials", focus: "Biomedical engineering" },
        { name: "Centre for Policy Studies", focus: "Public policy, governance" },
        { name: "Centre for Advanced Studies in Telecom", focus: "5G, IoT, telecom networks" },
      ],
      stats: { totalPublications: 15000, hIndex: "Faculty H-index > 10 avg", internationalCollaborations: 40 },
    },
    reviews: [
      { author: "Usman R.", program: "BS Computer Science", year: "2024", rating: 4.5, text: "COMSATS gives you the best value for money in Pakistan. Quality CS education at affordable fees.", pros: "Affordable, Good faculty, Research", cons: "Some campuses better than others" },
      { author: "Hira M.", program: "Pharm D", year: "2023", rating: 4, text: "Pharmacy program is well-structured. Labs are good and the faculty is experienced.", pros: "Fees, Faculty, Labs", cons: "Limited campus activities" },
    ],
  },

  aku: {
    id: "aku",
    name: "Aga Khan University",
    shortName: "AKU",
    established: 1983,
    type: "Private",
    city: "Karachi",
    province: "Sindh",
    address: "Stadium Road, Karachi 74800, Pakistan",
    website: "https://www.aku.edu",
    phone: "+92-21-34930051",
    email: "admissions@aku.edu",
    vc: "Dr. Sulaiman Shahabuddin",
    hecRank: "W1",
    rating: 4.9,
    totalReviews: 1500,
    accreditation: "HEC Recognized, PMDC Recognized, International Accreditations",
    stats: { programs: 20, faculty: 400, students: 2500, researchPapers: 10000, alumni: 12000 },
    rankings: { hec: "W1 — Excellent", qs: "Top 3 in Pakistan for Medicine", times: "Top 300 Globally for Clinical Medicine" },
    about: "Aga Khan University is an international university with campuses in Pakistan, East Africa, and the UK. Its Medical College in Karachi is widely regarded as the best in Pakistan, producing world-class physicians and researchers. AKU is known for its hospital (AKUH), which is the gold standard for healthcare in Pakistan, and its rigorous research-oriented education.",
    vision: "To be a premier international university committed to improving the quality of life through discovery and dissemination of knowledge.",
    mission: "To educate, research, and provide healthcare that improves the quality of human life, particularly in the developing world.",
    achievements: [
      "Aga Khan University Hospital — #1 hospital in Pakistan",
      "Top 300 globally for Clinical Medicine (THE World Rankings)",
      "Highest per-capita research output in Pakistan",
      "International campuses in Kenya, Tanzania, and UK",
      "PMDC Gold Medal recipients every year",
      "Pioneered community health programs across Pakistan",
    ],
    notableAlumni: [
      { name: "Dr. Adib Rizvi", role: "Pioneer of Kidney Transplant in Pakistan", year: "1990" },
      { name: "Dr. Zulfiqar Bhutta", role: "World-renowned Pediatrics Researcher", year: "1985" },
      { name: "Thousands of doctors", role: "Serving in hospitals across Pakistan and globally", year: "Various" },
    ],
    schools: [
      { name: "Medical College", programs: [
        { name: "MBBS", duration: "5 years", credits: 240 },
        { name: "Postgraduate Medical Education", duration: "4 years", credits: 0 },
        { name: "PhD Biomedical Sciences", duration: "4-5 years", credits: 48 },
      ]},
      { name: "School of Nursing & Midwifery", programs: [
        { name: "BScN", duration: "4 years", credits: 130 },
        { name: "MScN", duration: "2 years", credits: 30 },
        { name: "Post-RN BScN", duration: "2 years", credits: 66 },
      ]},
      { name: "Institute for Educational Development", programs: [
        { name: "MEd", duration: "2 years", credits: 36 },
        { name: "PhD Education", duration: "4-5 years", credits: 48 },
      ]},
    ],
    admissions: {
      status: "OPEN", deadline: "November 30, 2026", entryTest: "AKU Entry Test / MDCAT",
      meritHistory: [{ year: "2025", aggregate: "90%+" }, { year: "2024", aggregate: "88%+" }, { year: "2023", aggregate: "87%+" }],
      documents: ["Matric Certificate", "FSc Pre-Medical Certificate", "CNIC/B-Form", "Photographs", "AKU Test Score", "MDCAT Score"],
      feeStructure: { tuitionPerYear: "PKR 800,000 — 1,200,000", hostel: "PKR 200,000 / year", security: "PKR 30,000 (refundable)", registration: "PKR 25,000" },
      scholarships: [
        { name: "AKU Full Scholarship", type: "Need-based", coverage: "100% Tuition + Hostel + Stipend" },
        { name: "AKU Partial Aid", type: "Need-based", coverage: "25% - 75% Tuition" },
        { name: "Merit Excellence Award", type: "Merit-based", coverage: "50% Tuition" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 400, fee: "PKR 200,000/yr", amenities: ["Wi-Fi", "Laundry", "Mess", "Common Room", "Library Access"] },
        girls: { capacity: 300, fee: "PKR 200,000/yr", amenities: ["Wi-Fi", "Laundry", "Mess", "Common Room", "Kitchen"] },
      },
      transport: "University shuttle within Karachi",
      dining: ["AKUH Cafeteria", "Student Lounge Café", "Juice Bar"],
      sports: ["Cricket Ground", "Tennis Court", "Gym", "Indoor Sports"],
      societies: ["Medical Students Society", "Community Health Initiative", "Debating Club", "Research Society", "Music Club"],
      events: [
        { name: "AKU Health Mela", description: "Annual public health awareness event" },
        { name: "Research Day", description: "Student & faculty research presentations" },
        { name: "White Coat Ceremony", description: "Inauguration of medical students" },
      ],
    },
    research: {
      centers: [
        { name: "Centre of Excellence in Women & Child Health", focus: "Maternal, neonatal, child health" },
        { name: "Brain & Mind Institute", focus: "Neuroscience, mental health research" },
        { name: "Centre for Regenerative Medicine", focus: "Stem cell, tissue engineering" },
        { name: "Institute of Human Development", focus: "Early childhood development" },
      ],
      stats: { totalPublications: 10000, hIndex: "Multiple faculty H-index > 40", internationalCollaborations: 100 },
    },
    reviews: [
      { author: "Dr. Ayesha N.", program: "MBBS", year: "2024", rating: 5, text: "AKU is the Harvard of Pakistan for medicine. Clinical training at AKUH is unparalleled. Worth every rupee.", pros: "Clinical training, Hospital, Research", cons: "Extremely competitive, High fees" },
      { author: "Fatima R.", program: "BScN", year: "2023", rating: 4.5, text: "Nursing program at AKU opens doors globally. The training is rigorous and the hospital exposure is incredible.", pros: "Global recognition, Hospital training", cons: "Intense schedule" },
    ],
  },

  pieas: {
    id: "pieas",
    name: "Pakistan Institute of Engineering & Applied Sciences",
    shortName: "PIEAS",
    established: 1967,
    type: "Public",
    city: "Islamabad",
    province: "Islamabad",
    address: "Nilore, Islamabad 45650, Pakistan",
    website: "https://pieas.edu.pk",
    phone: "+92-51-2207381",
    email: "admissions@pieas.edu.pk",
    vc: "Dr. Nasir Majid Mirza",
    hecRank: "W1",
    rating: 4.7,
    totalReviews: 900,
    accreditation: "HEC Recognized, PEC Accredited, IAEA Affiliated",
    stats: { programs: 18, faculty: 120, students: 1200, researchPapers: 4000, alumni: 5000 },
    rankings: { hec: "W1 — Excellent", qs: "Top 5 in Pakistan for Engineering", times: "Recognized for Nuclear Sciences" },
    about: "PIEAS is Pakistan's most elite and selective engineering institution, operating under the Pakistan Atomic Energy Commission (PAEC). With extremely low tuition and one of the hardest entry tests in the country, PIEAS produces Pakistan's top nuclear engineers, physicists, and computer scientists. The tiny batch sizes ensure personalized education of the highest caliber.",
    vision: "To be a center of excellence in engineering, science, and technology for Pakistan's strategic programs and national development.",
    mission: "To produce highly skilled engineers and scientists capable of contributing to Pakistan's nuclear and technological advancement.",
    achievements: [
      "Pakistan's most selective university — acceptance rate under 5%",
      "Virtually free education — fully funded by Pakistan Atomic Energy Commission",
      "Graduates lead Pakistan's nuclear program and strategic technology",
      "Highest starting salary average among Pakistani universities",
      "Faculty with PhDs from MIT, Stanford, Cambridge, and other top institutions",
    ],
    notableAlumni: [
      { name: "Dr. Abdul Qadeer Khan (associated)", role: "Father of Pakistan's Nuclear Program", year: "1970s" },
      { name: "Hundreds of nuclear scientists", role: "Serving PAEC and strategic organizations", year: "Various" },
    ],
    schools: [
      { name: "Department of Nuclear Engineering", programs: [
        { name: "BS Nuclear Engineering", duration: "4 years", credits: 136 },
        { name: "MS Nuclear Engineering", duration: "2 years", credits: 30 },
        { name: "PhD Nuclear Engineering", duration: "4-5 years", credits: 48 },
      ]},
      { name: "Department of Computer & Information Sciences", programs: [
        { name: "BS Computer Science", duration: "4 years", credits: 130 },
        { name: "MS Computer Science", duration: "2 years", credits: 30 },
      ]},
      { name: "Department of Physics & Applied Mathematics", programs: [
        { name: "BS Physics", duration: "4 years", credits: 130 },
        { name: "BS Mathematics", duration: "4 years", credits: 130 },
        { name: "MS Physics", duration: "2 years", credits: 30 },
      ]},
      { name: "Department of Electrical Engineering", programs: [
        { name: "BS Electrical Engineering", duration: "4 years", credits: 136 },
        { name: "MS Electrical Engineering", duration: "2 years", credits: 30 },
      ]},
    ],
    admissions: {
      status: "OPEN", deadline: "June 30, 2026", entryTest: "PIEAS Entry Test",
      meritHistory: [{ year: "2025", aggregate: "85%+" }, { year: "2024", aggregate: "83%+" }, { year: "2023", aggregate: "82%+" }],
      documents: ["Matric Certificate", "FSc Certificate", "CNIC/B-Form", "Photographs", "PIEAS Test Score"],
      feeStructure: { tuitionPerSemester: "PKR 5,000 — 15,000", hostel: "PKR 10,000 / semester", security: "PKR 5,000 (refundable)", registration: "PKR 3,000" },
      scholarships: [
        { name: "PAEC Full Scholarship", type: "Government", coverage: "100% Tuition (default for all)" },
        { name: "PIEAS Merit Stipend", type: "Merit-based", coverage: "Monthly Stipend" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 600, fee: "PKR 10,000/sem", amenities: ["Wi-Fi", "Mess", "Common Room", "Library", "Gym"] },
        girls: { capacity: 200, fee: "PKR 10,000/sem", amenities: ["Wi-Fi", "Mess", "Common Room", "Kitchen"] },
      },
      transport: "Free shuttle to Islamabad city center",
      dining: ["Main Mess (subsidized)", "Campus Café"],
      sports: ["Cricket Ground", "Football Field", "Tennis Court", "Gym", "Swimming Pool"],
      societies: ["IEEE PIEAS", "Debating Society", "Drama Club", "Sports Society", "Research Club"],
      events: [
        { name: "PIEAS Tech Expo", description: "Annual technology exhibition" },
        { name: "Sports Week", description: "Inter-department sports competition" },
        { name: "Research Symposium", description: "Student research presentations" },
      ],
    },
    research: {
      centers: [
        { name: "Centre for Nuclear Physics", focus: "Nuclear science, reactor technology" },
        { name: "Radiation & Medical Physics Lab", focus: "Medical imaging, radiation therapy" },
        { name: "Computational Sciences Lab", focus: "HPC, simulation, modeling" },
      ],
      stats: { totalPublications: 4000, hIndex: "Faculty H-index > 20 avg", internationalCollaborations: 15 },
    },
    reviews: [
      { author: "Kashif A.", program: "BS Nuclear Engineering", year: "2024", rating: 5, text: "PIEAS is the most underrated university in Pakistan. Virtually free education with the highest starting salaries.", pros: "Free education, Prestige, Salary", cons: "Extremely hard to get in" },
      { author: "Sana W.", program: "BS Computer Science", year: "2023", rating: 4.5, text: "Small batch size means every student gets attention. Faculty is top-notch. The entry test is brutal though.", pros: "Faculty, Small class, Stipend", cons: "Remote location, Strict rules" },
    ],
  },

  ned: {
    id: "ned",
    name: "NED University of Engineering & Technology",
    shortName: "NED",
    established: 1922,
    type: "Public",
    city: "Karachi",
    province: "Sindh",
    address: "University Road, Karachi 75270, Pakistan",
    website: "https://www.neduet.edu.pk",
    phone: "+92-21-99261261",
    email: "admissions@neduet.edu.pk",
    vc: "Dr. Sarosh Hashmat Lodi",
    hecRank: "W1",
    rating: 4.4,
    totalReviews: 2400,
    accreditation: "HEC Recognized, PEC Accredited, Washington Accord",
    stats: { programs: 40, faculty: 500, students: 11000, researchPapers: 6000, alumni: 40000 },
    rankings: { hec: "W1 — Excellent", qs: "Top 5 in Pakistan for Engineering", times: "Ranked in Asia" },
    about: "NED University is one of the oldest and most prestigious engineering universities in Pakistan, established in 1922. Located in Karachi, it has been the backbone of Pakistan's engineering workforce for over a century. NED offers programs across engineering, architecture, computer science, and management, with a strong emphasis on practical training and industry linkages.",
    vision: "To be a globally recognized university of engineering and technology producing innovative professionals and researchers.",
    mission: "To provide quality education in engineering, technology, and allied disciplines while fostering innovation and social responsibility.",
    achievements: [
      "Over 100 years of engineering excellence — oldest engineering university in Pakistan",
      "Washington Accord signatory — degrees recognized globally",
      "40,000+ alumni serving in Pakistan and worldwide",
      "State-of-the-art labs for civil, petroleum, and electronics engineering",
      "Strong industry linkages with construction, oil & gas, and IT sectors",
    ],
    notableAlumni: [
      { name: "Abdul Sattar Edhi (honorary)", role: "Philanthropist", year: "1970" },
      { name: "Thousands of engineers", role: "Leading Pakistan's infrastructure development", year: "Various" },
    ],
    schools: [
      { name: "Faculty of Civil Engineering", programs: [
        { name: "BE Civil Engineering", duration: "4 years", credits: 136 },
        { name: "BE Urban & Infrastructure Engineering", duration: "4 years", credits: 136 },
        { name: "MS Civil Engineering", duration: "2 years", credits: 30 },
      ]},
      { name: "Faculty of Electrical & Computer Engineering", programs: [
        { name: "BE Computer Science & IT", duration: "4 years", credits: 130 },
        { name: "BE Electronic Engineering", duration: "4 years", credits: 136 },
        { name: "BE Electrical Power Engineering", duration: "4 years", credits: 136 },
        { name: "BS Software Engineering", duration: "4 years", credits: 130 },
      ]},
      { name: "Faculty of Architecture & Planning", programs: [
        { name: "B.Arch Architecture", duration: "5 years", credits: 170 },
        { name: "BS City & Regional Planning", duration: "4 years", credits: 130 },
      ]},
      { name: "Faculty of Petroleum & Chemical Engineering", programs: [
        { name: "BE Petroleum Engineering", duration: "4 years", credits: 136 },
        { name: "BE Chemical Engineering", duration: "4 years", credits: 136 },
      ]},
    ],
    admissions: {
      status: "OPEN", deadline: "October 31, 2026", entryTest: "NED Entry Test / ECAT",
      meritHistory: [{ year: "2025", aggregate: "70%+" }, { year: "2024", aggregate: "68%+" }, { year: "2023", aggregate: "67%+" }],
      documents: ["Matric Certificate", "FSc Certificate", "CNIC/B-Form", "Photographs", "NED Test Score", "Domicile"],
      feeStructure: { tuitionPerSemester: "PKR 40,000 — 100,000", hostel: "PKR 20,000 / semester", security: "PKR 10,000", registration: "PKR 5,000" },
      scholarships: [
        { name: "NED Need-Based Scholarship", type: "Need-based", coverage: "Up to 100% Tuition" },
        { name: "NED Merit Scholarship", type: "Merit-based", coverage: "50% - 100% Tuition" },
        { name: "Sindh Government Scholarship", type: "Government", coverage: "Full Tuition" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 500, fee: "PKR 20,000/sem", amenities: ["Wi-Fi", "Mess", "Common Room", "Library"] },
        girls: { capacity: 300, fee: "PKR 20,000/sem", amenities: ["Wi-Fi", "Mess", "Common Room"] },
      },
      transport: "University buses on Karachi routes",
      dining: ["Main Canteen", "Engineering Block Café", "Food stalls"],
      sports: ["Cricket Ground", "Football Field", "Basketball Court", "Gym"],
      societies: ["IEEE NED", "ASCE NED", "ACM NED", "Debating Society", "Sports Society", "Community Service"],
      events: [
        { name: "NED Engineering Congress", description: "Annual engineering conference" },
        { name: "Career Fair", description: "Industry recruitment on campus" },
        { name: "Sports Gala", description: "Inter-department sports" },
      ],
    },
    research: {
      centers: [
        { name: "Centre for Industrial Electronics", focus: "Industrial automation, electronics" },
        { name: "Earthquake Engineering Centre", focus: "Seismic research, structural safety" },
        { name: "Centre for Energy Research", focus: "Petroleum, renewable energy" },
      ],
      stats: { totalPublications: 6000, hIndex: "Faculty H-index > 12 avg", internationalCollaborations: 25 },
    },
    reviews: [
      { author: "Imran S.", program: "BE Civil Engineering", year: "2024", rating: 4.5, text: "NED is the backbone of Pakistan's engineering workforce. Over 100 years of legacy. Very affordable fees.", pros: "Legacy, Affordable, Job market", cons: "Infrastructure needs updating" },
      { author: "Rabia K.", program: "BS Software Engineering", year: "2023", rating: 4, text: "Good CS program at very affordable rates. The campus is improving every year.", pros: "Fees, Faculty, Industry connect", cons: "Karachi traffic issues" },
    ],
  },

  "uet-lahore": {
    id: "uet-lahore",
    name: "University of Engineering & Technology",
    shortName: "UET Lahore",
    established: 1921,
    type: "Public",
    city: "Lahore",
    province: "Punjab",
    address: "G.T. Road, Lahore 54890, Pakistan",
    website: "https://uet.edu.pk",
    phone: "+92-42-99029210",
    email: "admissions@uet.edu.pk",
    vc: "Prof. Dr. Syed Mansoor Sarwar",
    hecRank: "W1",
    rating: 4.4,
    totalReviews: 2900,
    accreditation: "HEC Recognized, PEC Accredited, Washington Accord",
    stats: { programs: 50, faculty: 600, students: 10000, researchPapers: 7000, alumni: 45000 },
    rankings: { hec: "W1 — Excellent", qs: "Top 5 in Pakistan for Engineering", times: "Ranked in Asia" },
    about: "UET Lahore is one of the oldest engineering universities in Asia, founded in 1921 as Mughalpura Technical College. It has been the cradle of engineering talent in Punjab for over a century, producing the engineers who built Pakistan's infrastructure. UET offers extensive programs in civil, mechanical, electrical, and chemical engineering.",
    vision: "To be a world-class engineering university contributing to national development through innovation and excellence.",
    mission: "To provide quality engineering education that equips graduates with skills to meet the challenges of a rapidly changing world.",
    achievements: [
      "Over 100 years of engineering education — one of Asia's oldest",
      "45,000+ alumni in engineering leadership positions worldwide",
      "Washington Accord signatory — globally recognized degrees",
      "Pakistan's civil and mechanical engineering backbone",
      "Lowest per-student cost among W1 engineering universities",
    ],
    notableAlumni: [
      { name: "Nasir Mahmood Khosa", role: "Former Chief Justice, Lahore High Court", year: "1975" },
      { name: "Thousands of civil engineers", role: "Built Pakistan's roads, dams, and bridges", year: "Various" },
    ],
    schools: [
      { name: "Faculty of Civil Engineering", programs: [
        { name: "BSc Civil Engineering", duration: "4 years", credits: 136 },
        { name: "BSc Transportation Engineering", duration: "4 years", credits: 136 },
        { name: "MSc Civil Engineering", duration: "2 years", credits: 30 },
      ]},
      { name: "Faculty of Mechanical Engineering", programs: [
        { name: "BSc Mechanical Engineering", duration: "4 years", credits: 136 },
        { name: "BSc Mechatronics Engineering", duration: "4 years", credits: 136 },
        { name: "MSc Mechanical Engineering", duration: "2 years", credits: 30 },
      ]},
      { name: "Faculty of Electrical Engineering", programs: [
        { name: "BSc Electrical Engineering", duration: "4 years", credits: 136 },
        { name: "BSc Computer Engineering", duration: "4 years", credits: 136 },
        { name: "MSc Electrical Engineering", duration: "2 years", credits: 30 },
      ]},
      { name: "Faculty of Chemical & Polymer Engineering", programs: [
        { name: "BSc Chemical Engineering", duration: "4 years", credits: 136 },
        { name: "BSc Polymer Engineering", duration: "4 years", credits: 136 },
      ]},
      { name: "Faculty of Mining Engineering", programs: [
        { name: "BSc Mining Engineering", duration: "4 years", credits: 136 },
        { name: "BSc Geological Engineering", duration: "4 years", credits: 136 },
      ]},
    ],
    admissions: {
      status: "OPEN", deadline: "October 15, 2026", entryTest: "ECAT (Engineering College Admission Test)",
      meritHistory: [{ year: "2025", aggregate: "70%+" }, { year: "2024", aggregate: "68%+" }, { year: "2023", aggregate: "67%+" }],
      documents: ["Matric Certificate", "FSc Pre-Engineering Certificate", "CNIC/B-Form", "Photographs", "ECAT Score", "Domicile"],
      feeStructure: { tuitionPerSemester: "PKR 40,000 — 90,000", hostel: "PKR 15,000 / semester", security: "PKR 10,000", registration: "PKR 5,000" },
      scholarships: [
        { name: "UET Merit Scholarship", type: "Merit-based", coverage: "50% - 100% Tuition" },
        { name: "UET Need-Based Aid", type: "Need-based", coverage: "Up to 100% Tuition" },
        { name: "Punjab Government Scholarship", type: "Government", coverage: "Full Tuition" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 2000, fee: "PKR 15,000/sem", amenities: ["Mess", "Common Room", "Wi-Fi", "Library"] },
        girls: { capacity: 500, fee: "PKR 15,000/sem", amenities: ["Mess", "Common Room", "Wi-Fi"] },
      },
      transport: "University buses on Lahore routes",
      dining: ["Main Mess", "Engineering Café", "GT Road food stalls"],
      sports: ["Cricket Ground", "Football Field", "Hockey Ground", "Basketball Court", "Gym"],
      societies: ["IEEE UET", "ASCE UET", "ASME UET", "Debating Society", "Drama Society", "Sports Society"],
      events: [
        { name: "UET Convocation", description: "Annual graduation ceremony" },
        { name: "Sports Week", description: "Inter-department competition" },
        { name: "Engineering Expo", description: "Final year project exhibition" },
      ],
    },
    research: {
      centers: [
        { name: "Centre for Energy Research & Development", focus: "Energy systems, renewable tech" },
        { name: "Transportation Engineering Centre", focus: "Highway, traffic engineering" },
        { name: "Centre for Advanced Studies", focus: "Water resources, structural eng." },
      ],
      stats: { totalPublications: 7000, hIndex: "Faculty H-index > 10 avg", internationalCollaborations: 20 },
    },
    reviews: [
      { author: "Kamran H.", program: "BSc Civil Engineering", year: "2024", rating: 4.5, text: "UET is the OG engineering university. If you're serious about civil or mechanical engineering, this is the place.", pros: "Legacy, Affordable, Employment rate", cons: "Old infrastructure" },
      { author: "Ayesha P.", program: "BSc Electrical Engineering", year: "2023", rating: 4, text: "Solid engineering education at very low cost. ECAT preparation is key to getting in.", pros: "Cheap fees, Strong alumni, ECAT culture", cons: "Campus needs modernization" },
    ],
  },

  // ═══════════════════════════════════════
  // DOW UNIVERSITY OF HEALTH SCIENCES
  // ═══════════════════════════════════════
  dow: {
    id: "dow",
    name: "Dow University of Health Sciences",
    shortName: "DUHS",
    established: 1945,
    type: "Public",
    city: "Karachi",
    province: "Sindh",
    address: "Baba-e-Urdu Road, Saddar, Karachi 74200, Pakistan",
    website: "https://duhs.edu.pk",
    phone: "+92-21-99215754",
    email: "admissions@duhs.edu.pk",
    vc: "Prof. Mohammed Saeed Quraishy",
    hecRank: "W1",
    rating: 4.5,
    totalReviews: 1600,
    accreditation: "HEC Recognized, PM&DC Accredited, WHO Listed",
    stats: { programs: 35, faculty: 450, students: 5000, researchPapers: 6200, alumni: 25000 },
    rankings: { hec: "W1 — Excellent", qs: "Top Medical University in Sindh", times: "Ranked among top medical institutions in South Asia" },
    about: "Dow University of Health Sciences is one of Pakistan's oldest and most prestigious medical institutions, tracing its roots to the Dow Medical College founded in 1945. Named after Sir Hugh Dow, the last British Governor of Sindh, DUHS has produced some of Pakistan's finest physicians, surgeons, and medical researchers. The university operates multiple teaching hospitals across Karachi including the Civil Hospital, the largest public hospital in the country.",
    vision: "To be a globally recognized center of excellence in health sciences education, research, and patient care.",
    mission: "To produce competent healthcare professionals through innovative education, ethical practice, and community-oriented research that addresses Pakistan's health challenges.",
    achievements: [
      "One of the oldest medical institutions in Pakistan, founded in 1945",
      "Operates Civil Hospital Karachi — one of the largest public hospitals in Asia",
      "WHO-listed medical school with international recognition",
      "Over 6,200 research publications in medical and health sciences",
      "Produced numerous prominent physicians serving worldwide",
    ],
    notableAlumni: [
      { name: "Dr. Abdul Bari Khan", role: "Founder, Indus Hospital", year: "1986" },
      { name: "Dr. Adib Rizvi", role: "Pioneer of Kidney Transplant in Pakistan", year: "1968" },
      { name: "Dr. Ruth Pfau", role: "Leprosy Eradication Pioneer (Honorary)", year: "1960s" },
    ],
    schools: [
      {
        name: "Dow Medical College",
        programs: [
          { name: "MBBS", duration: "5 years", credits: 300 },
          { name: "BDS (Dentistry)", duration: "4 years", credits: 240 },
        ],
      },
      {
        name: "Institute of Nursing",
        programs: [
          { name: "BSc Nursing", duration: "4 years", credits: 130 },
          { name: "Post-RN BSc Nursing", duration: "2 years", credits: 66 },
        ],
      },
      {
        name: "Faculty of Pharmacy",
        programs: [
          { name: "Pharm-D", duration: "5 years", credits: 240 },
        ],
      },
      {
        name: "Institute of Physical Medicine & Rehabilitation",
        programs: [
          { name: "DPT (Physiotherapy)", duration: "5 years", credits: 220 },
          { name: "BS Medical Technology", duration: "4 years", credits: 140 },
        ],
      },
      {
        name: "School of Public Health",
        programs: [
          { name: "MPH (Public Health)", duration: "2 years", credits: 60 },
          { name: "BS Public Health", duration: "4 years", credits: 130 },
        ],
      },
    ],
    admissions: {
      status: "Closing Soon",
      deadline: "July 2026",
      entryTest: "MDCAT (Medical & Dental College Admission Test)",
      meritHistory: [
        { year: "2025", aggregate: "88.5%" },
        { year: "2024", aggregate: "87.2%" },
        { year: "2023", aggregate: "86.8%" },
      ],
      documents: ["Matric Certificate", "FSc Mark Sheet", "MDCAT Score Card", "Domicile Certificate", "CNIC/B-Form", "Character Certificate"],
      feeStructure: {
        "MBBS (Local)": "PKR 80,000 – 120,000/year",
        "MBBS (Self-Finance)": "PKR 500,000 – 800,000/year",
        "BDS": "PKR 70,000 – 100,000/year",
        "Pharm-D": "PKR 60,000 – 90,000/year",
        "BSc Nursing": "PKR 40,000 – 60,000/year",
      },
      scholarships: [
        { name: "Sindh Government Scholarship", type: "Need-Based", coverage: "Full tuition for Sindh domicile students" },
        { name: "Dow Merit Scholarship", type: "Merit-Based", coverage: "50-100% fee waiver for top MDCAT scorers" },
        { name: "HEC Need-Based Scholarship", type: "Need-Based", coverage: "Full tuition + stipend" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 600, fee: "PKR 15,000 – 25,000/year", amenities: ["Mess", "Study rooms", "Common room", "Wi-Fi"] },
        girls: { capacity: 800, fee: "PKR 15,000 – 25,000/year", amenities: ["Mess", "Study rooms", "Common room", "Wi-Fi", "Security"] },
      },
      transport: "University shuttle service connecting major Karachi areas",
      dining: ["Main Mess Hall", "Canteen", "Juice & snack shops"],
      sports: ["Cricket ground", "Basketball court", "Table tennis", "Badminton"],
      societies: ["Literary Society", "Dramatics Club", "Community Health Society", "Debating Society", "Photography Club"],
      events: [
        { name: "Dow Olympiad", description: "Annual inter-medical college sports competition" },
        { name: "Dow Research Day", description: "Medical research presentations and poster sessions" },
        { name: "White Coat Ceremony", description: "Iconic ceremony welcoming new medical students" },
      ],
    },
    research: {
      centers: [
        { name: "Dow Research Institute of Biotechnology", focus: "Molecular biology, genetics, biotechnology" },
        { name: "Ojha Institute of Chest Diseases", focus: "Pulmonary medicine, TB research" },
        { name: "National Institute of Cardiovascular Diseases (affiliated)", focus: "Cardiac research, interventional cardiology" },
      ],
      stats: { totalPublications: 6200, hIndex: "Faculty H-index > 12 avg", internationalCollaborations: 35 },
    },
    reviews: [
      { author: "Junaid S.", program: "MBBS", year: "2024", rating: 4.5, text: "Dow is the gold standard for medical education in Sindh. Clinical exposure from first year is incredible with Civil Hospital right there.", pros: "Clinical exposure, Legacy, Affordable", cons: "Old campus infrastructure, Karachi traffic" },
      { author: "Fatima N.", program: "Pharm-D", year: "2023", rating: 4, text: "Great pharmacy program with good faculty. The connection to Civil Hospital gives you real-world exposure.", pros: "Hospital access, Experienced faculty, Research opportunities", cons: "Limited hostel space" },
    ],
  },

  // ═══════════════════════════════════════
  // MEHRAN UNIVERSITY (MUET)
  // ═══════════════════════════════════════
  muet: {
    id: "muet",
    name: "Mehran University of Engineering & Technology",
    shortName: "MUET",
    established: 1963,
    type: "Public",
    city: "Jamshoro",
    province: "Sindh",
    address: "Jamshoro, Sindh 76062, Pakistan",
    website: "https://muet.edu.pk",
    phone: "+92-22-2772250",
    email: "admissions@admin.muet.edu.pk",
    vc: "Prof. Dr. Taha Hussain Ali",
    hecRank: "W1",
    rating: 4.2,
    totalReviews: 1400,
    accreditation: "HEC Recognized, PEC Accredited",
    stats: { programs: 40, faculty: 380, students: 8000, researchPapers: 4500, alumni: 30000 },
    rankings: { hec: "W1 — Excellent", qs: "Top Engineering University in Sindh", pec: "PEC Accredited — All Engineering Programs" },
    about: "Mehran University of Engineering & Technology is Sindh's premier engineering institution, established in 1963. Located in Jamshoro alongside the historic Indus River, MUET has been the backbone of technical education in Sindh for over 60 years. The university offers programs across multiple engineering disciplines and has produced thousands of engineers who serve in Pakistan and internationally.",
    vision: "To be a leading center of excellence in engineering, technology, and innovation in Pakistan and South Asia.",
    mission: "To produce highly skilled engineers and technologists through quality education, research, and community service, contributing to national development.",
    achievements: [
      "Oldest engineering university in Sindh, established 1963",
      "All engineering programs accredited by Pakistan Engineering Council",
      "W1 ranking by HEC — highest category",
      "Strong alumni network across Pakistan's engineering industry",
      "Active research collaborations with international universities",
    ],
    notableAlumni: [
      { name: "Engr. Shams ul Haq Memon", role: "Former Chairman WAPDA", year: "1975" },
      { name: "Dr. Bhawani Shankar Chowdhry", role: "Distinguished Professor, IEEE Fellow", year: "1982" },
      { name: "Engr. Agha Wasif Abbas", role: "CEO, Sindh Infrastructure Development", year: "1990" },
    ],
    schools: [
      {
        name: "Faculty of Electrical, Electronics & Computer Engineering",
        programs: [
          { name: "BE Electrical Engineering", duration: "4 years", credits: 140 },
          { name: "BE Computer Systems Engineering", duration: "4 years", credits: 140 },
          { name: "BE Electronic Engineering", duration: "4 years", credits: 140 },
          { name: "BE Telecommunication Engineering", duration: "4 years", credits: 140 },
        ],
      },
      {
        name: "Faculty of Civil & Architecture Engineering",
        programs: [
          { name: "BE Civil Engineering", duration: "4 years", credits: 140 },
          { name: "BE Architecture", duration: "5 years", credits: 170 },
          { name: "BE Environmental Engineering", duration: "4 years", credits: 140 },
        ],
      },
      {
        name: "Faculty of Mechanical & Manufacturing Engineering",
        programs: [
          { name: "BE Mechanical Engineering", duration: "4 years", credits: 140 },
          { name: "BE Industrial Engineering", duration: "4 years", credits: 140 },
        ],
      },
      {
        name: "Faculty of Science & Technology",
        programs: [
          { name: "BS Software Engineering", duration: "4 years", credits: 134 },
          { name: "BS Computer Science", duration: "4 years", credits: 130 },
          { name: "BS Mathematics", duration: "4 years", credits: 130 },
        ],
      },
    ],
    admissions: {
      status: "Open",
      deadline: "August 2026",
      entryTest: "MUET Entry Test / NTS",
      meritHistory: [
        { year: "2025", aggregate: "72.5%" },
        { year: "2024", aggregate: "71.0%" },
        { year: "2023", aggregate: "70.2%" },
      ],
      documents: ["Matric Certificate", "FSc/DAE Mark Sheet", "Entry Test Score", "Domicile Certificate", "CNIC/B-Form", "Migration Certificate"],
      feeStructure: {
        "BE Programs (Sindh Domicile)": "PKR 25,000 – 40,000/year",
        "BE Programs (Other Provinces)": "PKR 50,000 – 80,000/year",
        "BS Programs": "PKR 20,000 – 35,000/year",
        "MS/PhD": "PKR 40,000 – 60,000/year",
      },
      scholarships: [
        { name: "Sindh Endowment Fund", type: "Need-Based", coverage: "Full tuition for Sindh domicile students" },
        { name: "MUET Merit Scholarship", type: "Merit-Based", coverage: "Fee waiver for top entry test scorers" },
        { name: "Ehsaas Scholarship", type: "Need-Based", coverage: "Full tuition + living expenses" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 1500, fee: "PKR 10,000 – 18,000/year", amenities: ["Mess", "Wi-Fi", "Study halls", "Common rooms"] },
        girls: { capacity: 500, fee: "PKR 10,000 – 18,000/year", amenities: ["Mess", "Wi-Fi", "Study halls", "Security", "Common rooms"] },
      },
      transport: "University bus service within Jamshoro and to Hyderabad",
      dining: ["Central Mess", "Student Canteens", "Chai dhaba"],
      sports: ["Cricket stadium", "Football ground", "Hockey field", "Tennis courts", "Gymnasium"],
      societies: ["IEEE Student Branch", "ASCE Chapter", "Debating Society", "Drama Club", "Community Service Club"],
      events: [
        { name: "MUET Tech Fest", description: "Annual technology exhibition and competition" },
        { name: "Convocation", description: "Grand graduation ceremony with industry guests" },
        { name: "Sports Gala", description: "Inter-department sports competition" },
      ],
    },
    research: {
      centers: [
        { name: "US-Pakistan Centre for Advanced Studies in Water", focus: "Water resources, hydrology, environmental engineering" },
        { name: "IICT Research Centre", focus: "Information & communication technology research" },
        { name: "Energy & Environment Engineering Centre", focus: "Renewable energy, solar, wind systems" },
      ],
      stats: { totalPublications: 4500, hIndex: "Faculty H-index > 8 avg", internationalCollaborations: 25 },
    },
    reviews: [
      { author: "Shahid A.", program: "BE Civil Engineering", year: "2024", rating: 4, text: "MUET is the best engineering university in Sindh. The Civil Engineering department is especially strong with excellent faculty.", pros: "Affordable, PEC accredited, Strong alumni network", cons: "Jamshoro is a small city, limited entertainment" },
      { author: "Nimra K.", program: "BS Software Engineering", year: "2023", rating: 4.2, text: "The Software Engineering program is well-structured. Good lab facilities and supportive faculty.", pros: "Updated curriculum, Low fees, Good hostel", cons: "Internet speed could be better" },
    ],
  },

  // ═══════════════════════════════════════
  // BUITEMS
  // ═══════════════════════════════════════
  buitems: {
    id: "buitems",
    name: "Balochistan University of IT, Engineering & Management Sciences",
    shortName: "BUITEMS",
    established: 2002,
    type: "Public",
    city: "Quetta",
    province: "Balochistan",
    address: "Airport Road, Baleli, Quetta, Balochistan, Pakistan",
    website: "https://buitms.edu.pk",
    phone: "+92-81-2880397",
    email: "admissions@buitms.edu.pk",
    vc: "Engr. Ahmed Farooq Bazai",
    hecRank: "W2",
    rating: 3.9,
    totalReviews: 700,
    accreditation: "HEC Recognized, PEC Accredited",
    stats: { programs: 30, faculty: 200, students: 5000, researchPapers: 1800, alumni: 8000 },
    rankings: { hec: "W2 — Very Good", qs: "Top University in Balochistan", pec: "PEC Accredited Engineering Programs" },
    about: "BUITEMS is Balochistan's premier institution of technology and management, established in 2002 with a vision to transform the educational landscape of Pakistan's largest province. Located in Quetta, the provincial capital, BUITEMS has rapidly grown to become the most respected university in Balochistan, offering programs in IT, engineering, management, and sciences. The university is known for its modern campus, dedicated faculty, and commitment to the development of Balochistan.",
    vision: "To become a world-class university that drives socio-economic development of Balochistan through quality education and research.",
    mission: "To provide quality education in IT, engineering, and management sciences, fostering innovation and producing skilled professionals for national and international markets.",
    achievements: [
      "Highest-ranked university in Balochistan by HEC",
      "Modern campus with state-of-the-art IT labs and engineering facilities",
      "Active research collaborations with Chinese and Turkish universities",
      "Pioneer in IT education in Balochistan",
      "Strong industry linkages through CPEC corridor projects",
    ],
    notableAlumni: [
      { name: "Engr. Asim Durrani", role: "CEO, Balochistan Tech Solutions", year: "2008" },
      { name: "Sadia Baloch", role: "First Female IT Entrepreneur from Balochistan", year: "2012" },
      { name: "Abdul Rehman Bazai", role: "Senior Engineer, FWO (CPEC Projects)", year: "2010" },
    ],
    schools: [
      {
        name: "Faculty of Information & Communication Technology",
        programs: [
          { name: "BS Computer Science", duration: "4 years", credits: 130 },
          { name: "BS Software Engineering", duration: "4 years", credits: 134 },
          { name: "BS Information Technology", duration: "4 years", credits: 130 },
        ],
      },
      {
        name: "Faculty of Engineering",
        programs: [
          { name: "BE Civil Engineering", duration: "4 years", credits: 140 },
          { name: "BE Electrical Engineering", duration: "4 years", credits: 140 },
          { name: "BE Mining Engineering", duration: "4 years", credits: 140 },
          { name: "BE Geological Engineering", duration: "4 years", credits: 140 },
        ],
      },
      {
        name: "Faculty of Management Sciences",
        programs: [
          { name: "BBA", duration: "4 years", credits: 130 },
          { name: "MBA", duration: "2 years", credits: 66 },
          { name: "BS Commerce", duration: "4 years", credits: 130 },
        ],
      },
      {
        name: "Faculty of Life Sciences & Informatics",
        programs: [
          { name: "BS Biotechnology", duration: "4 years", credits: 130 },
          { name: "BS Mathematics", duration: "4 years", credits: 130 },
          { name: "BS Physics", duration: "4 years", credits: 130 },
        ],
      },
    ],
    admissions: {
      status: "Open",
      deadline: "September 2026",
      entryTest: "BUITEMS Entry Test / NTS",
      meritHistory: [
        { year: "2025", aggregate: "62.0%" },
        { year: "2024", aggregate: "60.5%" },
        { year: "2023", aggregate: "59.0%" },
      ],
      documents: ["Matric Certificate", "FSc/DAE Mark Sheet", "Entry Test Score", "Domicile Certificate", "CNIC/B-Form", "Passport Photos"],
      feeStructure: {
        "BS Programs": "PKR 25,000 – 45,000/semester",
        "BE Programs": "PKR 30,000 – 50,000/semester",
        "MBA": "PKR 40,000 – 60,000/semester",
      },
      scholarships: [
        { name: "Balochistan Government Scholarship", type: "Need-Based", coverage: "Full tuition for Balochistan domicile" },
        { name: "BUITEMS Merit Scholarship", type: "Merit-Based", coverage: "50-100% fee waiver" },
        { name: "HEC Ehsaas Scholarship", type: "Need-Based", coverage: "Full tuition + stipend" },
        { name: "CPEC Scholarship", type: "Merit-Based", coverage: "Full funding for engineering students" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 800, fee: "PKR 8,000 – 15,000/year", amenities: ["Mess", "Wi-Fi", "Study rooms", "Prayer hall"] },
        girls: { capacity: 400, fee: "PKR 8,000 – 15,000/year", amenities: ["Mess", "Wi-Fi", "Study rooms", "Security", "Common room"] },
      },
      transport: "University bus service covering Quetta city",
      dining: ["University Mess", "Student Canteen", "Cafeteria"],
      sports: ["Cricket ground", "Football field", "Basketball court", "Volleyball court", "Table tennis"],
      societies: ["IEEE Student Branch", "ACM Chapter", "Literary Society", "Debating Club", "Cultural Society"],
      events: [
        { name: "BUITEMS Tech Summit", description: "Annual technology conference with industry leaders" },
        { name: "Cultural Night", description: "Showcase of Balochistan's rich cultural heritage" },
        { name: "BUITEMS Job Fair", description: "Annual recruitment event with national companies" },
      ],
    },
    research: {
      centers: [
        { name: "Centre for Mining & Mineral Sciences", focus: "Mining technology, mineral exploration, Reko Diq research" },
        { name: "IT Research Lab", focus: "AI, machine learning, cybersecurity" },
        { name: "Centre for Geological Studies", focus: "Seismology, tectonics, mineral mapping" },
      ],
      stats: { totalPublications: 1800, hIndex: "Faculty H-index > 5 avg", internationalCollaborations: 12 },
    },
    reviews: [
      { author: "Abdul R.", program: "BS Computer Science", year: "2024", rating: 4, text: "BUITEMS is the best university in Balochistan by far. The CS department has good faculty and modern labs. Quetta's weather makes campus life enjoyable.", pros: "Best in Balochistan, Affordable, Good campus", cons: "Limited industry connections compared to ISB/LHR unis" },
      { author: "Samina B.", program: "BE Civil Engineering", year: "2023", rating: 3.8, text: "Solid engineering education with PEC accreditation. CPEC projects have created more opportunities for graduates.", pros: "PEC accredited, CPEC opportunities, Low fees", cons: "Remote location, fewer extracurriculars" },
    ],
  },

  // ═══════════════════════════════════════
  // UET PESHAWAR
  // ═══════════════════════════════════════
  "uet-peshawar": {
    id: "uet-peshawar",
    name: "University of Engineering & Technology Peshawar",
    shortName: "UET Peshawar",
    established: 1980,
    type: "Public",
    city: "Peshawar",
    province: "KPK",
    address: "University Road, Peshawar 25120, Pakistan",
    website: "https://uetpeshawar.edu.pk",
    phone: "+92-91-9216796",
    email: "admissions@uetpeshawar.edu.pk",
    vc: "Prof. Dr. Iftikhar Hussain",
    hecRank: "W1",
    rating: 4.2,
    totalReviews: 1500,
    accreditation: "HEC Recognized, PEC Accredited — All Programs",
    stats: { programs: 32, faculty: 280, students: 7000, researchPapers: 3800, alumni: 20000 },
    rankings: { hec: "W1 — Excellent", qs: "Top Engineering University in KPK", pec: "PEC Accredited — All Engineering Programs" },
    about: "UET Peshawar is the premier engineering institution of Khyber Pakhtunkhwa, established in 1980. The university has grown from a single faculty to a comprehensive engineering university offering programs across civil, electrical, mechanical, computer, and industrial engineering. Known for producing skilled engineers who have contributed significantly to Pakistan's infrastructure, energy, and defense sectors. The university has satellite campuses in Abbottabad, Bannu, Kohat, and Mardan.",
    vision: "To be a center of excellence in engineering education, research, and innovation, driving the technological advancement of Pakistan.",
    mission: "To produce competent engineers and technologists through quality education, practical training, and impactful research that serves society and the nation.",
    achievements: [
      "W1 ranked by HEC — highest category for engineering universities",
      "All engineering programs fully accredited by Pakistan Engineering Council",
      "Multiple satellite campuses across KPK (Abbottabad, Bannu, Kohat, Mardan)",
      "Strong research output in earthquake engineering — crucial for seismically active KPK region",
      "Graduates serving in major national projects including CPEC and motorway construction",
    ],
    notableAlumni: [
      { name: "Engr. Javed Iqbal", role: "Former Chairman NHA", year: "1988" },
      { name: "Dr. Fazal Karim", role: "Professor, MIT (Visiting)", year: "1992" },
      { name: "Engr. Hamza Khan", role: "Director, KPK Highway Authority", year: "2005" },
    ],
    schools: [
      {
        name: "Faculty of Civil Engineering",
        programs: [
          { name: "BSc Civil Engineering", duration: "4 years", credits: 140 },
          { name: "BSc Environmental Engineering", duration: "4 years", credits: 140 },
          { name: "BSc Transportation Engineering", duration: "4 years", credits: 140 },
        ],
      },
      {
        name: "Faculty of Electrical & Computer Engineering",
        programs: [
          { name: "BSc Electrical Engineering", duration: "4 years", credits: 140 },
          { name: "BSc Computer Engineering", duration: "4 years", credits: 140 },
          { name: "BS Computer Science", duration: "4 years", credits: 130 },
        ],
      },
      {
        name: "Faculty of Mechanical & Industrial Engineering",
        programs: [
          { name: "BSc Mechanical Engineering", duration: "4 years", credits: 140 },
          { name: "BSc Mechatronics Engineering", duration: "4 years", credits: 140 },
          { name: "BSc Industrial Engineering", duration: "4 years", credits: 140 },
        ],
      },
      {
        name: "Faculty of Mining & Chemical Engineering",
        programs: [
          { name: "BSc Mining Engineering", duration: "4 years", credits: 140 },
          { name: "BSc Chemical Engineering", duration: "4 years", credits: 140 },
        ],
      },
    ],
    admissions: {
      status: "Upcoming",
      deadline: "October 2026",
      entryTest: "ETEA Entry Test",
      meritHistory: [
        { year: "2025", aggregate: "74.0%" },
        { year: "2024", aggregate: "73.2%" },
        { year: "2023", aggregate: "72.5%" },
      ],
      documents: ["Matric Certificate", "FSc Mark Sheet", "ETEA Score Card", "Domicile Certificate", "CNIC/B-Form", "Character Certificate"],
      feeStructure: {
        "BSc Engineering (KPK Domicile)": "PKR 25,000 – 45,000/year",
        "BSc Engineering (Other)": "PKR 50,000 – 80,000/year",
        "BS Programs": "PKR 20,000 – 35,000/year",
        "MS/PhD": "PKR 40,000 – 60,000/year",
      },
      scholarships: [
        { name: "KPK Government Scholarship", type: "Need-Based", coverage: "Full tuition for KPK domicile students" },
        { name: "UET Merit Scholarship", type: "Merit-Based", coverage: "50-100% fee waiver based on ETEA score" },
        { name: "HEC Need-Based Scholarship", type: "Need-Based", coverage: "Full tuition + monthly stipend" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 1200, fee: "PKR 8,000 – 15,000/year", amenities: ["Mess", "Wi-Fi", "Study halls", "Gym", "Prayer area"] },
        girls: { capacity: 300, fee: "PKR 8,000 – 15,000/year", amenities: ["Mess", "Wi-Fi", "Study halls", "Security", "Common room"] },
      },
      transport: "University bus routes covering Peshawar and surrounding areas",
      dining: ["University Mess", "Canteen Block A", "Canteen Block B", "Chapli kebab stall"],
      sports: ["Cricket stadium", "Football ground", "Basketball court", "Tennis courts", "Swimming pool", "Gymnasium"],
      societies: ["ASCE Student Chapter", "IEEE Branch", "Debating Society", "Mountaineering Club", "Cultural Society"],
      events: [
        { name: "UET Engineering Week", description: "Week-long festival of engineering exhibitions, workshops, and competitions" },
        { name: "Inter-University Sports", description: "Annual sports tournament hosting universities from across KPK" },
        { name: "Convocation", description: "Annual graduation ceremony" },
      ],
    },
    research: {
      centers: [
        { name: "Earthquake Engineering Centre", focus: "Seismic-resistant design, earthquake preparedness" },
        { name: "Centre for Energy Systems", focus: "Renewable energy, hydropower, solar technology" },
        { name: "Transportation Engineering Research Centre", focus: "Highway design, traffic management" },
      ],
      stats: { totalPublications: 3800, hIndex: "Faculty H-index > 7 avg", internationalCollaborations: 18 },
    },
    reviews: [
      { author: "Hamza K.", program: "BSc Civil Engineering", year: "2024", rating: 4.2, text: "UET Peshawar is the best engineering university in KPK. The earthquake engineering research is world-class, and the campus is beautiful.", pros: "W1 ranking, Affordable, PEC accredited, Beautiful campus", cons: "Limited CS programs compared to NUST/FAST" },
      { author: "Ayesha G.", program: "BSc Electrical Engineering", year: "2023", rating: 4, text: "Solid engineering education with experienced faculty. The ETEA test is the gateway — prepare well for Physics and Math.", pros: "Strong faculty, Low cost, Industry connections in KPK", cons: "Girl's hostel capacity is limited" },
    ],
  },

  // ═══════════════════════════════════════
  // AIR UNIVERSITY
  // ═══════════════════════════════════════
  air: {
    id: "air",
    name: "Air University",
    shortName: "AU",
    established: 2002,
    type: "Semi-Government",
    city: "Islamabad",
    province: "Islamabad",
    address: "PAF Complex, E-9, Islamabad, Pakistan",
    website: "https://au.edu.pk",
    phone: "+92-51-9262557",
    email: "admissions@au.edu.pk",
    vc: "Air Marshal (Retd) Javaid Ahmed",
    hecRank: "W1",
    rating: 4.3,
    totalReviews: 1200,
    accreditation: "HEC Recognized, PEC Accredited, NCEAC Accredited (CS Programs)",
    stats: { programs: 38, faculty: 250, students: 6000, researchPapers: 3200, alumni: 12000 },
    rankings: { hec: "W1 — Excellent", qs: "Top 10 in Pakistan", nceac: "NCEAC Accredited — Computing Programs" },
    about: "Air University is a prestigious semi-government institution established under the aegis of the Pakistan Air Force in 2002. Located in the PAF Complex in E-9 Islamabad, the university combines military discipline with academic excellence. Known for its strong programs in computer science, aerospace engineering, cybersecurity, and AI, Air University has rapidly risen to become one of Pakistan's top-ranked universities. The campus benefits from PAF's infrastructure and security.",
    vision: "To be a globally recognized university producing innovative leaders in technology, management, and applied sciences.",
    mission: "To provide quality education and conduct cutting-edge research in engineering, IT, management, and applied sciences, producing graduates who can compete globally.",
    achievements: [
      "W1 ranking by HEC in just 20 years since establishment",
      "Pioneer of BS Cyber Security program in Pakistan",
      "Strong AI and Machine Learning research output",
      "NCEAC accredited computing programs",
      "PAF-backed infrastructure with state-of-the-art labs and facilities",
      "Aerospace engineering program — one of few in Pakistan",
    ],
    notableAlumni: [
      { name: "Dr. Ammar Javed", role: "AI Researcher, Google DeepMind", year: "2012" },
      { name: "Faisal Shahzad", role: "CTO, Pakistan's largest fintech startup", year: "2010" },
      { name: "Sqn Ldr Nadia Gul", role: "Pakistan Air Force, Aerospace Engineer", year: "2008" },
    ],
    schools: [
      {
        name: "Faculty of Computing & AI",
        programs: [
          { name: "BS Computer Science", duration: "4 years", credits: 134 },
          { name: "BS Artificial Intelligence", duration: "4 years", credits: 134 },
          { name: "BS Cyber Security", duration: "4 years", credits: 134 },
          { name: "BS Software Engineering", duration: "4 years", credits: 134 },
          { name: "BS Data Science", duration: "4 years", credits: 134 },
        ],
      },
      {
        name: "Faculty of Engineering",
        programs: [
          { name: "BE Aerospace Engineering", duration: "4 years", credits: 140 },
          { name: "BE Electrical Engineering", duration: "4 years", credits: 140 },
          { name: "BE Mechatronics Engineering", duration: "4 years", credits: 140 },
        ],
      },
      {
        name: "Faculty of Management & Social Sciences",
        programs: [
          { name: "BBA", duration: "4 years", credits: 130 },
          { name: "MBA", duration: "2 years", credits: 66 },
          { name: "BS Accounting & Finance", duration: "4 years", credits: 130 },
          { name: "BS Psychology", duration: "4 years", credits: 130 },
        ],
      },
      {
        name: "Faculty of Basic & Applied Sciences",
        programs: [
          { name: "BS Mathematics", duration: "4 years", credits: 130 },
          { name: "BS Physics", duration: "4 years", credits: 130 },
          { name: "BS English", duration: "4 years", credits: 130 },
        ],
      },
    ],
    admissions: {
      status: "Upcoming",
      deadline: "December 2026",
      entryTest: "Air University Entry Test (AUET)",
      meritHistory: [
        { year: "2025", aggregate: "78.0%" },
        { year: "2024", aggregate: "76.5%" },
        { year: "2023", aggregate: "75.0%" },
      ],
      documents: ["Matric Certificate", "FSc/A-Level Mark Sheet", "AUET Score", "CNIC/B-Form", "Passport Photos", "Character Certificate"],
      feeStructure: {
        "BS Computer Science": "PKR 150,000 – 200,000/semester",
        "BS Cyber Security": "PKR 150,000 – 200,000/semester",
        "BS AI": "PKR 150,000 – 200,000/semester",
        "BE Aerospace Engineering": "PKR 180,000 – 220,000/semester",
        "BBA / MBA": "PKR 140,000 – 180,000/semester",
      },
      scholarships: [
        { name: "AU Merit Scholarship", type: "Merit-Based", coverage: "25-100% fee waiver based on AUET score" },
        { name: "PAF Ward Scholarship", type: "Need-Based", coverage: "50-100% fee waiver for PAF employees' children" },
        { name: "HEC Need-Based Scholarship", type: "Need-Based", coverage: "Full tuition + stipend" },
        { name: "PEEF Scholarship", type: "Need-Based", coverage: "Full tuition for Punjab domicile" },
      ],
    },
    campusLife: {
      hostel: {
        boys: { capacity: 500, fee: "PKR 40,000 – 60,000/semester", amenities: ["Mess", "Wi-Fi", "Gym", "Study rooms", "Laundry"] },
        girls: { capacity: 200, fee: "PKR 40,000 – 60,000/semester", amenities: ["Mess", "Wi-Fi", "Study rooms", "Security", "Common room"] },
      },
      transport: "University shuttle service from Rawalpindi and key Islamabad sectors",
      dining: ["Main Cafeteria", "Student Lounge Cafe", "Snack bars"],
      sports: ["Cricket ground", "Football field", "Basketball court", "Squash court", "Swimming pool (PAF Complex)", "Gymnasium"],
      societies: ["ACM Student Chapter", "IEEE Branch", "Robotics Club", "Cyber Security Club", "E-Sports Society", "Debating Society", "Photography Club"],
      events: [
        { name: "Air University Tech Expo", description: "Annual showcase of student projects and research" },
        { name: "AU Hackathon", description: "48-hour coding competition with industry prizes" },
        { name: "PAF Day Celebrations", description: "Special events honoring Pakistan Air Force heritage" },
        { name: "Convocation", description: "Annual graduation ceremony with PAF Chief as chief guest" },
      ],
    },
    research: {
      centers: [
        { name: "Centre for Artificial Intelligence", focus: "Machine learning, NLP, computer vision" },
        { name: "Cyber Security Research Lab", focus: "Network security, ethical hacking, digital forensics" },
        { name: "Aerospace Research Centre", focus: "UAV design, aerodynamics, propulsion systems" },
        { name: "Centre for Entrepreneurship & Innovation", focus: "Startup incubation, tech commercialization" },
      ],
      stats: { totalPublications: 3200, hIndex: "Faculty H-index > 9 avg", internationalCollaborations: 22 },
    },
    reviews: [
      { author: "Nimra H.", program: "BS Cyber Security", year: "2024", rating: 4.5, text: "Air University's Cyber Security program is the best in Pakistan. Hands-on labs with real-world tools, and the PAF campus environment is very disciplined and safe.", pros: "Best Cyber Security program, Safe campus, Modern labs", cons: "Slightly expensive, Strict rules" },
      { author: "Usman F.", program: "BS Computer Science", year: "2023", rating: 4.3, text: "Great CS program with cutting-edge AI and ML courses. The faculty includes PhDs from top international universities. Location in E-9 is convenient.", pros: "Strong AI/ML focus, E-9 location, Industry connections", cons: "Limited on-campus parking, Hostel space is tight" },
    ],
  },
};

