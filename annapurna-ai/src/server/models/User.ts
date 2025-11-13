import { Schema, Document, model, models, Types } from "mongoose";

export interface DailyStat {
  date: Date;
  waterIntake: number; // in liters
  calories: number;
  sleep: number; // hours
  weight: number; // kg
}

export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "very_active";

export interface UserDocument extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  age: number;
  gender: "male" | "female" | "non_binary" | "prefer_not_to_say";
  profile: {
    height?: number;
    weight?: number;
    activityLevel?: ActivityLevel;
    diseases: string[];
  };
  dailyStats: DailyStat[];
  createdAt: Date;
  updatedAt: Date;
}

const DailyStatSchema = new Schema<DailyStat>(
  {
    date: { type: Date, required: true, default: () => new Date() },
    waterIntake: { type: Number, default: 0 },
    calories: { type: Number, default: 0 },
    sleep: { type: Number, default: 0 },
    weight: { type: Number, default: 0 },
  },
  { _id: false },
);

const UserSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    age: { type: Number, required: true, min: 0 },
    gender: {
      type: String,
      enum: ["male", "female", "non_binary", "prefer_not_to_say"],
      default: "prefer_not_to_say",
    },
    profile: {
      height: { type: Number },
      weight: { type: Number },
      activityLevel: {
        type: String,
        enum: ["sedentary", "light", "moderate", "active", "very_active"],
      },
      diseases: {
        type: [String],
        default: [],
      },
    },
    dailyStats: {
      type: [DailyStatSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export const User = models.User || model<UserDocument>("User", UserSchema);
