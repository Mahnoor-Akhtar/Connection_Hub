export type AdmissionStatus = "open" | "closing-soon" | "closed" | "upcoming";

export type AdmissionEntry = {
  universityId: string;
  universityName: string;
  shortName: string;
  city: string;
  province: string;
  status: AdmissionStatus;
  semester: string;
  programs: string[];
  deadline: string; // ISO date
  applyUrl: string;
  meritBased: boolean;
  entryTestRequired: boolean;
};

export type MeritListEntry = {
  universityId: string;
  universityName: string;
  shortName: string;
  program: string;
  year: number;
  closingMerit: number;
  listType: "1st Merit" | "2nd Merit" | "3rd Merit" | "Self-Finance";
};

export type ScholarshipEntry = {
  id: string;
  name: string;
  provider: string;
  type: "Need-Based" | "Merit-Based" | "Sports" | "Government" | "International";
  coverage: string;
  eligibility: string;
  deadline: string;
  universities: string[];
  url: string;
};

// Admissions data — dynamic dates relative to current year
const currentYear = new Date().getFullYear();
const month = new Date().getMonth();
const semester = month >= 6 ? "Fall" : "Spring";
const nextSemester = semester === "Fall" ? "Spring" : "Fall";
const deadlineYear = semester === "Fall" ? currentYear : currentYear;

