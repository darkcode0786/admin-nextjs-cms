import { Schema, model, models } from "mongoose";
import { seoSchema } from "./seo";

const faqSchema = new Schema(
  {
    question: { type: String, default: "" },
    answer: { type: String, default: "" },
  },
  { _id: false },
);

const staticPageSchema = new Schema(
  {
    path: { type: String, required: true, unique: true, index: true },
    label: { type: String, default: "" },
    seo: { type: seoSchema, default: () => ({}) },
    faqs: { type: [faqSchema], default: [] },
  },
  { timestamps: true },
);

export const StaticPageModel = models.StaticPage || model("StaticPage", staticPageSchema);
