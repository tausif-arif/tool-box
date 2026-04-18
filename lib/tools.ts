export interface Tool {
  name: string;
  description: string;
  shortDesc: string;
  slug: string;
  icon: string; // lucide icon name
  category: string;
  color: string;
  bgColor: string;
}

export const tools: Tool[] = [
  {
    name: "Word Counter",
    description: "Count words, characters, sentences and estimate reading time as you type.",
    shortDesc: "Words, chars & reading time",
    slug: "word-counter",
    icon: "FileText",
    category: "Writing",
    color: "#3b82f6",
    bgColor: "#eff6ff",
  },
  {
    name: "Password Generator",
    description: "Create strong, secure passwords with the exact characters you want.",
    shortDesc: "Strong password in one click",
    slug: "password-generator",
    icon: "Lock",
    category: "Security",
    color: "#3d9970",
    bgColor: "#edf7f2",
  },
  {
    name: "QR Code Generator",
    description: "Turn any link or text into a QR code and download it instantly.",
    shortDesc: "Generate & download QR codes",
    slug: "qr-code-generator",
    icon: "QrCode",
    category: "Utility",
    color: "#7c5cbf",
    bgColor: "#f3f0fb",
  },
  {
    name: "Age Calculator",
    description: "Find out your exact age in years, months, and days plus your next birthday.",
    shortDesc: "Exact age & birthday countdown",
    slug: "age-calculator",
    icon: "Cake",
    category: "Calculator",
    color: "#e07b39",
    bgColor: "#fdf0e7",
  },
  {
    name: "Color Picker",
    description: "Pick any color and get its HEX, RGB, and HSL values instantly.",
    shortDesc: "HEX, RGB & HSL values",
    slug: "color-picker",
    icon: "Palette",
    category: "Design",
    color: "#d946ef",
    bgColor: "#fdf4ff",
  },
  {
    name: "Pomodoro Timer",
    description: "Stay focused with 25-minute work sessions and short breaks.",
    shortDesc: "Focus timer with breaks",
    slug: "pomodoro-timer",
    icon: "Timer",
    category: "Productivity",
    color: "#ef4444",
    bgColor: "#fef2f2",
  },
  {
    name: "Character Counter",
    description: "Count characters and check against Twitter, Instagram, and LinkedIn limits.",
    shortDesc: "Social media character limits",
    slug: "character-counter",
    icon: "Type",
    category: "Writing",
    color: "#0ea5e9",
    bgColor: "#f0f9ff",
  },
  {
    name: "Base64 Tool",
    description: "Encode text to Base64 or decode Base64 back to plain text.",
    shortDesc: "Encode & decode Base64",
    slug: "base64-encoder",
    icon: "ArrowLeftRight",
    category: "Utility",
    color: "#f59e0b",
    bgColor: "#fffbeb",
  },
  {
    name: "JSON Formatter",
    description: "Beautify, minify, and validate your JSON with syntax highlighting.",
    shortDesc: "Format, minify & validate JSON",
    slug: "json-formatter",
    icon: "Braces",
    category: "Utility",
    color: "#10b981",
    bgColor: "#ecfdf5",
  },
  {
    name: "Image Compressor",
    description: "Shrink your image file size right in the browser — nothing is uploaded.",
    shortDesc: "Compress images privately",
    slug: "image-compressor",
    icon: "ImageDown",
    category: "Media",
    color: "#6366f1",
    bgColor: "#eef2ff",
  },
];

export function getRelatedTools(currentSlug: string, count = 3): Tool[] {
  return tools.filter((t) => t.slug !== currentSlug).slice(0, count);
}
