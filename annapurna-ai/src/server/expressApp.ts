import express from "express";
import cors from "cors";
import { z } from "zod";
import serverless from "serverless-http";
import type { NextApiRequest, NextApiResponse } from "next";
import { connectToDatabase } from "./db";
import { User } from "./models/User";
import { authenticate, AuthedRequest } from "./utils/middleware";
import { comparePassword, generateToken, hashPassword } from "./utils/auth";

const app = express();

app.use(
  cors({
    origin: "*",
  }),
);
app.use(express.json());

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  age: z.number().int().nonnegative(),
  gender: z.enum(["male", "female", "non_binary", "prefer_not_to_say"]),
});

const profileSchema = z.object({
  height: z.number().positive(),
  weight: z.number().positive(),
  activityLevel: z.enum(["sedentary", "light", "moderate", "active", "very_active"]),
  diseases: z.array(z.string()).default([]),
});

const statsSchema = z.object({
  waterIntake: z.number().min(0),
  calories: z.number().min(0),
  sleep: z.number().min(0),
  weight: z.number().min(0),
});

const diseaseFoods: Record<
  string,
  {
    name: string;
    description: string;
    benefits: string[];
  }[]
> = {
  diabetes: [
    {
      name: "Fenugreek Seeds (Methi)",
      description: "Soaked fenugreek seeds help regulate blood sugar levels.",
      benefits: ["Rich in soluble fiber", "Improves insulin sensitivity", "Balances digestion"],
    },
    {
      name: "Bitter Gourd (Karela) Juice",
      description: "Traditional Ayurvedic tonic for pancreatic health.",
      benefits: ["Contains polypeptide-p", "Supports glucose metabolism"],
    },
  ],
  hypertension: [
    {
      name: "Garlic & Tulsi Decoction",
      description: "Warm decoction that helps reduce blood pressure and improves circulation.",
      benefits: ["Natural vasodilator", "Rich in antioxidants"],
    },
    {
      name: "Amla (Indian Gooseberry)",
      description: "Daily amla juice strengthens heart muscles and reduces cholesterol.",
      benefits: ["Vitamin C powerhouse", "Balances pitta dosha"],
    },
  ],
  obesity: [
    {
      name: "Triphala Infusion",
      description: "Evening drink that aids digestion and gentle detox.",
      benefits: ["Supports metabolism", "Reduces ama (toxins)"],
    },
    {
      name: "Millet Khichdi",
      description: "Light dinner option loaded with fiber and minerals.",
      benefits: ["Low glycemic index", "Easy to digest"],
    },
  ],
  anemia: [
    {
      name: "Sesame & Jaggery Ladoo",
      description: "Iron-rich sweet that enhances hemoglobin levels.",
      benefits: ["High in folate", "Balances vata dosha"],
    },
    {
      name: "Spinach-Mung Soup",
      description: "Gentle soup that nourishes blood and improves digestion.",
      benefits: ["Plant-based iron", "Packed with chlorophyll"],
    },
  ],
  arthritis: [
    {
      name: "Turmeric & Ginger Milk",
      description: "Anti-inflammatory golden milk for joint relief.",
      benefits: ["Curcumin rich", "Reduces swelling", "Soothes vata"],
    },
    {
      name: "Flaxseed Chutney",
      description: "Omega-3 rich chutney to lubricate joints.",
      benefits: ["Anti-inflammatory fats", "Supports connective tissues"],
    },
  ],
};

function getRemedyOfTheDay() {
  const remedies = [
    {
      title: "Tulsi-Ginger Immunity Tea",
      description:
        "Boil fresh tulsi leaves with crushed ginger and a pinch of black pepper. Sip warm to boost immunity and clear respiration.",
    },
    {
      title: "Cumin-Coriander-Fennel Water",
      description:
        "Soak equal parts cumin, coriander, and fennel seeds overnight. Boil and sip through the day to cool pitta and support digestion.",
    },
    {
      title: "Warm Ghee & Turmeric",
      description:
        "Mix a teaspoon of desi ghee with a pinch of turmeric and black pepper. Consume at bedtime to soothe joints and improve sleep quality.",
    },
    {
      title: "Soaked Almond Saffron Milk",
      description:
        "Blend soaked almonds with warm milk and a strand of saffron. Nourishes ojas and supports radiant skin.",
    },
  ];

  const index = new Date().getDate() % remedies.length;
  return remedies[index];
}

