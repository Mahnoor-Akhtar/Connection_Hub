import { type University, universities } from "./universities";
import { type UniversityProfile, universityProfiles } from "./universityProfiles";

/**
 * Generates a basic profile from the universities list data
 * when a hand-crafted profile doesn't exist.
 */
export function getUniversityProfile(id: string): UniversityProfile | null {
  // Check for hand-crafted profile first
  if (universityProfiles[id]) return universityProfiles[id];

  // Find in universities list
  const uni = universities.find(
    (u) => u.id === id || u.detailUrl === `/university/${id}`
  );
  if (!uni) return null;

  // Generate a basic profile from available data
  return generateProfile(uni);
}

function generateProfile(uni: University): UniversityProfile {
  const programSchools = groupPrograms(uni.programs);

  return {
    id: uni.id,
    name: uni.name,
    shortName: uni.shortName,
    established: uni.established,
    type: uni.category,
    city: uni.city,
    province: uni.province,
    address: `${uni.city}, ${uni.province}, Pakistan`,
    website: `https://www.${uni.shortName.toLowerCase().replace(/[^a-z0-9]/g, "")}.edu.pk`,
    phone: "+92-XXX-XXXXXXX",
    email: `info@${uni.shortName.toLowerCase().replace(/[^a-z0-9]/g, "")}.edu.pk`,
    vc: "—",
    hecRank: uni.hecRank,
    rating: uni.rating,
    totalReviews: uni.reviews,
    accreditation: `HEC ${uni.hecRank} Recognized`,
    stats: {
      programs: uni.programs.length * 4,
      faculty: Math.round(uni.students / 15),
      students: uni.students,
      researchPapers: Math.round(uni.students * 0.3),
      alumni: Math.round(uni.students * 5),
    },
    rankings: {
      HEC: uni.hecRank,
      "Category": uni.category,
    },
    about: `${uni.name} (${uni.shortName}) is a ${uni.category.toLowerCase()} university located in ${uni.city}, ${uni.province}. Established in ${uni.established}, it is an HEC ${uni.hecRank} recognized institution with approximately ${uni.students.toLocaleString()} students enrolled across various programs.`,
    vision: `To be a leading institution of higher education in Pakistan, producing graduates who contribute to national and global progress.`,
    mission: `${uni.shortName} is committed to providing quality education, fostering research and innovation, and developing skilled professionals who serve society.`,
    achievements: [
      `HEC ${uni.hecRank} recognized institution`,
      `Established in ${uni.established}`,
      `${uni.students.toLocaleString()}+ enrolled students`,
      `Offering programs in ${uni.programs.join(", ")}`,
      ...(uni.scholarship ? ["Scholarship programs available"] : []),
      ...(uni.hostel ? ["On-campus hostel facilities"] : []),
    ],
    notableAlumni: [],
    schools: programSchools,
    admissions: {
      status: "Check University Website",
      deadline: "Visit university website for current deadlines",
      entryTest: uni.hecRank === "W1" || uni.hecRank === "W2" ? "Required (University Entry Test / NAT / SAT)" : "NAT / University Test",
      meritHistory: [
        { year: "2024", aggregate: "Varies by program" },
        { year: "2023", aggregate: "Varies by program" },
      ],
      documents: [
        "Matric/O-Level Certificate",
        "Intermediate/A-Level Certificate",
        "CNIC/B-Form Copy",
        "Passport Size Photographs",
        "Domicile Certificate",
        "Entry Test Result",
      ],
      feeStructure: {
        "Tuition (per semester)": uni.feeRange,
      },
      scholarships: uni.scholarship
        ? [
            { name: "Merit Scholarship", type: "Merit-Based", coverage: "Up to 100% tuition waiver" },
            { name: "Need-Based Aid", type: "Need-Based", coverage: "Partial fee waiver" },
          ]
        : [],
    },
    campusLife: {
      hostel: {
        boys: {
          capacity: uni.hostel ? Math.round(uni.students * 0.15) : 0,
          fee: uni.hostel ? "Contact university" : "N/A",
          amenities: uni.hostel ? ["Wi-Fi", "Mess", "Common Room", "Laundry"] : [],
        },
        girls: {
          capacity: uni.hostel ? Math.round(uni.students * 0.1) : 0,
          fee: uni.hostel ? "Contact university" : "N/A",
          amenities: uni.hostel ? ["Wi-Fi", "Mess", "Common Room", "Laundry"] : [],
        },
      },
      transport: uni.transport ? "University transport available on multiple routes" : "No dedicated transport",
      dining: ["Cafeteria", "Canteen"],
      sports: ["Cricket", "Football", "Badminton", "Table Tennis"],
      societies: ["Literary Society", "Dramatic Society", "Sports Society", "Community Service"],
      events: [
        { name: "Annual Convocation", description: "Graduation ceremony for completing students" },
        { name: "Sports Gala", description: "Annual inter-department sports competition" },
      ],
    },
    research: {
      centers: [
        { name: "Research & Development", focus: "Applied research across departments" },
      ],
      stats: {
        totalPublications: Math.round(uni.students * 0.3),
        hIndex: "—",
        internationalCollaborations: Math.round(uni.students * 0.01),
      },
    },
    reviews: [
      {
        author: "Student",
        program: uni.programs[0] || "General",
        year: "2024",
        rating: uni.rating,
        text: `${uni.shortName} provides a solid educational experience with good facilities and supportive faculty.`,
        pros: `${uni.category} institution, HEC ${uni.hecRank} ranked, ${uni.programs.length} program areas`,
        cons: "Visit campus to learn more",
      },
    ],
  };
}

