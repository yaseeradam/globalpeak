const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const crypto = require("crypto");
const dns = require("dns");

try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {
  // Ignore DNS set errors if unsupported
}

// Parse .env.local file manually to avoid dependency issues
try {
  const envPath = path.join(__dirname, "../../.env.local");
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, "utf-8");
    envContent.split(/\r?\n/).forEach((line) => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith("#")) {
        const index = trimmed.indexOf("=");
        if (index !== -1) {
          const key = trimmed.substring(0, index).trim();
          const val = trimmed.substring(index + 1).trim();
          process.env[key] = val;
        }
      }
    });
  }
} catch (err) {
  console.warn("Could not read .env.local file:", err.message);
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("ERROR: MONGODB_URI is not defined in your environment or .env.local file.");
  process.exit(1);
}

const { Schema } = mongoose;

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const iterations = 10000;
  const keyLength = 64;
  const digest = "sha512";
  const key = crypto.pbkdf2Sync(password, salt, iterations, keyLength, digest).toString("hex");
  return `${salt}:${iterations}:${key}`;
}

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["student", "admin"], default: "student" },
  },
  {
    timestamps: true,
  }
);

const UniversitySchema = new Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  location: { type: String, required: true },
  country: { type: String, required: true },
  description: { type: String, required: true },
  coursesCount: { type: Number, default: 0 },
  disciplines: { type: [String], default: [] },
  badgeColor: { type: String },
});

