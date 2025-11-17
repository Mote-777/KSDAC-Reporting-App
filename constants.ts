import { Template, FieldType } from './types';

export const BRANDING_OPTIONS = {
  '🏢 Business & Professional': [
    'Corporate', 'Marketing', 'Sales', 'Finance', 'Strategy', 'Operations',
    'Human Resources', 'Project Management', 'Consulting', 'Business Proposal',
    'Annual Report', 'KPI Dashboard', 'Executive Summary', 'Investor Pitch', 'Startup Launch'
  ]
};

export const AI_VISUAL_STYLES = {
  '🎨 Digital Art & Illustration': [
    { name: 'Photorealistic', description: 'Mimics real-life photography with high detail and realism.' },
    { name: 'Fantasy Art', description: 'Mythical creatures, epic landscapes, and magical elements.' },
    { name: 'Sci-Fi Art', description: 'Futuristic technology, space exploration, and cybernetics.' },
    { name: 'Concept Art', description: 'Illustrative style used in games and films to visualize ideas.' },
    { name: 'Vector Art', description: 'Clean, crisp graphics with flat colors and bold outlines.' },
    { name: 'Anime', description: 'Japanese-style animation with expressive characters.' },
  ],
  '🖌️ Traditional Mediums': [
    { name: 'Watercolor', description: 'Soft, translucent colors with visible brush strokes.' },
    { name: 'Oil Painting', description: 'Rich, textured look mimicking classic oil on canvas.' },
    { name: 'Charcoal Sketch', description: 'Gritty, high-contrast black and white drawings.' },
    { name: 'Ink Wash Painting', description: 'Monochromatic style using varying tones of black ink.' },
    { name: 'Colored Pencil', description: 'Layered, textured colors with a hand-drawn feel.' },
  ],
  '📸 Photographic Styles': [
    { name: 'Vintage Photo', description: 'Sepia tones, faded colors, and film grain for a retro look.' },
    { name: 'Long Exposure', description: 'Blurred motion for light trails, water, and clouds.' },
    { name: 'Macro Photography', description: 'Extreme close-up shots with a shallow depth of field.' },
    { name: 'Drone Photography', description: 'Aerial, top-down perspective of landscapes and subjects.' },
    { name: 'Film Noir', description: 'High-contrast black and white with dramatic shadows.' },
  ],
  '✨ Abstract & Unique': [
    { name: 'Low Poly', description: 'Geometric style using a mesh of polygons for a blocky look.' },
    { name: 'Surrealism', description: 'Dreamlike, bizarre scenes that challenge reality.' },
    { name: 'Pop Art', description: 'Bold colors and imagery inspired by comic books and ads.' },
    { name: 'Steampunk', description: 'Retro-futuristic style combining Victorian aesthetics with steam power.' },
    { name: 'Pixel Art', description: 'Retro, low-resolution graphics made of visible pixels.' },
  ],
  '✏️ Graphic Design': [
    { name: 'Minimalist', description: 'Simplicity, clean lines, and a limited color palette.' },
    { name: 'Infographic Style', description: 'Data visualization with clean charts, icons, and text.' },
    { name: 'Isometric', description: '2.5D perspective for technical drawings and game art.' },
    { name: 'Duotone', description: 'Images made of two contrasting colors for a modern effect.' },
    { name: 'Cartoon', description: 'Simplified, exaggerated features with bold lines and flat colors.' },
  ],
};