function computeHealthScore(
  profile: { weight?: number; height?: number; activityLevel?: string; diseases?: string[] },
  stats: { waterIntake: number; calories: number; sleep: number; weight: number } | undefined,
) {
  if (!profile) {
    return 50;
  }

  const activityScoreMap: Record<string, number> = {
    sedentary: 40,
    light: 55,
    moderate: 70,
    active: 85,
    very_active: 95,
  };

  const base = profile.activityLevel ? activityScoreMap[profile.activityLevel] : 50;
  const sleepScore = stats ? Math.min((stats.sleep / 8) * 30, 30) : 15;
  const hydrationScore = stats ? Math.min((stats.waterIntake / 3) * 25, 25) : 10;
  const diseasePenalty = profile.diseases ? profile.diseases.length * 3 : 0;

  const rawScore = base + sleepScore + hydrationScore - diseasePenalty;
  return Math.max(20, Math.min(100, Math.round(rawScore)));
}

app.post("/auth/signup", async (req, res) => {
  try {
    await connectToDatabase();
    const payload = signupSchema.parse(req.body);

    const existing = await User.findOne({ email: payload.email });
    if (existing) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const hashed = await hashPassword(payload.password);

    const user = await User.create({
      ...payload,
      password: hashed,
      profile: { diseases: [] },
    });

    const token = generateToken(user);
    return res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        gender: user.gender,
        profile: user.profile,
        dailyStats: user.dailyStats,
      },
    });
  } catch (error) {
    console.error("Signup error", error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: error.issues[0]?.message ?? "Invalid data" });
    }
    return res.status(500).json({ message: "Unable to create account" });
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    await connectToDatabase();
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const match = await comparePassword(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user);
    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        gender: user.gender,
        profile: user.profile,
        dailyStats: user.dailyStats,
      },
    });
  } catch (error) {
    console.error("Login error", error);
    return res.status(500).json({ message: "Unable to login" });
  }
});

app.get("/remedy", async (_req, res) => {
  return res.json(getRemedyOfTheDay());
});

app.get("/featured-foods", async (_req, res) => {
  const featured = Object.keys(diseaseFoods).map((key) => ({
    condition: key,
    highlight: diseaseFoods[key][0],
  }));
  return res.json({ featured });
});

app.get("/foods", async (req, res) => {
  const disease = (req.query.disease as string | undefined)?.toLowerCase();
  if (!disease) {
    return res
      .status(400)
      .json({ message: "Please provide a disease to receive tailored suggestions." });
  }

  const foods = diseaseFoods[disease];
  if (!foods) {
    return res.status(404).json({
      message: "We are still curating recommendations for this condition. Please try another.",
    });
  }

  return res.json({
    disease,
    foods,
  });
});

app.use(authenticate);

app.get("/profile", async (req: AuthedRequest, res) => {
  try {
    await connectToDatabase();
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const latestStat = user.dailyStats.at(-1);

    return res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        gender: user.gender,
        profile: user.profile,
        dailyStats: user.dailyStats,
      },
      metrics: {
        healthScore: computeHealthScore(user.profile, latestStat),
        latestStat: latestStat ?? null,
      },
    });
  } catch (error) {
    console.error("Profile fetch error", error);
    return res.status(500).json({ message: "Unable to fetch profile" });
  }
});

app.put("/profile", async (req: AuthedRequest, res) => {
  try {
    await connectToDatabase();
    const payload = profileSchema.parse(req.body);

    const user = await User.findByIdAndUpdate(
      req.userId,
      { profile: { ...payload } },
      { new: true },
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({
      message: "Profile updated",
      profile: user.profile,
    });
  } catch (error) {
    console.error("Profile update error", error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: error.issues[0]?.message ?? "Invalid data" });
    }

    return res.status(500).json({ message: "Unable to update profile" });
  }
});

app.post("/stats", async (req: AuthedRequest, res) => {
  try {
    await connectToDatabase();
    const payload = statsSchema.parse(req.body);

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.dailyStats.push({ ...payload, date: new Date() });
    await user.save();

    const latestStat = user.dailyStats.at(-1);

    return res.status(201).json({
      message: "Daily stats recorded",
      stats: user.dailyStats,
      metrics: {
        healthScore: computeHealthScore(user.profile, latestStat),
      },
    });
  } catch (error) {
    console.error("Stats error", error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: error.issues[0]?.message ?? "Invalid data" });
    }

    return res.status(500).json({ message: "Unable to save stats" });
  }
});

app.get("/stats", async (req: AuthedRequest, res) => {
  try {
    await connectToDatabase();
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ stats: user.dailyStats });
  } catch (error) {
    console.error("Stats fetch error", error);
    return res.status(500).json({ message: "Unable to fetch stats" });
  }
});

const handler = serverless(app);

export const expressHandler = async (req: NextApiRequest, res: NextApiResponse) =>
  handler(req, res);