function groupPrograms(programs: string[]): UniversityProfile["schools"] {
  const schoolMap: Record<string, string[]> = {};

  for (const prog of programs) {
    const lower = prog.toLowerCase();
    let school = "General Studies";

    if (lower.includes("cs") || lower.includes("computer") || lower.includes("ai") || lower.includes("software") || lower.includes("it") || lower.includes("data") || lower.includes("cyber")) {
      school = "School of Computing & IT";
    } else if (lower.includes("engineer") || lower.includes("civil") || lower.includes("electric") || lower.includes("mechani") || lower.includes("chemical") || lower.includes("telecom") || lower.includes("mining") || lower.includes("petroleum") || lower.includes("textile")) {
      school = "School of Engineering";
    } else if (lower.includes("mbbs") || lower.includes("medical") || lower.includes("pharma") || lower.includes("nursing") || lower.includes("dental") || lower.includes("health") || lower.includes("bds")) {
      school = "School of Health Sciences";
    } else if (lower.includes("business") || lower.includes("mba") || lower.includes("commerce") || lower.includes("accounting") || lower.includes("finance") || lower.includes("management") || lower.includes("economics")) {
      school = "School of Business & Management";
    } else if (lower.includes("law") || lower.includes("llb")) {
      school = "School of Law";
    } else if (lower.includes("art") || lower.includes("design") || lower.includes("media") || lower.includes("architecture")) {
      school = "School of Arts & Design";
    } else if (lower.includes("social") || lower.includes("psych") || lower.includes("education") || lower.includes("islamic") || lower.includes("english") || lower.includes("urdu") || lower.includes("history") || lower.includes("politic")) {
      school = "School of Humanities & Social Sciences";
    } else if (lower.includes("science") || lower.includes("math") || lower.includes("physics") || lower.includes("chemistry") || lower.includes("biology") || lower.includes("biotech") || lower.includes("environment") || lower.includes("geology") || lower.includes("botany") || lower.includes("zoology")) {
      school = "School of Natural Sciences";
    } else if (lower.includes("agriculture") || lower.includes("veterinary") || lower.includes("food")) {
      school = "School of Agriculture & Life Sciences";
    }

    if (!schoolMap[school]) schoolMap[school] = [];
    schoolMap[school].push(prog);
  }

  return Object.entries(schoolMap).map(([name, progs]) => ({
    name,
    programs: progs.map((p) => ({ name: p, duration: "4 years", credits: 130 })),
  }));
}
