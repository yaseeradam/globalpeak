import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/globalpeak";

/**
 * Global cached mongoose connection
 */
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function autoSeed(conn: typeof mongoose) {
  try {
    const User = conn.models.User || conn.model("User", new mongoose.Schema({
      name: String, email: { type: String, unique: true }, password: String, role: String,
    }));

    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log("[MongoDB] Auto-seeding initial database data...");
      const crypto = await import("crypto");

      const salt = crypto.randomBytes(16).toString("hex");
      const key = crypto.pbkdf2Sync("admin123", salt, 10000, 64, "sha512").toString("hex");
      const hashedPassword = `${salt}:10000:${key}`;

      await User.create({
        name: "System Administrator",
        email: "admin@globalpeak.com",
        password: hashedPassword,
        role: "admin",
      });

      const University = conn.models.University || conn.model("University", new mongoose.Schema({
        name: String, slug: String, location: String, country: String, description: String, coursesCount: Number, disciplines: [String],
      }));

      await University.insertMany([
        {
          name: "Biruni University", slug: "biruni-university", location: "Istanbul", country: "Turkey",
          description: "Biruni University is a highly respected private university in Istanbul, focused on health sciences, medicine, dentistry, and pharmacy.",
          coursesCount: 58, disciplines: ["Medicine", "Dentistry", "Pharmacy", "Nursing", "Physiotherapy"],
        },
        {
          name: "Istanbul Okan University", slug: "okan-university", location: "Istanbul", country: "Turkey",
          description: "Okan University offers world-class aviation, aerospace engineering, civil engineering, and business programs.",
          coursesCount: 102, disciplines: ["Aviation & Flight", "Civil Engineering", "Aerospace Engineering", "AI Sciences", "Business"],
        },
        {
          name: "Asia Pacific University (APU)", slug: "apu-malaysia", location: "Kuala Lumpur", country: "Malaysia",
          description: "Premier technology university in Malaysia known for cybersecurity, software engineering, and data analytics.",
          coursesCount: 94, disciplines: ["Cybersecurity", "Data Analytics", "Software Engineering", "FinTech"],
        },
      ]);

      const Course = conn.models.Course || conn.model("Course", new mongoose.Schema({
        title: String, level: String, duration: String, tuition: String, university: String, country: String, dept: String, description: String,
      }));

      await Course.insertMany([
        {
          title: "General Medicine (MD)", level: "Bachelor's", duration: "6 Years", tuition: "€15,000 / year",
          university: "Biruni University", country: "Turkey", dept: "Medicine & Health",
          description: "Comprehensive medical training featuring clinical internships and robotic simulation surgeries.",
        },
        {
          title: "B.Sc. Professional Aviation & Flight", level: "Bachelor's", duration: "4 Years", tuition: "$5,500 / year",
          university: "Istanbul Okan University", country: "Turkey", dept: "Engineering & Tech",
          description: "Combines academic aerospace theory with practical flight simulations and real pilot licensing hours.",
        },
        {
          title: "M.Sc. Cybersecurity & Digital Forensics", level: "Master's", duration: "1.5 Years", tuition: "$3,800 / year",
          university: "Asia Pacific University (APU)", country: "Malaysia", dept: "Computing & IT",
          description: "Advanced defense architecture, penetration testing, malware analysis, and ethical hacking.",
        },
      ]);
      console.log("[MongoDB] Auto-seeding completed successfully!");
    }
  } catch (seedErr) {
    console.warn("[MongoDB] Auto-seeding skipped or failed:", seedErr);
  }
}

async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 3000,
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then(async (m) => {
        console.log("[MongoDB] Connected to live MongoDB server.");
        await autoSeed(m);
        return m;
      })
      .catch(async (primaryErr) => {
        console.warn("[MongoDB] Primary database connection failed. Initializing MongoMemoryServer fallback...", primaryErr.message);
        try {
          const { MongoMemoryServer } = await import("mongodb-memory-server");
          const mongod = await MongoMemoryServer.create();
          const uri = mongod.getUri();
          console.log("[MongoDB] MongoMemoryServer running at:", uri);
          const m = await mongoose.connect(uri, { bufferCommands: false });
          await autoSeed(m);
          return m;
        } catch (fallbackErr: any) {
          console.error("[MongoDB] MongoMemoryServer fallback failed:", fallbackErr);
          throw primaryErr;
        }
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectToDatabase;