function d(m: number, day: number) {
  return `${deadlineYear}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export const admissions: AdmissionEntry[] = [
  // Open admissions
  { universityId: "nust", universityName: "National University of Sciences & Technology", shortName: "NUST", city: "Islamabad", province: "Islamabad", status: "open", semester: `${semester} ${deadlineYear}`, programs: ["Engineering", "CS", "Business", "Architecture", "Medicine"], deadline: d(8, 15), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "lums", universityName: "Lahore University of Management Sciences", shortName: "LUMS", city: "Lahore", province: "Punjab", status: "open", semester: `${semester} ${deadlineYear}`, programs: ["CS", "MBA", "Economics", "Law", "EE", "Biology"], deadline: d(7, 31), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "fast", universityName: "FAST-NUCES", shortName: "FAST", city: "Multiple Cities", province: "Punjab", status: "open", semester: `${semester} ${deadlineYear}`, programs: ["CS", "AI", "Software Eng.", "Data Science", "EE"], deadline: d(8, 20), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "comsats", universityName: "COMSATS University Islamabad", shortName: "COMSATS", city: "Multiple Cities", province: "Islamabad", status: "open", semester: `${semester} ${deadlineYear}`, programs: ["CS", "Telecom", "Business", "Mathematics", "Pharmacy"], deadline: d(8, 31), applyUrl: "#", meritBased: true, entryTestRequired: false },
  { universityId: "iba", universityName: "Institute of Business Administration", shortName: "IBA Karachi", city: "Karachi", province: "Sindh", status: "open", semester: `${semester} ${deadlineYear}`, programs: ["BBA", "MBA", "CS", "Economics"], deadline: d(7, 15), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "pieas", universityName: "Pakistan Institute of Engineering & Applied Sciences", shortName: "PIEAS", city: "Islamabad", province: "Islamabad", status: "open", semester: `${semester} ${deadlineYear}`, programs: ["Nuclear Eng.", "Physics", "CS", "Mathematics", "EE"], deadline: d(7, 30), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "giki", universityName: "Ghulam Ishaq Khan Institute", shortName: "GIKI", city: "Topi", province: "KPK", status: "open", semester: `${semester} ${deadlineYear}`, programs: ["Engineering", "CS", "Management Sciences"], deadline: d(8, 10), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "itu", universityName: "Information Technology University", shortName: "ITU", city: "Lahore", province: "Punjab", status: "open", semester: `${semester} ${deadlineYear}`, programs: ["CS", "Data Science", "AI", "EE", "Business"], deadline: d(8, 25), applyUrl: "#", meritBased: true, entryTestRequired: true },

  // Closing soon
  { universityId: "ned", universityName: "NED University of Engineering & Technology", shortName: "NED", city: "Karachi", province: "Sindh", status: "closing-soon", semester: `${semester} ${deadlineYear}`, programs: ["Civil", "CS", "Architecture", "Electronics"], deadline: d(7, 10), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "aku", universityName: "Aga Khan University", shortName: "AKU", city: "Karachi", province: "Sindh", status: "closing-soon", semester: `${semester} ${deadlineYear}`, programs: ["MBBS", "Nursing", "Research", "Education"], deadline: d(7, 5), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "kemu", universityName: "King Edward Medical University", shortName: "KEMU", city: "Lahore", province: "Punjab", status: "closing-soon", semester: `${semester} ${deadlineYear}`, programs: ["MBBS", "Dentistry", "Nursing"], deadline: d(7, 8), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "dow", universityName: "Dow University of Health Sciences", shortName: "DUHS", city: "Karachi", province: "Sindh", status: "closing-soon", semester: `${semester} ${deadlineYear}`, programs: ["MBBS", "Dentistry", "Nursing", "Pharmacy"], deadline: d(7, 12), applyUrl: "#", meritBased: true, entryTestRequired: true },

  // Upcoming
  { universityId: "air", universityName: "Air University", shortName: "AU", city: "Islamabad", province: "Islamabad", status: "upcoming", semester: `${nextSemester} ${deadlineYear + (semester === "Fall" ? 1 : 0)}`, programs: ["CS", "Engineering", "Business", "AI"], deadline: d(12, 15), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "bahria", universityName: "Bahria University", shortName: "BU", city: "Islamabad", province: "Islamabad", status: "upcoming", semester: `${nextSemester} ${deadlineYear + (semester === "Fall" ? 1 : 0)}`, programs: ["CS", "Business", "Engineering", "Law"], deadline: d(12, 31), applyUrl: "#", meritBased: true, entryTestRequired: false },
  { universityId: "uet-lahore", universityName: "University of Engineering & Technology Lahore", shortName: "UET Lahore", city: "Lahore", province: "Punjab", status: "upcoming", semester: `${nextSemester} ${deadlineYear + (semester === "Fall" ? 1 : 0)}`, programs: ["Civil", "Electrical", "Mechanical", "CS"], deadline: d(11, 30), applyUrl: "#", meritBased: true, entryTestRequired: true },
  { universityId: "namal", universityName: "Namal University", shortName: "Namal", city: "Mianwali", province: "Punjab", status: "upcoming", semester: `${nextSemester} ${deadlineYear + (semester === "Fall" ? 1 : 0)}`, programs: ["CS", "Mathematics", "Economics", "Biology"], deadline: d(12, 20), applyUrl: "#", meritBased: true, entryTestRequired: true },

  // Closed
  { universityId: "quaid-i-azam", universityName: "Quaid-i-Azam University", shortName: "QAU", city: "Islamabad", province: "Islamabad", status: "closed", semester: `Spring ${deadlineYear}`, programs: ["Physics", "Chemistry", "Biology", "Economics", "History"], deadline: d(2, 28), applyUrl: "#", meritBased: true, entryTestRequired: false },
  { universityId: "punjab-university", universityName: "University of the Punjab", shortName: "PU", city: "Lahore", province: "Punjab", status: "closed", semester: `Spring ${deadlineYear}`, programs: ["Law", "Commerce", "Arts", "Medicine", "Engineering"], deadline: d(3, 15), applyUrl: "#", meritBased: true, entryTestRequired: false },
  { universityId: "uok", universityName: "University of Karachi", shortName: "KU", city: "Karachi", province: "Sindh", status: "closed", semester: `Spring ${deadlineYear}`, programs: ["Pharmacy", "CS", "Law", "Commerce", "Arts"], deadline: d(3, 1), applyUrl: "#", meritBased: true, entryTestRequired: false },
  { universityId: "iiui", universityName: "International Islamic University Islamabad", shortName: "IIUI", city: "Islamabad", province: "Islamabad", status: "closed", semester: `Spring ${deadlineYear}`, programs: ["Islamic Studies", "Law", "CS", "Engineering"], deadline: d(2, 15), applyUrl: "#", meritBased: true, entryTestRequired: false },
];

export const meritLists: MeritListEntry[] = [
  // NUST
  { universityId: "nust", universityName: "NUST", shortName: "NUST", program: "Computer Science", year: 2025, closingMerit: 91.2, listType: "1st Merit" },
  { universityId: "nust", universityName: "NUST", shortName: "NUST", program: "Computer Science", year: 2025, closingMerit: 88.5, listType: "2nd Merit" },
  { universityId: "nust", universityName: "NUST", shortName: "NUST", program: "Electrical Engineering", year: 2025, closingMerit: 87.3, listType: "1st Merit" },
  { universityId: "nust", universityName: "NUST", shortName: "NUST", program: "Mechanical Engineering", year: 2025, closingMerit: 84.1, listType: "1st Merit" },
  { universityId: "nust", universityName: "NUST", shortName: "NUST", program: "Business Administration", year: 2025, closingMerit: 82.0, listType: "1st Merit" },
  // LUMS
  { universityId: "lums", universityName: "LUMS", shortName: "LUMS", program: "Computer Science", year: 2025, closingMerit: 89.5, listType: "1st Merit" },
  { universityId: "lums", universityName: "LUMS", shortName: "LUMS", program: "MBA", year: 2025, closingMerit: 85.0, listType: "1st Merit" },
  { universityId: "lums", universityName: "LUMS", shortName: "LUMS", program: "Economics", year: 2025, closingMerit: 86.2, listType: "1st Merit" },
  { universityId: "lums", universityName: "LUMS", shortName: "LUMS", program: "Law", year: 2025, closingMerit: 87.8, listType: "1st Merit" },
  // FAST
  { universityId: "fast", universityName: "FAST-NUCES", shortName: "FAST", program: "Computer Science", year: 2025, closingMerit: 84.0, listType: "1st Merit" },
  { universityId: "fast", universityName: "FAST-NUCES", shortName: "FAST", program: "Computer Science", year: 2025, closingMerit: 79.5, listType: "2nd Merit" },
  { universityId: "fast", universityName: "FAST-NUCES", shortName: "FAST", program: "AI", year: 2025, closingMerit: 82.3, listType: "1st Merit" },
  { universityId: "fast", universityName: "FAST-NUCES", shortName: "FAST", program: "Software Engineering", year: 2025, closingMerit: 80.1, listType: "1st Merit" },
  // GIKI
  { universityId: "giki", universityName: "GIKI", shortName: "GIKI", program: "Engineering", year: 2025, closingMerit: 86.0, listType: "1st Merit" },
  { universityId: "giki", universityName: "GIKI", shortName: "GIKI", program: "Computer Science", year: 2025, closingMerit: 88.5, listType: "1st Merit" },
  // IBA
  { universityId: "iba", universityName: "IBA Karachi", shortName: "IBA", program: "BBA", year: 2025, closingMerit: 85.0, listType: "1st Merit" },
  { universityId: "iba", universityName: "IBA Karachi", shortName: "IBA", program: "Computer Science", year: 2025, closingMerit: 87.2, listType: "1st Merit" },
  // PIEAS
  { universityId: "pieas", universityName: "PIEAS", shortName: "PIEAS", program: "Nuclear Engineering", year: 2025, closingMerit: 90.0, listType: "1st Merit" },
  { universityId: "pieas", universityName: "PIEAS", shortName: "PIEAS", program: "Computer Science", year: 2025, closingMerit: 92.5, listType: "1st Merit" },
  // NED
  { universityId: "ned", universityName: "NED University", shortName: "NED", program: "Computer Science", year: 2025, closingMerit: 83.0, listType: "1st Merit" },
  { universityId: "ned", universityName: "NED University", shortName: "NED", program: "Civil Engineering", year: 2025, closingMerit: 78.5, listType: "1st Merit" },
  // COMSATS
  { universityId: "comsats", universityName: "COMSATS", shortName: "COMSATS", program: "Computer Science", year: 2025, closingMerit: 76.0, listType: "1st Merit" },
  { universityId: "comsats", universityName: "COMSATS", shortName: "COMSATS", program: "Business", year: 2025, closingMerit: 70.0, listType: "1st Merit" },
  // 2024 entries
  { universityId: "nust", universityName: "NUST", shortName: "NUST", program: "Computer Science", year: 2024, closingMerit: 90.8, listType: "1st Merit" },
  { universityId: "lums", universityName: "LUMS", shortName: "LUMS", program: "Computer Science", year: 2024, closingMerit: 88.9, listType: "1st Merit" },
  { universityId: "fast", universityName: "FAST-NUCES", shortName: "FAST", program: "Computer Science", year: 2024, closingMerit: 82.5, listType: "1st Merit" },
  { universityId: "giki", universityName: "GIKI", shortName: "GIKI", program: "Engineering", year: 2024, closingMerit: 85.2, listType: "1st Merit" },
  { universityId: "pieas", universityName: "PIEAS", shortName: "PIEAS", program: "Computer Science", year: 2024, closingMerit: 91.8, listType: "1st Merit" },
];

export const scholarships: ScholarshipEntry[] = [
  { id: "hec-need", name: "HEC Need-Based Scholarship", provider: "Higher Education Commission", type: "Need-Based", coverage: "Full tuition + stipend", eligibility: "Family income < PKR 45,000/month, min 60% marks", deadline: d(9, 30), universities: ["All HEC recognized universities"], url: "#" },
  { id: "ehsaas", name: "Ehsaas Undergraduate Scholarship", provider: "Government of Pakistan", type: "Need-Based", coverage: "Full tuition + living allowance", eligibility: "Ehsaas-eligible families, admitted to public university", deadline: d(10, 15), universities: ["All public universities"], url: "#" },
  { id: "peef", name: "Punjab Educational Endowment Fund", provider: "Government of Punjab", type: "Need-Based", coverage: "Full tuition", eligibility: "Punjab domicile, family income < PKR 30,000/month", deadline: d(9, 15), universities: ["All Punjab universities"], url: "#" },
  { id: "nust-merit", name: "NUST Merit Scholarship", provider: "NUST", type: "Merit-Based", coverage: "50-100% tuition waiver", eligibility: "Top NET scorers, min 85% in FSc/A-Levels", deadline: d(8, 15), universities: ["NUST"], url: "#" },
  { id: "lums-nop", name: "LUMS National Outreach Programme", provider: "LUMS", type: "Need-Based", coverage: "Full tuition + boarding + stipend", eligibility: "Family income < PKR 200,000/year, min 80% in FSc", deadline: d(3, 31), universities: ["LUMS"], url: "#" },
  { id: "fast-scholarship", name: "FAST Merit Scholarship", provider: "FAST-NUCES", type: "Merit-Based", coverage: "25-100% tuition waiver", eligibility: "Top NU-Test scorers per campus", deadline: d(8, 20), universities: ["FAST-NUCES"], url: "#" },
  { id: "iba-talent", name: "IBA Talent Hunt Programme", provider: "IBA Karachi", type: "Need-Based", coverage: "Full tuition + stipend", eligibility: "Government school students, min 80% marks", deadline: d(6, 30), universities: ["IBA Karachi"], url: "#" },
  { id: "giki-scholarship", name: "GIKI Financial Assistance", provider: "GIKI", type: "Need-Based", coverage: "Up to 100% tuition", eligibility: "Admitted students with financial need", deadline: d(8, 10), universities: ["GIKI"], url: "#" },
  { id: "sindh-endowment", name: "Sindh Endowment Fund Scholarship", provider: "Government of Sindh", type: "Need-Based", coverage: "Full tuition", eligibility: "Sindh domicile, family income < PKR 25,000/month", deadline: d(10, 1), universities: ["All Sindh universities"], url: "#" },
  { id: "hec-overseas", name: "HEC Overseas Scholarship", provider: "Higher Education Commission", type: "Merit-Based", coverage: "Full funding abroad", eligibility: "Pakistani national, completed MS/MPhil, GRE score required", deadline: d(4, 30), universities: ["International"], url: "#" },
  { id: "balochistan-scholarship", name: "Balochistan Educational Scholarship", provider: "Government of Balochistan", type: "Need-Based", coverage: "Full tuition", eligibility: "Balochistan domicile, min 60% marks", deadline: d(9, 30), universities: ["All Balochistan universities"], url: "#" },
  { id: "kpk-endowment", name: "KPK Higher Education Endowment", provider: "Government of KPK", type: "Need-Based", coverage: "Full tuition", eligibility: "KPK domicile, need-based", deadline: d(9, 15), universities: ["All KPK universities"], url: "#" },
  { id: "usaid-mesp", name: "USAID Merit & Needs Scholarship", provider: "USAID", type: "Merit-Based", coverage: "Full tuition + living expenses", eligibility: "Pakistani women, underserved areas, min 70% marks", deadline: d(5, 31), universities: ["Partner universities"], url: "#" },
  { id: "comsats-fee-waiver", name: "COMSATS Fee Waiver", provider: "COMSATS", type: "Merit-Based", coverage: "25-50% tuition waiver", eligibility: "CGPA 3.5+", deadline: d(8, 31), universities: ["COMSATS"], url: "#" },
  { id: "sports", name: "HEC Sports Scholarship", provider: "Higher Education Commission", type: "Sports", coverage: "Full tuition + sports kit", eligibility: "National/provincial level athletes", deadline: d(9, 30), universities: ["All HEC recognized universities"], url: "#" },
];
