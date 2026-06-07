'use client';

import { useState } from 'react';
import { Calculator, ArrowRightLeft, ArrowDownUp, Minimize2, Wrench } from 'lucide-react';

export default function ToolsPage() {
    // Carat / Grams
    const [carat, setCarat] = useState<string>('');
    const [grams, setGrams] = useState<string>('');

    const handleCaratChange = (v: string) => {
        setCarat(v);
        const n = parseFloat(v);
        if (!isNaN(n)) setGrams((n * 0.2).toFixed(4));
        else setGrams('');
    };

    const handleGramsChange = (v: string) => {
        setGrams(v);
        const n = parseFloat(v);
        if (!isNaN(n)) setCarat((n * 5).toFixed(4));
        else setCarat('');
    };

    // Depth %
    const [dX, setDX] = useState<string>('');
    const [dY, setDY] = useState<string>('');
    const [dZ, setDZ] = useState<string>('');
    const [depthResult, setDepthResult] = useState<string>('');

    const calcDepth = () => {
        const x = parseFloat(dX);
        const y = parseFloat(dY);
        const z = parseFloat(dZ);
        if (x > 0 && y > 0 && z > 0) {
            const avgD = (x + y) / 2;
            setDepthResult(((z / avgD) * 100).toFixed(2));
        } else {
            setDepthResult('Invalid');
        }
    };

    // Table %
    const [tX, setTX] = useState<string>('');
    const [tY, setTY] = useState<string>('');
    const [tWidth, setTWidth] = useState<string>('');
    const [tableResult, setTableResult] = useState<string>('');

    const calcTable = () => {
        const x = parseFloat(tX);
        const y = parseFloat(tY);
        const tw = parseFloat(tWidth);
        if (x > 0 && y > 0 && tw > 0) {
            const avgD = (x + y) / 2;
            setTableResult(((tw / avgD) * 100).toFixed(2));
        } else {
            setTableResult('Invalid');
        }
    };

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 glow-text flex items-center justify-center gap-4">
                    <Wrench className="w-10 h-10 text-sky-400" /> Diamond Tools
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Standalone manual calculators to analyze geometric proportions.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Carat <-> Grams */}
                <div className="glass-card p-8 rounded-3xl flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-sky-500/20 flex items-center justify-center mb-6">
                        <ArrowRightLeft className="text-sky-400 w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold mb-6 text-white text-center">Carat ↔ Grams</h2>

                    <div className="w-full space-y-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Carat (ct)</label>
                            <input
                                type="number"
                                value={carat}
                                onChange={e => handleCaratChange(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-sky-500 transition-colors"
                                placeholder="0.00 ct"
                            />
                        </div>

                        <div className="flex justify-center my-2 text-gray-500">
                            <ArrowDownUp className="w-5 h-5" />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Grams (g)</label>
                            <input
                                type="number"
                                value={grams}
                                onChange={e => handleGramsChange(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-sky-500 transition-colors"
                                placeholder="0.00 g"
                            />
                        </div>
                    </div>
                </div>

                {/* Depth Calc */}
                <div className="glass-card p-8 rounded-3xl flex flex-col items-center border border-indigo-500/10">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-6">
                        <Calculator className="text-indigo-400 w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold mb-6 text-white text-center">Depth %<br /><span className="text-sm font-normal text-gray-400">from X, Y, Z</span></h2>

                    <div className="w-full grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-xs text-gray-400 mb-1">Length (X mm)</label>
                            <input type="number" value={dX} onChange={e => setDX(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded p-2 text-white" />
                        </div>
                        <div>
                            <label className="block text-xs text-gray-400 mb-1">Width (Y mm)</label>
                            <input type="number" value={dY} onChange={e => setDY(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded p-2 text-white" />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-xs text-gray-400 mb-1">Depth Height (Z mm)</label>
                            <input type="number" value={dZ} onChange={e => setDZ(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded p-2 text-white" />
                        </div>
                    </div>

                    <button onClick={calcDepth} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-lg font-bold transition-colors">Calculate Depth %</button>

                    {depthResult && (
                        <div className="mt-6 text-center w-full p-4 bg-white/5 rounded-lg border border-indigo-500/30">
                            <span className="text-sm text-gray-400 block mb-1">Result:</span>
                            <span className="text-3xl font-bold text-indigo-300">{depthResult}{depthResult !== 'Invalid' ? '%' : ''}</span>
                        </div>
                    )}
                </div>

                {/* Table Calc */}
                <div className="glass-card p-8 rounded-3xl flex flex-col items-center border border-teal-500/10">
                    <div className="w-16 h-16 rounded-2xl bg-teal-500/20 flex items-center justify-center mb-6">
                        <Minimize2 className="text-teal-400 w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold mb-6 text-white text-center">Table %<br /><span className="text-sm font-normal text-gray-400">from Table Width mm</span></h2>

                    <div className="w-full gap-4 mb-4 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs text-gray-400 mb-1">X (mm)</label>
                                <input type="number" value={tX} onChange={e => setTX(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded p-2 text-white" />
                            </div>
                            <div>
                                <label className="block text-xs text-gray-400 mb-1">Y (mm)</label>
                                <input type="number" value={tY} onChange={e => setTY(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded p-2 text-white" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs text-gray-400 mb-1">Table Width (mm)</label>
                            <input type="number" value={tWidth} onChange={e => setTWidth(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded p-2 text-white" />
                        </div>
                    </div>

                    <button onClick={calcTable} className="w-full bg-teal-600 hover:bg-teal-500 text-white p-3 rounded-lg font-bold transition-colors mt-auto">Calculate Table %</button>

                    {tableResult && (
                        <div className="mt-6 text-center w-full p-4 bg-white/5 rounded-lg border border-teal-500/30">
                            <span className="text-sm text-gray-400 block mb-1">Result:</span>
                            <span className="text-3xl font-bold text-teal-300">{tableResult}{tableResult !== 'Invalid' ? '%' : ''}</span>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
