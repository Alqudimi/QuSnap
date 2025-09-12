import { z } from "zod";

export const codeFileSchema = z.object({
  name: z.string(),
  content: z.string(),
  language: z.string(),
  size: z.number(),
});

export const customizationSettingsSchema = z.object({
  theme: z.enum(['tomorrow', 'dark', 'light', 'solarized', 'twilight', 'coy', 'funky', 'okaidia', 'custom']).default('tomorrow'),
  backgroundType: z.enum(['solid', 'gradient', 'image']).default('solid'),
  backgroundColor: z.string().default('#2d3748'),
  gradientPreset: z.string().optional(),
  backgroundImage: z.string().optional(),
  fontFamily: z.string().default('JetBrains Mono'),
  fontSize: z.number().min(12).max(20).default(14),
  lineHeight: z.number().min(1.2).max(2).default(1.5),
  showLineNumbers: z.boolean().default(true),
  showFilename: z.boolean().default(true),
  codeWrapping: z.boolean().default(false),
  padding: z.number().min(16).max(48).default(20),
  imageFormat: z.enum(['png', 'jpeg']).default('png'),
  imageQuality: z.number().min(0.1).max(1).default(0.9),
  scaleFactor: z.number().min(1).max(3).default(2),
  // Custom theme properties
  customTheme: z.object({
    backgroundColor: z.string(),
    textColor: z.string(),
    keywordColor: z.string(),
    stringColor: z.string(),
    commentColor: z.string(),
    numberColor: z.string(),
    operatorColor: z.string(),
    punctuationColor: z.string(),
  }).optional(),
});

export type CodeFile = z.infer<typeof codeFileSchema>;
export type CustomizationSettings = z.infer<typeof customizationSettingsSchema>;