const CourseSchema = new Schema({
  title: { type: String, required: true },
  level: { type: String, required: true },
  duration: { type: String, required: true },
  tuition: { type: String, required: true },
  university: { type: String, required: true },
  country: { type: String, required: true },
  dept: { type: String, required: true },
  description: { type: String, required: true },
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const University = mongoose.models.University || mongoose.model("University", UniversitySchema);
const Course = mongoose.models.Course || mongoose.model("Course", CourseSchema);


const initialUniversities = [
  {
    name: "Biruni University",
    slug: "biruni-university",
    location: "Istanbul",
    country: "Turkey",
    description: "Biruni University is a highly respected private university in Istanbul, particularly well known for its strong focus on health sciences and medical-related programs. Named after the polymath Al-Biruni, it emphasizes research and clinical simulations.",
    coursesCount: 58,
    disciplines: ["Medicine", "Dentistry", "Pharmacy", "Nursing", "Physiotherapy"],
    badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  },
  {
    name: "Istanbul Okan University",
    slug: "okan-university",
    location: "Istanbul",
    country: "Turkey",
    description: "Okan University stands out for its partnerships with major multinational corporations, its modern aviation simulator infrastructure, and its strong focus on engineering and practical business training.",
    coursesCount: 102,
    disciplines: ["Aviation & Flight", "Civil Engineering", "Aerospace Engineering", "AI Sciences", "Business"],
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  },
  {
    name: "Vistula University",
    slug: "vistula-university",
    location: "Warsaw",
    country: "Poland",
    description: "One of Poland's most international universities, Vistula offers double-degree programs, outstanding economics faculties, and high integration with the European Union job market.",
    coursesCount: 42,
    disciplines: ["International Business", "Finance & Accounting", "Computer Science", "Management"],
    badgeColor: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  },
  {
    name: "Wroclaw University of Science",
    slug: "wroclaw-university",
    location: "Wroclaw",
    country: "Poland",
    description: "A premier public technical university in Poland, Wroclaw Tech is highly recognized for engineering research, advanced chemistry, cybernetics, and computer systems engineering.",
    coursesCount: 65,
    disciplines: ["Applied IT", "Mechanical Engineering", "Robotics", "Renewable Energy"],
    badgeColor: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
  },
  {
    name: "City University Malaysia",
    slug: "city-university",
    location: "Petaling Jaya",
    country: "Malaysia",
    description: "City University is a well-established private institution recognized for its affordable, industry-relevant curricula, spacious urban campus, and high graduate employability.",
    coursesCount: 76,
    disciplines: ["Information Technology", "Business Management", "Creative Arts", "Architectural Sciences"],
    badgeColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  },
  {
    name: "Asia Pacific University (APU)",
    slug: "apu-malaysia",
    location: "Kuala Lumpur",
    country: "Malaysia",
    description: "APU is Malaysia's premier technology university. It holds multi-tier cybersecurity awards, features high-tech labs, and has a highly diverse student base from over 130 countries.",
    coursesCount: 94,
    disciplines: ["Cybersecurity", "Data Analytics", "Software Engineering", "FinTech", "Game Dev"],
    badgeColor: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400",
  },
  {
    name: "Coventry University",
    slug: "coventry-uk",
    location: "Coventry",
    country: "United Kingdom",
    description: "A forward-looking modern British university renowned for its student satisfaction, advanced engineering facilities, and highly regarded business school located in the industrial heartlands of England.",
    coursesCount: 120,
    disciplines: ["Business Administration", "Automotive Design", "Media Production", "Public Health"],
    badgeColor: "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400",
  },
];

const initialCourses = [
  {
    title: "General Medicine (MD)",
    level: "Bachelor's",
    duration: "6 Years",
    tuition: "€15,000 / year",
    university: "Biruni University",
    country: "Turkey",
    dept: "Medicine & Health",
    description: "Direct comprehensive medical training featuring clinical internships, robotic simulation surgeries, and intensive hospital residency integrations in Istanbul.",
  },
  {
    title: "Doctor of Dental Surgery (DDS)",
    level: "Bachelor's",
    duration: "5 Years",
    tuition: "€12,000 / year",
    university: "Biruni University",
    country: "Turkey",
    dept: "Medicine & Health",
    description: "State-of-the-art dental clinical simulations, oral pathology studies, orthodontics, and real-patient practice at the university health hospital.",
  },
  {
    title: "B.Sc. Professional Aviation & Flight",
    level: "Bachelor's",
    duration: "4 Years",
    tuition: "$5,500 / year",
    university: "Istanbul Okan University",
    country: "Turkey",
    dept: "Engineering & Tech",
    description: "Combines strict academic aerospace theory with practical flight simulations and real pilot licensing hours in partnership with flight academies.",
  },
  {
    title: "B.Sc. Aerospace Engineering",
    level: "Bachelor's",
    duration: "4 Years",
    tuition: "$4,500 / year",
    university: "Istanbul Okan University",
    country: "Turkey",
    dept: "Engineering & Tech",
    description: "Focuses on fluid dynamics, space engineering, avionics systems, structural materials, and rocket propulsion theories in fully equipped high-tech laboratories.",
  },
  {
    title: "M.Sc. Cybersecurity & Digital Forensics",
    level: "Master's",
    duration: "1.5 Years",
    tuition: "$3,800 / year",
    university: "Asia Pacific University (APU)",
    country: "Malaysia",
    dept: "Computing & IT",
    description: "Advanced defense architecture, penetration testing, malware analysis, ethical hacking, and real-time security operations center (SOC) certifications.",
  },
  {
    title: "B.Sc. Software Engineering (Hons)",
    level: "Bachelor's",
    duration: "3 Years",
    tuition: "$3,200 / year",
    university: "Asia Pacific University (APU)",
    country: "Malaysia",
    dept: "Computing & IT",
    description: "Full-stack development practices, software design patterns, AI integration, compiler designs, and continuous deployment systems modeling.",
  },
  {
    title: "M.Sc. International Finance",
    level: "Master's",
    duration: "2 Years",
    tuition: "€3,000 / year",
    university: "Vistula University",
    country: "Poland",
    dept: "Business & Finance",
    description: "Vetted EU financial frameworks, macro-economics models, investment banking portfolio analysis, and corporate taxation systems in central Warsaw.",
  },
  {
    title: "B.Sc. Artificial Intelligence & Big Data",
    level: "Bachelor's",
    duration: "3.5 Years",
    tuition: "€2,800 / year",
    university: "Wroclaw University of Science",
    country: "Poland",
    dept: "Computing & IT",
    description: "Focuses on deep learning, neural networks, advanced mathematical statistics, data clustering algorithms, and natural language processing.",
  },
  {
    title: "Global MBA",
    level: "Master's",
    duration: "1 Year",
    tuition: "£14,500 / year",
    university: "Coventry University",
    country: "United Kingdom",
    dept: "Business & Finance",
    description: "Accelerated premium leadership training, international supply chain dynamics, business ethics, executive decision simulations, and direct London study-tours.",
  },
];

async function seed() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGODB_URI);
  console.log("Connected successfully!");

  console.log("Cleaning existing collections...");
  await University.deleteMany({});
  await Course.deleteMany({});
  await User.deleteMany({});
  console.log("Collections cleared.");

  console.log("Seeding default admin...");
  const adminPassword = process.env.ADMIN_PASSCODE || "admin123";
  const hashedAdminPassword = hashPassword(adminPassword);
  await User.create({
    name: "System Administrator",
    email: "admin@globalpeak.com",
    password: hashedAdminPassword,
    role: "admin",
  });
  console.log(`Seeded default administrator.
  - Email: admin@globalpeak.com
  - Password: ${adminPassword}`);

  console.log("Seeding universities...");
  const seededUnis = await University.insertMany(initialUniversities);
  console.log(`Seeded ${seededUnis.length} universities.`);

  console.log("Seeding courses...");
  const seededCourses = await Course.insertMany(initialCourses);
  console.log(`Seeded ${seededCourses.length} courses.`);

  console.log("Database successfully seeded with standard Global Peak data!");
  await mongoose.disconnect();
  console.log("Disconnected from database.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding script failed with error:", err);
  process.exit(1);
});
