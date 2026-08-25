export type PostCategory = "question" | "experience" | "review" | "advice" | "news";

export type CommunityPost = {
  id: string;
  author: string;
  avatar: string;
  university: string;
  universityId?: string;
  category: PostCategory;
  title: string;
  content: string;
  likes: number;
  comments: Comment[];
  createdAt: string;
  tags: string[];
  pinned?: boolean;
};

export type Comment = {
  id: string;
  author: string;
  avatar: string;
  content: string;
  likes: number;
  createdAt: string;
};

const categoryLabels: Record<PostCategory, string> = {
  question: "Question",
  experience: "Experience",
  review: "Review",
  advice: "Advice",
  news: "News",
};

export { categoryLabels };

export const communityPosts: CommunityPost[] = [
  {
    id: "p1",
    author: "Ahmed Raza",
    avatar: "AR",
    university: "NUST",
    universityId: "nust",
    category: "experience",
    title: "My first semester at NUST SEECS — what to expect",
    content: "Just completed my first semester in BS Computer Science at NUST SEECS. The workload is intense but manageable if you stay consistent. The campus is beautiful, and the hostels are decent. Pro tip: start your OOP assignments early because the last week is always chaos. The faculty is very supportive, especially in the CS department. AMA!",
    likes: 142,
    comments: [
      { id: "c1", author: "Fatima K.", avatar: "FK", content: "Thanks for sharing! What was your NET score when you got in?", likes: 23, createdAt: "2025-12-02" },
      { id: "c2", author: "Ali Hassan", avatar: "AH", content: "SEECS is amazing! Graduated in 2024. Best decision of my life.", likes: 45, createdAt: "2025-12-03" },
      { id: "c3", author: "Zain M.", avatar: "ZM", content: "How's the hostel food? That's my main concern lol", likes: 18, createdAt: "2025-12-04" },
    ],
    createdAt: "2025-12-01",
    tags: ["NUST", "CS", "First Year", "Hostel Life"],
    pinned: true,
  },
  {
    id: "p2",
    author: "Sara Ahmed",
    avatar: "SA",
    university: "LUMS",
    universityId: "lums",
    category: "review",
    title: "LUMS BSc Economics — Honest Review after 4 years",
    content: "Graduated from LUMS with a BSc Economics degree. The academics are world-class, professors are accessible, and the network you build here is invaluable. The NOP scholarship was a lifesaver for me. However, the social pressure can be overwhelming, and Lahore summers are brutal. Overall rating: 9/10. If you get in, don't hesitate.",
    likes: 98,
    comments: [
      { id: "c4", author: "Usman T.", avatar: "UT", content: "How hard is it to get NOP? My family income is around 15 lakh/year.", likes: 31, createdAt: "2025-11-16" },
      { id: "c5", author: "Hira J.", avatar: "HJ", content: "Currently in 3rd year Economics. Can confirm everything said here!", likes: 22, createdAt: "2025-11-17" },
    ],
    createdAt: "2025-11-15",
    tags: ["LUMS", "Economics", "NOP", "Graduate Review"],
  },
  {
    id: "p3",
    author: "M. Bilal",
    avatar: "MB",
    university: "FAST-NUCES",
    universityId: "fast",
    category: "question",
    title: "FAST Islamabad vs FAST Lahore — which campus is better for CS?",
    content: "I've got admission offers from both FAST Islamabad and FAST Lahore campuses for BS CS. Can anyone who has experience with either campus share their thoughts? I'm looking at: 1) Faculty quality 2) Industry connections 3) Campus environment 4) Hostel facilities. My home city is Peshawar so both would require hostel.",
    likes: 76,
    comments: [
      { id: "c6", author: "Hamza N.", avatar: "HN", content: "Islamabad campus has better industry connections. Many tech companies visit for recruitment drives.", likes: 34, createdAt: "2025-11-21" },
      { id: "c7", author: "Ayesha S.", avatar: "AS", content: "Lahore campus has a bigger alumni network and the campus is more spacious. Both are excellent though.", likes: 28, createdAt: "2025-11-22" },
      { id: "c8", author: "Omar F.", avatar: "OF", content: "I studied at ISB campus. Faculty is top-notch, especially for AI/ML courses.", likes: 19, createdAt: "2025-11-23" },
    ],
    createdAt: "2025-11-20",
    tags: ["FAST", "CS", "Campus Comparison", "Islamabad", "Lahore"],
  },
  {
    id: "p4",
    author: "Hammad Sheikh",
    avatar: "HS",
    university: "IBA Karachi",
    universityId: "iba",
    category: "advice",
    title: "How I prepared for the IBA entry test — complete guide",
    content: "I scored in the top 5% on the IBA entry test last year. Here's my preparation strategy:\n\n1. Start 3 months before the test\n2. Focus on English comprehension — it's the hardest part\n3. Use past papers (available on IBA website)\n4. Practice quantitative reasoning daily\n5. Take at least 5 full-length mock tests\n\nBooks I used: Barron's SAT prep, Zahid Notes IBA past papers, and Khan Academy for math. Good luck everyone!",
    likes: 213,
    comments: [
      { id: "c9", author: "Noor A.", avatar: "NA", content: "This is gold! Saving this post. JazakAllah for sharing.", likes: 56, createdAt: "2025-10-12" },
      { id: "c10", author: "Rabia Z.", avatar: "RZ", content: "How many hours per day did you study?", likes: 12, createdAt: "2025-10-13" },
      { id: "c11", author: "Hammad Sheikh", avatar: "HS", content: "@Rabia around 3-4 hours daily, more on weekends. Consistency is key!", likes: 34, createdAt: "2025-10-13" },
    ],
    createdAt: "2025-10-11",
    tags: ["IBA", "Entry Test", "Preparation Guide", "Tips"],
    pinned: true,
  },
  {
    id: "p5",
    author: "Maham Iqbal",
    avatar: "MI",
    university: "GIKI",
    universityId: "giki",
    category: "experience",
    title: "Life at GIKI as a female student — breaking stereotypes",
    content: "I'm one of the few female students at GIKI, and honestly, it's been an incredible experience. The campus is in a valley surrounded by mountains — absolutely stunning. Yes, the gender ratio is skewed, but the environment is respectful and supportive. The faculty treats everyone equally, and the engineering labs are world-class. The mess food could be better though 😅",
    likes: 167,
    comments: [
      { id: "c12", author: "Sana K.", avatar: "SK", content: "This is so inspiring! I was hesitant to apply but now I definitely will.", likes: 42, createdAt: "2025-09-22" },
      { id: "c13", author: "Daniyal R.", avatar: "DR", content: "GIKI alumni here. The campus location is unmatched. Best 4 years of my life.", likes: 29, createdAt: "2025-09-23" },
    ],
    createdAt: "2025-09-21",
    tags: ["GIKI", "Engineering", "Campus Life", "Women in STEM"],
  },
  {
    id: "p6",
    author: "Zeeshan Ali",
    avatar: "ZA",
    university: "COMSATS",
    universityId: "comsats",
    category: "review",
    title: "COMSATS Islamabad review — best value for money",
    content: "If you're looking for quality education without breaking the bank, COMSATS is the answer. The CS department is solid, the campus is clean, and the fee structure is very reasonable compared to private universities. The Islamabad campus specifically has great faculty members. The only downside is limited parking and sometimes overcrowded classrooms. Overall: 8/10",
    likes: 89,
    comments: [
      { id: "c14", author: "Taha M.", avatar: "TM", content: "Which campus is better for Telecom — ISB or Lahore?", likes: 8, createdAt: "2025-08-16" },
      { id: "c15", author: "Nimra B.", avatar: "NB", content: "Agree 100%. COMSATS gets underrated so much. The faculty for CS is excellent.", likes: 21, createdAt: "2025-08-17" },
    ],
    createdAt: "2025-08-15",
    tags: ["COMSATS", "CS", "Affordable", "Islamabad"],
  },
  {
    id: "p7",
    author: "Dr. Faisal Mahmood",
    avatar: "FM",
    university: "PIEAS",
    universityId: "pieas",
    category: "news",
    title: "PIEAS announces new BS Data Science program for 2026",
    content: "Exciting news! PIEAS has officially announced a new BS Data Science program starting Fall 2026. This will be Pakistan's first dedicated data science bachelor's program at a W1 university. Admission will be through the PIEAS entry test. Given PIEAS's track record, this could become one of the most competitive programs in the country.",
    likes: 245,
    comments: [
      { id: "c16", author: "Kashif R.", avatar: "KR", content: "This is huge! PIEAS CS is already the hardest to get into. Data Science will be insane.", likes: 67, createdAt: "2025-07-06" },
      { id: "c17", author: "Amna W.", avatar: "AW", content: "Will they offer it at the undergrad level only or postgrad too?", likes: 15, createdAt: "2025-07-07" },
    ],
    createdAt: "2025-07-05",
    tags: ["PIEAS", "Data Science", "New Program", "2026"],
  },
  {
    id: "p8",
    author: "Kamran Yousaf",
    avatar: "KY",
    university: "NED University",
    universityId: "ned",
    category: "question",
    title: "NED vs MUET — which is better for Civil Engineering?",
    content: "I'm from interior Sindh and want to pursue Civil Engineering. I have offers from both NED Karachi and MUET Jamshoro. NED has better ranking but MUET is closer to home and cheaper. What would you recommend? Specifically interested in: faculty quality, lab equipment, job placement after graduation, and campus environment.",
    likes: 54,
    comments: [
      { id: "c18", author: "Irfan P.", avatar: "IP", content: "NED without doubt. The industry connections in Karachi are unmatched for Civil Eng.", likes: 23, createdAt: "2025-06-20" },
      { id: "c19", author: "Shahid A.", avatar: "SA2", content: "MUET alumni here. Don't underestimate MUET — the Civil department is excellent and cheaper.", likes: 19, createdAt: "2025-06-21" },
    ],
    createdAt: "2025-06-19",
    tags: ["NED", "MUET", "Civil Engineering", "Sindh"],
  },
  {
    id: "p9",
    author: "Aisha Malik",
    avatar: "AM",
    university: "Aga Khan University",
    universityId: "aku",
    category: "experience",
    title: "Surviving MBBS at AKU — the real truth",
    content: "AKU MBBS is not for the faint-hearted. The curriculum is Problem-Based Learning (PBL), which means you learn through clinical cases from day one. It's exhausting but incredibly rewarding. The hospital exposure is unparalleled — you're seeing real patients from first year. The fee is steep but the financial aid office is very helpful. If you want to be a doctor, AKU is Pakistan's Harvard of medicine.",
    likes: 178,
    comments: [
      { id: "c20", author: "Hassan Q.", avatar: "HQ", content: "What was your study routine like during exam weeks?", likes: 14, createdAt: "2025-05-12" },
      { id: "c21", author: "Aisha Malik", avatar: "AM", content: "@Hassan 12-14 hours/day during exam season. But regular weeks are more balanced, maybe 6-8 hours.", likes: 31, createdAt: "2025-05-13" },
    ],
    createdAt: "2025-05-11",
    tags: ["AKU", "MBBS", "Medical", "PBL"],
  },
  {
    id: "p10",
    author: "Rehan Chaudhry",
    avatar: "RC",
    university: "UET Lahore",
    universityId: "uet-lahore",
    category: "advice",
    title: "UET Lahore ECAT preparation — from 62% to top 200",
    content: "I initially got 62% in my first ECAT attempt. After improving my preparation strategy, I scored in the top 200 in my second attempt. Here's what changed:\n\n1. Solved Dogar's ECAT book cover to cover (twice)\n2. Focused on Physics MCQs — they carry the most weight\n3. Practiced math speed — time management is everything\n4. Joined a study group of 4 students\n5. Took past papers under timed conditions\n\nDon't give up if your first attempt doesn't go well!",
    likes: 156,
    comments: [
      { id: "c22", author: "Saad M.", avatar: "SM", content: "Motivating story bhai! What department did you get into?", likes: 22, createdAt: "2025-04-16" },
      { id: "c23", author: "Rehan Chaudhry", avatar: "RC", content: "@Saad I got into Electrical Engineering. My first choice was CS but EE turned out to be amazing.", likes: 18, createdAt: "2025-04-17" },
    ],
    createdAt: "2025-04-15",
    tags: ["UET", "ECAT", "Preparation", "Engineering"],
  },
  {
    id: "p11",
    author: "Nimra Hassan",
    avatar: "NH",
    university: "Air University",
    category: "review",
    title: "Air University Cyber Security program — worth it?",
    content: "Enrolled in Air University's BS Cyber Security. The curriculum is modern and covers hands-on labs with Kali Linux, Wireshark, and penetration testing. Faculty includes industry professionals from military and corporate backgrounds. The campus in E-9 Islamabad is well-maintained. Fee is around 250K/year which is reasonable for the quality. Recommended if you're into security.",
    likes: 67,
    comments: [
      { id: "c24", author: "Usama F.", avatar: "UF", content: "How are the job prospects after graduation?", likes: 11, createdAt: "2025-03-22" },
    ],
    createdAt: "2025-03-21",
    tags: ["Air University", "Cyber Security", "Islamabad"],
  },
  {
    id: "p12",
    author: "Junaid Shaikh",
    avatar: "JS",
    university: "Dow Medical",
    universityId: "dow",
    category: "experience",
    title: "Dow Medical College vs KEMU — a comparison from someone who considered both",
    content: "I got admission at both Dow and KEMU. After extensive research and visiting both campuses, I chose Dow. Reasons: Karachi has more hospital affiliations, the clinical exposure is broader, and the research opportunities are better. KEMU has tradition and heritage on its side, plus Lahore is arguably more livable. Both are excellent — you can't go wrong with either.",
    likes: 134,
    comments: [
      { id: "c25", author: "Saba N.", avatar: "SN", content: "As a KEMU grad, I respect this comparison. Both are top-tier.", likes: 38, createdAt: "2025-02-15" },
    ],
    createdAt: "2025-02-14",
    tags: ["Dow", "KEMU", "Medical", "Comparison"],
  },
];
