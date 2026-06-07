"use client";

import { Gem, Layers, Ruler, Sparkles, Scale, Info, Type, Palette } from 'lucide-react';

export default function LearnPage() {
    const variables = [
        {
            id: "type",
            title: "Type",
            icon: <Gem className="text-sky-400" />,
            definition: "Whether the stone is a natural/lab-grown Diamond or a simulated Cubic Zirconia.",
            effect: "Diamonds are orders of magnitude more expensive than Cubic Zirconia due to rarity, hardness, and market demand.",
            range: "Diamond or Cubic Zirconia",
            image: "/images/learn/type.png"
        },
        {
            id: "carat",
            title: "Carat",
            icon: <Scale className="text-purple-400" />,
            definition: "The physical weight of the diamond. 1 Carat = 0.2 Grams.",
            effect: "Price increases exponentially with carat weight because larger rough diamonds are exponentially rarer.",
            range: "Typically 0.2 to 5.0+ ct",
            image: "/images/learn/carat.png"
        },
        {
            id: "dimensions",
            title: "Measurements (X, Y, Z)",
            icon: <Ruler className="text-green-400" />,
            definition: "The physical dimensions in millimeters. X = Length (or diameter), Y = Width, Z = Depth (height).",
            effect: "Determines how large the diamond 'faces up'. Diamonds with identical carats can look vastly different based on these numbers.",
            range: "Varies; roughly 3mm to 12mm+",
            image: "/images/learn/dimensions.png"
        },
        {
            id: "color",
            title: "Color",
            icon: <Palette className="text-yellow-400" />,
            definition: "The lack of color in a diamond, graded from D (colorless) to Z (light yellow).",
            effect: "Colorless (D-F) diamonds are rarer and more valuable. Near-colorless (G-J) offer excellent value.",
            range: "Model supports D, E, F, G, H, I, J",
            image: "/images/learn/color.png"
        },
        {
            id: "clarity",
            title: "Clarity",
            icon: <Sparkles className="text-blue-400" />,
            definition: "The absence of internal inclusions and external blemishes.",
            effect: "Flawless stones are extremely rare. Minor inclusions (VS1/VS2) are usually invisible to the naked eye but affect valuation.",
            range: "IF, VVS1, VVS2, VS1, VS2, SI1, SI2, I1",
            image: "/images/learn/clarity.png"
        },
        {
            id: "cut",
            title: "Cut",
            icon: <Gem className="text-red-400" />,
            definition: "How well the diamond's facets interact with light (symmetry, proportion, and polish).",
            effect: "The most important factor for sparkle. An 'Ideal' cut maximizes light return, justifying a significant premium.",
            range: "Ideal, Premium, Very Good, Good, Fair",
            image: "/images/learn/cut.png"
        },
        {
            id: "depth",
            title: "Depth %",
            icon: <Layers className="text-indigo-400" />,
            definition: "Total depth (Z) divided by average diameter (X+Y / 2).",
            effect: "If too deep, the diamond looks smaller than its carat weight and loses light. If too shallow, light leaks out the bottom.",
            range: "Excellent: ~59% to 62.5%",
            image: "/images/learn/depth.png"
        },
        {
            id: "table",
            title: "Table %",
            icon: <Type className="text-orange-400" />,
            definition: "The width of the flat top facet (table) divided by average diameter.",
            effect: "A table that is too large or too small reduces the fire (dispersion of light) and brilliance.",
            range: "Excellent: ~54% to 57%",
            image: "/images/learn/table.png"
        }
    ];

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 glow-text">Diamond Variables</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Understand the factors that determine a diamond's value.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative items-start">
                {/* Sidebar Nav */}
                <div className="md:sticky md:top-24 hidden md:flex flex-col gap-2 p-6 glass-card rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-4">Jump To</h3>
                    {variables.map(v => (
                        <a key={v.id} href={`#${v.id}`} className="text-gray-400 hover:text-sky-400 transition-colors text-sm font-medium">
                            {v.title}
                        </a>
                    ))}
                </div>

                {/* Content */}
                <div className="md:col-span-3 space-y-8">
                    {variables.map((v) => (
                        <section key={v.id} id={v.id} className="glass-card p-8 rounded-2xl scroll-mt-24 group hover:border-sky-500/50 transition-colors">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
                                    {v.icon}
                                </div>
                                <h2 className="text-2xl font-bold text-white">{v.title}</h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-gray-300">
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Definition</h4>
                                        <p>{v.definition}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Price Impact</h4>
                                        <p className="text-sky-100">{v.effect}</p>
                                    </div>
                                    <div className="p-4 bg-sky-900/20 border border-sky-500/20 rounded-xl">
                                        <h4 className="text-sm font-semibold text-sky-400 mb-1 flex items-center gap-2">
                                            <Info className="w-4 h-4" /> Typical Range
                                        </h4>
                                        <p className="font-mono text-sm">{v.range}</p>
                                    </div>
                                </div>

                                <div className="relative group/img overflow-hidden rounded-2xl border border-white/10 bg-black/40 min-h-[180px] flex items-center justify-center">
                                    {/* Using <img> directly for simplicity, or could use Next.js Image */}
                                    <img
                                        src={v.image}
                                        alt={`${v.title} diagram`}
                                        className="w-full h-full object-contain p-4 opacity-80 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-500"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                            (e.target as HTMLImageElement).parentElement!.querySelector('.img-placeholder')!.className = 'img-placeholder flex flex-col items-center gap-2 text-white/20';
                                        }}
                                    />
                                    <div className="img-placeholder hidden">
                                        <div className="w-12 h-12 border border-dashed border-white/20 rounded-lg flex items-center justify-center">
                                            <Layers className="w-6 h-6" />
                                        </div>
                                        <span className="text-xs uppercase tracking-widest">{v.title} Visual Expected</span>
                                    </div>
                                </div>
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );

}