export const COLOR_THEMES = [
    // Original Themes
    {
        name: 'Simple Black',
        primary: 'bg-black',
        secondary: 'bg-black',
        accent: 'text-sky-400',
        text: 'text-slate-200',
        textOnPrimary: 'text-white',
        pptx: { primary: '000000', secondary: '000000', accent: '38BDF8', text: 'E2E8F0', textOnPrimary: 'FFFFFF' }
    },
    {
        name: 'Simple White',
        primary: 'bg-white',
        secondary: 'bg-white',
        accent: 'text-sky-600',
        text: 'text-slate-700',
        textOnPrimary: 'text-slate-800',
        pptx: { primary: 'FFFFFF', secondary: 'FFFFFF', accent: '0284C7', text: '334155', textOnPrimary: '1E293B' }
    },
    { 
        name: 'Royal Purple', 
        primary: 'bg-indigo-800', secondary: 'bg-gray-800', accent: 'text-indigo-400', text: 'text-white', textOnPrimary: 'text-white',
        pptx: { primary: '3730A3', secondary: '1F2937', accent: '818CF8', text: 'F8FAFC', textOnPrimary: 'FFFFFF' }
    },
    { 
        name: 'Crimson Red', 
        primary: 'bg-red-800', secondary: 'bg-neutral-900', accent: 'text-red-400', text: 'text-white', textOnPrimary: 'text-white',
        pptx: { primary: '991B1B', secondary: '171717', accent: 'F87171', text: 'F8FAFC', textOnPrimary: 'FFFFFF' }
    },
    { 
        name: 'Modern Teal', 
        primary: 'bg-teal-600', secondary: 'bg-slate-700', accent: 'text-teal-300', text: 'text-white', textOnPrimary: 'text-white',
        pptx: { primary: '0D9488', secondary: '334155', accent: '64D5CA', text: 'F8FAFC', textOnPrimary: 'FFFFFF' }
    },
    // Solid Themes
    { 
        name: 'Minimal Elegance', 
        primary: 'bg-blue-900', secondary: 'bg-gray-100', accent: 'text-amber-600', text: 'text-gray-800', textOnPrimary: 'text-white',
        pptx: { primary: '1E3A8A', secondary: 'F3F4F6', accent: 'D97706', text: '1F2937', textOnPrimary: 'FFFFFF' }
    },
    { 
        name: 'Eco Modern', 
        primary: 'bg-green-800', secondary: 'bg-stone-50', accent: 'text-orange-600', text: 'text-gray-900', textOnPrimary: 'text-white',
        pptx: { primary: '166534', secondary: 'FAFAF9', accent: 'EA580C', text: '111827', textOnPrimary: 'FFFFFF' }
    },
    { 
        name: 'Smart Neutrals', 
        primary: 'bg-slate-500', secondary: 'bg-stone-100', accent: 'text-violet-500', text: 'text-slate-800', textOnPrimary: 'text-white',
        pptx: { primary: '64748B', secondary: 'F5F5F4', accent: '8B5CF6', text: '1E293B', textOnPrimary: 'FFFFFF' }
    },
    // Existing Gradient Themes
    { 
        name: 'Sunset Horizon', 
        primary: 'bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500', secondary: 'bg-gray-100', accent: 'text-amber-700', text: 'text-gray-800', textOnPrimary: 'text-white',
        pptx: { primary: 'F97316', secondary: 'F3F4F6', accent: 'B45309', text: '1F2937', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['F97316', 'EC4899', 'A855F7'], gradientAngle: 135 }
    },
    { 
        name: 'Frosted Steel', 
        primary: 'bg-gradient-to-br from-sky-300 via-slate-400 to-slate-600', secondary: 'bg-slate-100', accent: 'text-blue-700', text: 'text-slate-800', textOnPrimary: 'text-white',
        pptx: { primary: '7DD3FC', secondary: 'F1F5F9', accent: '1D4ED8', text: '1E293B', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['7DD3FC', '94A3B8', '475569'], gradientAngle: 135 }
    },
    { 
        name: 'Cosmic Fade', 
        primary: 'bg-gradient-to-br from-blue-900 via-indigo-800 to-violet-900', secondary: 'bg-slate-900', accent: 'text-cyan-400', text: 'text-white', textOnPrimary: 'text-white',
        pptx: { primary: '1E3A8A', secondary: '0F172A', accent: '22D3EE', text: 'F8FAFC', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['1E3A8A', '3730A3', '4C1D95'], gradientAngle: 135 }
    },
    { 
        name: 'Verdant Flow', 
        primary: 'bg-gradient-to-br from-green-300 via-emerald-500 to-teal-700', secondary: 'bg-green-50', accent: 'text-amber-800', text: 'text-green-900', textOnPrimary: 'text-white',
        pptx: { primary: '86EFAC', secondary: 'F0FDF4', accent: '92400E', text: '14532D', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['86EFAC', '10B981', '0F766E'], gradientAngle: 135 }
    },
    { 
        name: 'Cloud Drift', 
        primary: 'bg-gradient-to-br from-slate-300 via-sky-200 to-white', secondary: 'bg-slate-50', accent: 'text-sky-600', text: 'text-slate-700', textOnPrimary: 'text-slate-800',
        pptx: { primary: 'CBD5E1', secondary: 'F8FAFC', accent: '0284C7', text: '334155', textOnPrimary: '1E293B', isGradient: true, gradientColors: ['CBD5E1', 'BAE6FD', 'FFFFFF'], gradientAngle: 135 }
    },
    { 
        name: 'Crimson Pulse', 
        primary: 'bg-gradient-to-br from-red-900 via-rose-600 to-orange-400', secondary: 'bg-neutral-800', accent: 'text-amber-400', text: 'text-white', textOnPrimary: 'text-white',
        pptx: { primary: '7F1D1D', secondary: '262626', accent: 'FBBF24', text: 'F8FAFC', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['7F1D1D', 'E11D48', 'FB923C'], gradientAngle: 135 }
    },
    { 
        name: 'Glass Morph', 
        primary: 'bg-gradient-to-br from-white/50 via-sky-200/50 to-pink-200/50', secondary: 'bg-slate-100', accent: 'text-gray-500', text: 'text-gray-800', textOnPrimary: 'text-slate-800',
        pptx: { primary: 'FFFFFF', secondary: 'F1F5F9', accent: '6B7280', text: '1F2937', textOnPrimary: '1E293B', isGradient: true, gradientColors: ['FFFFFF', 'BAE6FD', 'FECDD3'], gradientAngle: 135 }
    },
    // New Gradient Themes
    {
        name: 'Oceanic Dream',
        primary: 'bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500',
        secondary: 'bg-slate-100',
        accent: 'text-blue-700',
        text: 'text-slate-800',
        textOnPrimary: 'text-white',
        pptx: { primary: '3B82F6', secondary: 'F1F5F9', accent: '0E7490', text: '1E293B', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['3B82F6', '06B6D4', '14B8A6'], gradientAngle: 135 }
    },
    {
        name: 'Lush Meadow',
        primary: 'bg-gradient-to-br from-lime-400 via-green-500 to-emerald-600',
        secondary: 'bg-green-50',
        accent: 'text-lime-700',
        text: 'text-green-900',
        textOnPrimary: 'text-white',
        pptx: { primary: 'A3E635', secondary: 'F0FDF4', accent: '65A30D', text: '14532D', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['A3E635', '22C55E', '059669'], gradientAngle: 135 }
    },
    {
        name: 'Royal Amethyst',
        primary: 'bg-gradient-to-br from-purple-600 via-fuchsia-500 to-pink-500',
        secondary: 'bg-gray-900',
        accent: 'text-pink-300',
        text: 'text-white',
        textOnPrimary: 'text-white',
        pptx: { primary: '9333EA', secondary: '111827', accent: 'F472B6', text: 'F9FAFB', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['9333EA', 'D946EF', 'EC4899'], gradientAngle: 135 }
    },
    {
        name: 'Golden Hour',
        primary: 'bg-gradient-to-br from-yellow-300 via-orange-400 to-red-500',
        secondary: 'bg-stone-100',
        accent: 'text-red-700',
        text: 'text-stone-800',
        textOnPrimary: 'text-white',
        pptx: { primary: 'FDE047', secondary: 'F5F5F4', accent: 'B91C1C', text: '292524', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['FDE047', 'FB923C', 'EF4444'], gradientAngle: 135 }
    },
    {
        name: 'Arctic Haze',
        primary: 'bg-gradient-to-br from-slate-400 via-gray-300 to-sky-200',
        secondary: 'bg-slate-800',
        accent: 'text-sky-500',
        text: 'text-white',
        textOnPrimary: 'text-slate-900',
        pptx: { primary: '94A3B8', secondary: '1E293B', accent: '0EA5E9', text: 'F8FAFC', textOnPrimary: '0F172A', isGradient: true, gradientColors: ['94A3B8', 'D1D5DB', 'BAE6FD'], gradientAngle: 135 }
    },
    {
        name: 'Volcanic Ash',
        primary: 'bg-gradient-to-br from-red-700 via-orange-600 to-slate-800',
        secondary: 'bg-neutral-900',
        accent: 'text-orange-400',
        text: 'text-white',
        textOnPrimary: 'text-white',
        pptx: { primary: 'B91C1C', secondary: '171717', accent: 'FB923C', text: 'F8FAFC', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['B91C1C', 'EA580C', '1E293B'], gradientAngle: 135 }
    },
    {
        name: 'Candy Floss',
        primary: 'bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300',
        secondary: 'bg-pink-50',
        accent: 'text-purple-600',
        text: 'text-slate-700',
        textOnPrimary: 'text-white',
        pptx: { primary: 'F9A8D4', secondary: 'FDF2F8', accent: '9333EA', text: '334155', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['F9A8D4', 'C4B5FD', '93C5FD'], gradientAngle: 135 }
    },
    {
        name: 'Minty Fresh',
        primary: 'bg-gradient-to-br from-emerald-200 via-teal-300 to-cyan-400',
        secondary: 'bg-white',
        accent: 'text-teal-700',
        text: 'text-gray-700',
        textOnPrimary: 'text-teal-900',
        pptx: { primary: 'A7F3D0', secondary: 'FFFFFF', accent: '0F766E', text: '374151', textOnPrimary: '134E4A', isGradient: true, gradientColors: ['A7F3D0', '5EEAD4', '22D3EE'], gradientAngle: 135 }
    },
    {
        name: 'Ruby Flare',
        primary: 'bg-gradient-to-br from-rose-700 via-red-600 to-purple-800',
        secondary: 'bg-black',
        accent: 'text-rose-400',
        text: 'text-white',
        textOnPrimary: 'text-white',
        pptx: { primary: 'BE123C', secondary: '000000', accent: 'FB7185', text: 'F8FAFC', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['BE123C', 'DC2626', '581C87'], gradientAngle: 135 }
    },
    {
        name: 'Desert Mirage',
        primary: 'bg-gradient-to-br from-amber-200 via-yellow-400 to-orange-500',
        secondary: 'bg-amber-50',
        accent: 'text-orange-800',
        text: 'text-stone-800',
        textOnPrimary: 'text-yellow-900',
        pptx: { primary: 'FDE68A', secondary: 'FFFBEB', accent: '9A3412', text: '292524', textOnPrimary: '78350F', isGradient: true, gradientColors: ['FDE68A', 'FACC15', 'F97316'], gradientAngle: 135 }
    },
    // 10 More Gradient Themes
    {
        name: 'Midnight Bloom',
        primary: 'bg-gradient-to-br from-blue-900 via-indigo-900 to-fuchsia-900',
        secondary: 'bg-gray-900',
        accent: 'text-fuchsia-300',
        text: 'text-white',
        textOnPrimary: 'text-white',
        pptx: { primary: '1E3A8A', secondary: '111827', accent: 'F0ABFC', text: 'F9FAFB', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['1E3A8A', '312E81', '701A75'], gradientAngle: 135 }
    },
    {
        name: 'Forest Canopy',
        primary: 'bg-gradient-to-br from-green-800 via-emerald-600 to-lime-400',
        secondary: 'bg-green-50',
        accent: 'text-green-800',
        text: 'text-green-900',
        textOnPrimary: 'text-white',
        pptx: { primary: '166534', secondary: 'F0FDF4', accent: '15803D', text: '14532D', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['166534', '059669', 'A3E635'], gradientAngle: 135 }
    },
    {
        name: 'Coral Reef',
        primary: 'bg-gradient-to-br from-teal-500 via-cyan-400 to-orange-300',
        secondary: 'bg-cyan-50',
        accent: 'text-teal-700',
        text: 'text-slate-700',
        textOnPrimary: 'text-slate-800',
        pptx: { primary: '14B8A6', secondary: 'ECFEFF', accent: '0D9488', text: '334155', textOnPrimary: '1E293B', isGradient: true, gradientColors: ['14B8A6', '22D3EE', 'FDBA74'], gradientAngle: 135 }
    },
    {
        name: 'Fiery Sunset',
        primary: 'bg-gradient-to-br from-red-700 via-orange-500 to-yellow-300',
        secondary: 'bg-neutral-900',
        accent: 'text-yellow-300',
        text: 'text-white',
        textOnPrimary: 'text-white',
        pptx: { primary: 'B91C1C', secondary: '171717', accent: 'FDE047', text: 'F8FAFC', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['B91C1C', 'F97316', 'FDE047'], gradientAngle: 135 }
    },
    {
        name: 'Galactic Radiance',
        primary: 'bg-gradient-to-br from-black via-indigo-800 to-pink-500',
        secondary: 'bg-blue-950',
        accent: 'text-pink-400',
        text: 'text-white',
        textOnPrimary: 'text-white',
        pptx: { primary: '000000', secondary: '172554', accent: 'F472B6', text: 'F8FAFC', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['000000', '3730A3', 'EC4899'], gradientAngle: 135 }
    },
    {
        name: 'Autumn Gold',
        primary: 'bg-gradient-to-br from-amber-800 via-orange-600 to-yellow-400',
        secondary: 'bg-amber-50',
        accent: 'text-amber-900',
        text: 'text-stone-800',
        textOnPrimary: 'text-white',
        pptx: { primary: '92400E', secondary: 'FFFBEB', accent: '78350F', text: '292524', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['92400E', 'EA580C', 'FACC15'], gradientAngle: 135 }
    },
    {
        name: 'Morning Mist',
        primary: 'bg-gradient-to-br from-slate-300 via-sky-300 to-white',
        secondary: 'bg-slate-100',
        accent: 'text-sky-700',
        text: 'text-slate-800',
        textOnPrimary: 'text-slate-900',
        pptx: { primary: 'CBD5E1', secondary: 'F1F5F9', accent: '0369A1', text: '1E293B', textOnPrimary: '0F172A', isGradient: true, gradientColors: ['CBD5E1', '7DD3FC', 'FFFFFF'], gradientAngle: 135 }
    },
    {
        name: 'Electric Neon',
        primary: 'bg-gradient-to-br from-fuchsia-500 via-blue-500 to-lime-400',
        secondary: 'bg-gray-950',
        accent: 'text-lime-300',
        text: 'text-white',
        textOnPrimary: 'text-white',
        pptx: { primary: 'D946EF', secondary: '030712', accent: 'BEF264', text: 'F8FAFC', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['D946EF', '3B82F6', 'A3E635'], gradientAngle: 135 }
    },
    {
        name: 'Rose Gold',
        primary: 'bg-gradient-to-br from-rose-300 via-amber-300 to-orange-300',
        secondary: 'bg-rose-50',
        accent: 'text-rose-700',
        text: 'text-stone-700',
        textOnPrimary: 'text-rose-900',
        pptx: { primary: 'FDA4AF', secondary: 'FFF1F2', accent: 'BE123C', text: '44403C', textOnPrimary: '881337', isGradient: true, gradientColors: ['FDA4AF', 'FCD34D', 'FDBA74'], gradientAngle: 135 }
    },
    {
        name: 'Deep Sea',
        primary: 'bg-gradient-to-br from-blue-900 via-teal-700 to-green-400',
        secondary: 'bg-slate-900',
        accent: 'text-green-300',
        text: 'text-white',
        textOnPrimary: 'text-white',
        pptx: { primary: '1E3A8A', secondary: '0F172A', accent: '4ADE80', text: 'F8FAFC', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['1E3A8A', '0F766E', '4ADE80'], gradientAngle: 135 }
    },
    {
        name: 'Oceanic Abyss',
        primary: 'bg-gradient-to-br from-blue-950 via-slate-900 to-black',
        secondary: 'bg-slate-950',
        accent: 'text-teal-300',
        text: 'text-slate-300',
        textOnPrimary: 'text-slate-100',
        pptx: { 
            primary: '172554',
            secondary: '020617',
            accent: '5EEAD4',
            text: 'CBD5E1',
            textOnPrimary: 'F1F5F9',
            isGradient: true, 
            gradientColors: ['172554', '0F172A', '000000'], 
            gradientAngle: 135 
        }
    },
    {
        name: 'Molten Gold',
        primary: 'bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-500',
        secondary: 'bg-stone-100',
        accent: 'text-amber-700',
        text: 'text-stone-800',
        textOnPrimary: 'text-white',
        pptx: { primary: 'FDE047', secondary: 'F5F5F4', accent: 'B45309', text: '292524', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['FDE047', 'FBBF24', 'F97316'], gradientAngle: 135 }
    },
    {
        name: 'Polished Wood',
        primary: 'bg-gradient-to-br from-amber-700 via-stone-800 to-neutral-900',
        secondary: 'bg-stone-200',
        accent: 'text-amber-600',
        text: 'text-stone-900',
        textOnPrimary: 'text-white',
        pptx: { primary: 'B45309', secondary: 'E7E5E4', accent: 'D97706', text: '1C1917', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['B45309', '292524', '171717'], gradientAngle: 135 }
    },
    {
        name: 'Royal Sapphire',
        primary: 'bg-gradient-to-br from-blue-700 via-indigo-600 to-purple-700',
        secondary: 'bg-slate-100',
        accent: 'text-indigo-400',
        text: 'text-slate-800',
        textOnPrimary: 'text-white',
        pptx: { primary: '1D4ED8', secondary: 'F1F5F9', accent: '818CF8', text: '1E293B', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['1D4ED8', '4F46E5', '6D28D9'], gradientAngle: 135 }
    },
    {
        name: 'Emerald Isle',
        primary: 'bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700',
        secondary: 'bg-emerald-50',
        accent: 'text-emerald-700',
        text: 'text-green-900',
        textOnPrimary: 'text-white',
        pptx: { primary: '10B981', secondary: 'ECFDF5', accent: '047857', text: '064E3B', textOnPrimary: 'FFFFFF', isGradient: true, gradientColors: ['10B981', '059669', '0F766E'], gradientAngle: 135 }
    },
    {
        name: 'Silver Metallic',
        primary: 'bg-gradient-to-br from-slate-300 via-slate-500 to-slate-700',
        secondary: 'bg-slate-100',
        accent: 'text-sky-500',
        text: 'text-slate-800',
        textOnPrimary: 'text-white',
        pptx: { 
            primary: 'CBD5E1', 
            secondary: 'F1F5F9', 
            accent: '0EA5E9', 
            text: '1E293B', 
            textOnPrimary: 'FFFFFF', 
            isGradient: true, 
            gradientColors: ['CBD5E1', '64748B', '334155'], 
            gradientAngle: 135 
        }
    },
    {
        name: 'Polished Steel',
        primary: 'bg-gradient-to-br from-slate-100 via-slate-300 to-slate-400',
        secondary: 'bg-white',
        accent: 'text-slate-700',
        text: 'text-slate-900',
        textOnPrimary: 'text-slate-900',
        pptx: {
            primary: 'F1F5F9',
            secondary: 'FFFFFF',
            accent: '334155',
            text: '0F172A',
            textOnPrimary: '0F172A',
            isGradient: true,
            gradientColors: ['F1F5F9', 'CBD5E1', '94A3B8'],
            gradientAngle: 135
        }
    },
    {
        name: 'Brushed Metal',
        primary: 'bg-gradient-to-br from-slate-500 via-slate-600 to-slate-800',
        secondary: 'bg-slate-900',
        accent: 'text-slate-300',
        text: 'text-white',
        textOnPrimary: 'text-white',
        pptx: {
            primary: '64748B',
            secondary: '0F172A',
            accent: 'CBD5E1',
            text: 'F8FAFC',
            textOnPrimary: 'FFFFFF',
            isGradient: true,
            gradientColors: ['64748B', '475569', '1E293B'],
            gradientAngle: 135
        }
    },
    {
        name: 'Mystic Twilight',
        primary: 'bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900',
        secondary: 'bg-slate-900',
        accent: 'text-pink-400',
        text: 'text-slate-100',
        textOnPrimary: 'text-white',
        pptx: { 
            primary: '312E81', 
            secondary: '0F172A', 
            accent: 'F472B6', 
            text: 'F1F5F9', 
            textOnPrimary: 'FFFFFF', 
            isGradient: true, 
            gradientColors: ['312E81', '581C87', '831843'], 
            gradientAngle: 135 
        }
    },
    {
        name: 'Sapphire Blaze',
        primary: 'bg-gradient-to-br from-blue-700 via-indigo-500 to-orange-600',
        secondary: 'bg-slate-900',
        accent: 'text-orange-400',
        text: 'text-white',
        textOnPrimary: 'text-white',
        pptx: {
            primary: '1D4ED8',
            secondary: '0F172A',
            accent: 'FB923C',
            text: 'F8FAFC',
            textOnPrimary: 'FFFFFF',
            isGradient: true,
            gradientColors: ['1D4ED8', '6366F1', 'EA580C'],
            gradientAngle: 135
        }
    },
    // New Soft & Light Themes for PDF
    {
        name: 'Lavender Bliss',
        primary: 'bg-violet-200',
        secondary: 'bg-slate-50',
        accent: 'text-violet-500',
        text: 'text-slate-700',
        textOnPrimary: 'text-slate-800',
        pptx: { primary: 'D8B4FE', secondary: 'F8FAFC', accent: '8B5CF6', text: '334155', textOnPrimary: '1E293B' }
    },
    {
        name: 'Soft Mint',
        primary: 'bg-emerald-200',
        secondary: 'bg-white',
        accent: 'text-emerald-600',
        text: 'text-gray-700',
        textOnPrimary: 'text-emerald-900',
        pptx: { primary: 'A7F3D0', secondary: 'FFFFFF', accent: '059669', text: '374151', textOnPrimary: '064E3B' }
    },
    {
        name: 'Peach Serenity',
        primary: 'bg-orange-200',
        secondary: 'bg-amber-50',
        accent: 'text-orange-500',
        text: 'text-stone-700',
        textOnPrimary: 'text-stone-800',
        pptx: { primary: 'FED7AA', secondary: 'FFFBEB', accent: 'F97316', text: '44403C', textOnPrimary: '44403C' }
    },
    {
        name: 'Powder Blue',
        primary: 'bg-sky-200',
        secondary: 'bg-slate-100',
        accent: 'text-sky-600',
        text: 'text-slate-800',
        textOnPrimary: 'text-sky-900',
        pptx: { primary: 'BAE6FD', secondary: 'F1F5F9', accent: '0284C7', text: '1E293B', textOnPrimary: '0C4A6E' }
    },
    {
        name: 'Rose Quartz',
        primary: 'bg-rose-200',
        secondary: 'bg-rose-50',
        accent: 'text-rose-500',
        text: 'text-slate-700',
        textOnPrimary: 'text-rose-900',
        pptx: { primary: 'FECDD3', secondary: 'FFF1F2', accent: 'F43F5E', text: '334155', textOnPrimary: '881337' }
    },
    {
        name: 'Creamy Vanilla',
        primary: 'bg-amber-100',
        secondary: 'bg-white',
        accent: 'text-amber-700',
        text: 'text-stone-800',
        textOnPrimary: 'text-amber-900',
        pptx: { primary: 'FEF3C7', secondary: 'FFFFFF', accent: 'B45309', text: '292524', textOnPrimary: '78350F' }
    },
    {
        name: 'Sage Green',
        primary: 'bg-green-200',
        secondary: 'bg-stone-100',
        accent: 'text-green-700',
        text: 'text-slate-800',
        textOnPrimary: 'text-green-900',
        pptx: { primary: 'BBF7D0', secondary: 'F5F5F4', accent: '15803D', text: '1E293B', textOnPrimary: '14532D' }
    },
    {
        name: 'Soft Lilac',
        primary: 'bg-fuchsia-200',
        secondary: 'bg-white',
        accent: 'text-fuchsia-600',
        text: 'text-slate-800',
        textOnPrimary: 'text-fuchsia-900',
        pptx: { primary: 'F5D0FE', secondary: 'FFFFFF', accent: 'C026D3', text: '1E293B', textOnPrimary: '701A75' }
    },
    {
        name: 'Misty Gray',
        primary: 'bg-slate-200',
        secondary: 'bg-white',
        accent: 'text-slate-600',
        text: 'text-slate-800',
        textOnPrimary: 'text-slate-900',
        pptx: { primary: 'E2E8F0', secondary: 'FFFFFF', accent: '475569', text: '1E293B', textOnPrimary: '0F172A' }
    },
    {
        name: 'Butter Yellow',
        primary: 'bg-yellow-100',
        secondary: 'bg-yellow-50',
        accent: 'text-yellow-600',
        text: 'text-stone-700',
        textOnPrimary: 'text-yellow-900',
        pptx: { primary: 'FEF9C3', secondary: 'FEFDF2', accent: 'CA8A04', text: '44403C', textOnPrimary: '713F12' }
    },
];

export const PDF_COLOR_THEMES = COLOR_THEMES.filter(theme => !theme.pptx.isGradient)
    .map(theme => {
        // For themes with dark secondary colors, provide a lighter alternative for PDF tables
        // to improve readability, and ensure the text color has enough contrast.
        switch (theme.name) {
            case 'Royal Purple':
            case 'Crimson Red':
            case 'Modern Teal':
                return {
                    ...theme,
                    pptx: {
                        ...theme.pptx,
                        secondary: 'F1F5F9', // A light slate color
                        text: '1E293B'      // A dark slate color for text
                    }
                };
            default:
                return theme;
        }
    });

export const FRAME_STYLES = [
  { id: 'none', name: 'None', className: '' },
  { 
    id: 'simple-black', name: 'Simple Black', className: 'p-2 bg-black shadow-lg', 
    pptx: { padding: 25, fill: '000000' } 
  },
  { 
    id: 'simple-white', name: 'Simple White', className: 'p-2 bg-white shadow-lg', 
    pptx: { padding: 25, fill: 'FFFFFF' } 
  },
  { 
    id: 'rounded-black', name: 'Rounded Black', className: 'p-2 bg-black rounded-lg shadow-lg', 
    pptx: { padding: 25, fill: '000000', borderRadius: 30 } 
  },
  { 
    id: 'polaroid', name: 'Polaroid', className: 'p-2 pb-8 bg-white shadow-xl', 
    pptx: { padding: 25, bottomPadding: 80, fill: 'FFFFFF' } 
  },
  { 
    id: 'gradient-sky', name: 'Sky Gradient', className: 'p-2 bg-gradient-to-br from-sky-400 to-blue-600 rounded-md shadow-lg', 
    pptx: { padding: 20, gradient: ['38BDF8', '2563EB'], borderRadius: 20 } 
  },
  { 
    id: 'gradient-sunset', name: 'Sunset Gradient', className: 'p-2 bg-gradient-to-br from-orange-400 to-pink-600 rounded-md shadow-lg', 
    pptx: { padding: 20, gradient: ['FB923C', 'DB2777'], borderRadius: 20 } 
  },
  // New Frame Styles
  { 
    id: 'thin-white', name: 'Thin White', className: 'p-1 bg-white shadow-md', 
    pptx: { padding: 10, fill: 'FFFFFF' } 
  },
  { 
    id: 'rounded-polaroid', name: 'Rounded Polaroid', className: 'p-2 pb-8 bg-white rounded-lg shadow-xl', 
    pptx: { padding: 25, bottomPadding: 80, fill: 'FFFFFF', borderRadius: 30 } 
  },
  { 
    id: 'gradient-cosmic', name: 'Cosmic Gradient', className: 'p-2 bg-gradient-to-br from-blue-900 via-indigo-800 to-violet-900 rounded-md shadow-lg', 
    pptx: { padding: 20, gradient: ['1E3A8A', '3730A3', '4C1D95'], borderRadius: 20 } 
  },
  { 
    id: 'muted-gray', name: 'Muted Gray', className: 'p-2 bg-slate-300 shadow-lg', 
    pptx: { padding: 25, fill: 'CBD5E1' } 
  },
  { 
    id: 'gradient-lush', name: 'Lush Gradient', className: 'p-2 bg-gradient-to-br from-lime-400 to-emerald-600 rounded-md shadow-lg', 
    pptx: { padding: 20, gradient: ['A3E635', '059669'], borderRadius: 20 } 
  },
];