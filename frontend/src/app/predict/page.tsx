'use client';

import { useState, useEffect, useRef } from 'react';
import { Settings, BarChart2, ShieldAlert, Cpu, Calculator, Check, Copy, Activity, Loader2, ChevronDown, Gem, Palette, Sparkles, Wand2 } from 'lucide-react';

const TYPE_OPTIONS = ["Diamond", "Cubic Zirconia"];
const CLARITY_OPTIONS = ["I1", "SI2", "SI1", "VS2", "VS1", "VVS2", "VVS1", "IF"];
const COLOR_OPTIONS = ["D", "E", "F", "G", "H", "I", "J"];
const CUT_OPTIONS = ["Ideal", "Premium", "Very Good", "Good", "Fair"];

// Premium Dropdown Component
function CustomDropdown({
    label,
    value,
    options,
    onChange,
    icon: Icon
}: {
    label: string,
    value: string,
    options: string[],
    onChange: (val: string) => void,
    icon: any
}) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <label className="block text-sm text-gray-400 mb-1.5 ml-1">{label}</label>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-3.5 text-white transition-all duration-200 hover:bg-white/10 ${isOpen ? 'ring-2 ring-sky-500/50 border-sky-500/50' : ''}`}
            >
                <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-sky-400" />
                    <span className="font-medium">{value}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-[#0c121d] border border-white/10 rounded-xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="max-h-60 overflow-y-auto py-1 custom-scrollbar">
                        {options.map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => {
                                    onChange(option);
                                    setIsOpen(false);
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm text-left transition-colors duration-150 ${value === option ? 'bg-sky-500/20 text-sky-400 font-bold border-l-2 border-sky-400' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}
                            >
                                {value === option ? <Check className="w-3.5 h-3.5" /> : <div className="w-3.5" />}
                                <span>{option}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

interface PredictionResult {
    model_type: string;
    interval: number;
    log_price: number;
    log_low: number;
    log_high: number;
    price_mid: number;
    price_low: number;
    price_high: number;
    warnings: Array<{ code: string; message: string }>;
    used_features: string[];
}

export default function PredictPage() {
    // Top Controls
    const [mode, setMode] = useState<'buyer' | 'seller'>('buyer');
    const [modelType, setModelType] = useState<'normal' | 'advanced'>('advanced');
    const [predictionInterval, setPredictionInterval] = useState<90 | 95>(95);

    // Inputs
    const [type, setType] = useState(TYPE_OPTIONS[0]);
    const [caratUnit, setCaratUnit] = useState<'ct' | 'g'>('ct');
    const [caratRaw, setCaratRaw] = useState('');
    const [x, setX] = useState('');
    const [y, setY] = useState('');
    const [z, setZ] = useState('');
    const [clarity, setClarity] = useState(CLARITY_OPTIONS[3]);
    const [color, setColor] = useState(COLOR_OPTIONS[3]);
    const [cut, setCut] = useState(CUT_OPTIONS[0]);
    const [table, setTable] = useState('');
    const [depth, setDepth] = useState('');

    // Proportions tools state
    const [tableWidth, setTableWidth] = useState('');
    const [showTableModal, setShowTableModal] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    // Results state
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [result, setResult] = useState<PredictionResult | null>(null);

    // Server Status Polling
    const [serverStatus, setServerStatus] = useState<{
        advanced: string;
        normal: string;
        meta: string;
    }>({ advanced: 'pending', normal: 'pending', meta: 'pending' });

    useEffect(() => {
        const checkStatus = async () => {
            try {
                const res = await fetch('http://127.0.0.1:8000/status');
                if (res.ok) {
                    const data = await res.json();
                    setServerStatus(data.models);
                }
            } catch (e) {
                // Backend might be down
                setServerStatus({ advanced: 'error', normal: 'error', meta: 'error' });
            }
        };

        checkStatus();
        const intervalId: any = setInterval(checkStatus, 3000);
        return () => clearInterval(intervalId);
    }, []);

    const isModelReady = (type: 'normal' | 'advanced') => {
        return serverStatus[type] === 'ready';
    };

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(''), 3000);
    };

    const getActualCarat = () => {
        if (!caratRaw) return 0;
        const val = parseFloat(caratRaw);
        if (isNaN(val)) return 0;
        return caratUnit === 'g' ? val * 5 : val;
    };

    const internalGrams = caratUnit === 'ct' && caratRaw ? (parseFloat(caratRaw) * 0.2).toFixed(4) : '';
    const internalCarats = caratUnit === 'g' && caratRaw ? (parseFloat(caratRaw) * 5).toFixed(4) : '';

    // Tools Actions
    const autoCalcDepth = () => {
        const vx = parseFloat(x), vy = parseFloat(y), vz = parseFloat(z);
        if (vx > 0 && vy > 0 && vz > 0) {
            setDepth(((vz / ((vx + vy) / 2)) * 100).toFixed(1));
            showToast("Depth applied");
        } else {
            setError("Please enter valid X, Y, Z > 0 to calculate depth.");
        }
    };

    const autoCalcTable = () => {
        const vx = parseFloat(x), vy = parseFloat(y), tw = parseFloat(tableWidth);
        if (vx > 0 && vy > 0 && tw > 0) {
            setTable(((tw / ((vx + vy) / 2)) * 100).toFixed(1));
            setShowTableModal(false);
            showToast("Table applied");
        } else {
            alert("Please enter valid X, Y, and Table Width.");
        }
    };

    const autoFillProportions = () => {
        if (!x || !y || !z) {
            setError("Need X, Y, Z for proportions.");
            return;
        }
        setShowTableModal(true);
        // Depth is calculated, and waiting for Table modal finish
        const vx = parseFloat(x), vy = parseFloat(y), vz = parseFloat(z);
        if (vx > 0 && vy > 0 && vz > 0) {
            setDepth(((vz / ((vx + vy) / 2)) * 100).toFixed(1));
        }
    };

    const submitPrediction = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setResult(null);

        const actualCarat = getActualCarat();
        if (!actualCarat || !x || !y || !z) {
            setError("Please fill all core dimensions and carat.");
            return;
        }

        // Strict positive validation
        const valCarat = actualCarat;
        const valX = parseFloat(x);
        const valY = parseFloat(y);
        const valZ = parseFloat(z);

        if (valCarat <= 0 || valX <= 0 || valY <= 0 || valZ <= 0) {
            setError("NEGATIVE VALUE ADDED: Please make sure all values (Carat, X, Y, Z) are strictly positive.");
            return;
        }

        if (modelType === 'advanced') {
            if (!cut || !table || !depth) {
                setError("Advanced model requires Cut, Table%, and Depth%.");
                return;
            }
            if (parseFloat(table) <= 0 || parseFloat(depth) <= 0) {
                setError("NEGATIVE VALUE ADDED: Table and Depth must be strictly positive.");
                return;
            }
        }

        setLoading(true);
        try {
            const payload = {
                model_type: modelType,
                mode,
                interval: predictionInterval,
                inputs: {
                    Type: type,
                    Carat: actualCarat,
                    X: parseFloat(x),
                    Y: parseFloat(y),
                    Z: parseFloat(z),
                    Clarity: clarity,
                    Color: color,
                    ...(modelType === 'advanced' && {
                        Cut: cut,
                        Table: parseFloat(table),
                        Depth: parseFloat(depth)
                    })
                }
            };

            const res = await fetch('http://127.0.0.1:8000/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const d = await res.json();
                throw new Error(d.detail || "Prediction failed");
            }

            const data = await res.json();
            setResult(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (!result) return;
        const txt = `Diamond Intel Prediction\nModel: ${result.model_type} (${predictionInterval}% Interval) [${mode.toUpperCase()}]\nEstimate: $${result.price_mid}\nRange: $${result.price_low} - $${result.price_high}`;
        navigator.clipboard.writeText(txt);
        showToast("Copied results!");
    };

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 relative min-h-screen">
            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed top-24 right-8 z-50 bg-sky-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-bounce">
                    <Check className="w-4 h-4" /> {toastMessage}
                </div>
            )}

            {/* Table Calc Modal */}
            {showTableModal && (
                <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="glass-card p-6 rounded-2xl w-full max-w-sm">
                        <h3 className="text-xl font-bold mb-4">Calculate Table %</h3>
                        <label className="block text-sm text-gray-300 mb-2">Table Width (mm)</label>
                        <input
                            type="number"
                            value={tableWidth}
                            onChange={e => setTableWidth(e.target.value)}
                            className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white focus:border-sky-500 mb-6"
                            placeholder="e.g. 3.5"
                        />
                        <div className="flex gap-4">
                            <button onClick={() => setShowTableModal(false)} className="flex-1 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">Cancel</button>
                            <button onClick={autoCalcTable} className="flex-1 p-2 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-lg transition-colors">Apply</button>
                        </div>
                    </div>
                </div>
            )}

            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 glow-text">Prediction Engine</h1>
                <p className="text-gray-400">Configure parameters below to generate a valuation estimate.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* FORM LEFT PANEL */}
                <div className="lg:col-span-7 space-y-6">

                    {/* Top Controls */}
                    <div className="glass-card p-6 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500 to-blue-600"></div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2"><Settings className="w-3 h-3" /> View Mode</label>
                            <div className="flex bg-white/5 rounded-lg border border-white/10 p-1">
                                <button type="button" onClick={() => setMode('buyer')} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${mode === 'buyer' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'text-gray-400 hover:text-white'}`}>Buyer</button>
                                <button type="button" onClick={() => setMode('seller')} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${mode === 'seller' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30' : 'text-gray-400 hover:text-white'}`}>Seller</button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2"><Cpu className="w-3 h-3" /> Intelligence</label>
                            <div className="flex bg-white/5 rounded-lg border border-white/10 p-1">
                                <button type="button" onClick={() => setModelType('normal')} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${modelType === 'normal' ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-white'}`}>Normal</button>
                                <button type="button" onClick={() => setModelType('advanced')} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${modelType === 'advanced' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'text-gray-400 hover:text-white'}`}>Advanced</button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2"><BarChart2 className="w-3 h-3" /> Range</label>
                            <div className="flex bg-white/5 rounded-lg border border-white/10 p-1">
                                <button type="button" onClick={() => setPredictionInterval(90)} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${predictionInterval === 90 ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-white'}`}>90%</button>
                                <button type="button" onClick={() => setPredictionInterval(95)} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${predictionInterval === 95 ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-white'}`}>95%</button>
                            </div>
                        </div>
                    </div>

                    {/* Server Load Status Indicator */}
                    <div className="glass-card p-4 rounded-xl border-white/5 bg-white/5 flex flex-wrap gap-4 items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-tighter">
                            <Activity className="w-3 h-3 text-sky-500" /> Server Status:
                        </div>
                        <div className="flex gap-3">
                            <div className="flex items-center gap-2 bg-black/20 px-2 py-1 rounded border border-white/5">
                                <span className="text-[10px] text-gray-500 uppercase">Advanced</span>
                                {serverStatus.advanced === 'ready' ? <Check className="w-3 h-3 text-emerald-500" /> : <Loader2 className="w-3 h-3 text-sky-500 animate-spin" />}
                            </div>
                            <div className="flex items-center gap-2 bg-black/20 px-2 py-1 rounded border border-white/5">
                                <span className="text-[10px] text-gray-500 uppercase">Normal</span>
                                {serverStatus.normal === 'ready' ? <Check className="w-3 h-3 text-emerald-500" /> : <Loader2 className="w-3 h-3 text-sky-500 animate-spin" />}
                            </div>
                        </div>
                    </div>

                    {modelType === 'normal' && (
                        <div className="bg-sky-900/40 border border-sky-500/30 text-sky-200 p-4 rounded-xl flex items-start gap-3">
                            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
                            <p className="text-sm shadow-sm"><strong>Normal Mode Active:</strong> For higher accuracy, switch to Advanced (adds Cut, Depth, and Table %). Proportion fields are hidden and will be ignored.</p>
                        </div>
                    )}

                    <form id="predictForm" onSubmit={submitPrediction} className="glass-card p-6 md:p-8 rounded-3xl space-y-8">
                        {/* Core Specs */}
                        <div>
                            <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">Core Specifications</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <CustomDropdown
                                        label="Stone Type *"
                                        value={type}
                                        options={TYPE_OPTIONS}
                                        onChange={setType}
                                        icon={Gem}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-400 mb-1.5 ml-1">Weight *</label>
                                    <div className="flex items-center gap-2">
                                        <div className="relative flex-grow">
                                            <input
                                                type="number"
                                                step="any"
                                                value={caratRaw}
                                                onChange={e => setCaratRaw(e.target.value)}
                                                className="w-full bg-black/40 border border-white/10 rounded-xl p-3.5 text-white focus:border-sky-500 pr-12 focus:outline-none transition-all"
                                                placeholder="0.00"
                                            />
                                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-sky-500/40 uppercase tracking-tighter">
                                                {caratUnit}
                                            </div>
                                        </div>
                                        <div className="flex bg-white/5 rounded-xl border border-white/10 p-1 shrink-0 h-[52px]">
                                            <button
                                                type="button"
                                                onClick={() => setCaratUnit('ct')}
                                                className={`px-3 flex items-center justify-center text-xs font-bold rounded-lg transition-all duration-300 ${caratUnit === 'ct' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-gray-400 hover:text-gray-300'}`}
                                            >
                                                Ct
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setCaratUnit('g')}
                                                className={`px-3 flex items-center justify-center text-xs font-bold rounded-lg transition-all duration-300 ${caratUnit === 'g' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-gray-400 hover:text-gray-300'}`}
                                            >
                                                g
                                            </button>
                                        </div>
                                    </div>
                                    <div className="text-[10px] text-blue-300/50 mt-1.5 ml-1 h-4 italic">
                                        {caratUnit === 'g' && internalCarats && `Equivalent to ${internalCarats} carats`}
                                        {caratUnit === 'ct' && internalGrams && `Equivalent to ${internalGrams} grams`}
                                    </div>
                                </div>

                                <div>
                                    <CustomDropdown
                                        label="Color *"
                                        value={color}
                                        options={COLOR_OPTIONS}
                                        onChange={setColor}
                                        icon={Palette}
                                    />
                                </div>

                                <div>
                                    <CustomDropdown
                                        label="Clarity *"
                                        value={clarity}
                                        options={CLARITY_OPTIONS}
                                        onChange={setClarity}
                                        icon={Sparkles}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Dimensions */}
                        <div>
                            <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">Dimensions (mm)</h3>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1">X (Length) *</label>
                                    <input type="number" step="any" value={x} onChange={e => setX(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-sky-500" placeholder="X" />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1">Y (Width) *</label>
                                    <input type="number" step="any" value={y} onChange={e => setY(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-sky-500" placeholder="Y" />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1">Z (Depth) *</label>
                                    <input type="number" step="any" value={z} onChange={e => setZ(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-sky-500" placeholder="Z" />
                                </div>
                            </div>
                        </div>

                        {/* Advanced Proportions */}
                        {modelType === 'advanced' && (
                            <div className="bg-white/5 -mx-6 md:-mx-8 px-6 md:px-8 py-6 border-y border-white/10 relative">
                                <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                                    <h3 className="text-lg font-bold text-purple-300">Advanced Proportions</h3>
                                    <div className="flex gap-2">
                                        <button type="button" onClick={autoCalcDepth} className="hidden sm:flex text-xs bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded transition-colors items-center gap-1"><Calculator className="w-3 h-3" /> Depth%</button>
                                        <button type="button" onClick={autoFillProportions} className="text-xs bg-purple-500 hover:bg-purple-400 text-white px-3 py-1 rounded font-bold transition-colors">Auto-calc Fields</button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <CustomDropdown
                                            label="Cut Grade"
                                            value={cut}
                                            options={CUT_OPTIONS}
                                            onChange={setCut}
                                            icon={Wand2}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-300 mb-1">Table %</label>
                                        <input type="number" step="any" value={table} onChange={e => setTable(e.target.value)} className="w-full bg-black/40 border border-purple-500/30 rounded-lg p-3 text-white focus:border-purple-500" />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-300 mb-1">Depth %</label>
                                        <input type="number" step="any" value={depth} onChange={e => setDepth(e.target.value)} className="w-full bg-black/40 border border-purple-500/30 rounded-lg p-3 text-white focus:border-purple-500" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {error && <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm flex items-start gap-2"><ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" /> {error}</div>}

                        <button
                            type="submit"
                            disabled={loading || !isModelReady(modelType)}
                            className="w-full py-4 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-lg shadow-lg shadow-sky-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : !isModelReady(modelType) ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Warming up model...
                                </>
                            ) : (
                                "Predict Price"
                            )}
                        </button>
                    </form>
                </div>

                {/* RESULTS RIGHT PANEL */}
                <div className="lg:col-span-5 h-full">
                    <div className="glass-card rounded-3xl p-6 lg:p-8 h-full min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden sticky top-24">

                        {/* Background effects inside card */}
                        <div className={`absolute -top-32 -right-32 w-64 h-64 rounded-full blur-3xl opacity-30 pointer-events-none transition-colors duration-1000 ${mode === 'buyer' ? 'bg-emerald-500' : 'bg-sky-500'}`}></div>

                        {!result && !loading && (
                            <div className="text-center text-gray-500 space-y-4">
                                <BarChart2 className="w-16 h-16 mx-auto opacity-20" />
                                <p className="text-lg">Submit specifications to view<br />the predicted valuation range.</p>
                            </div>
                        )}

                        {loading && (
                            <div className="text-center space-y-4">
                                <div className="w-16 h-16 border-4 border-white/10 border-t-sky-500 rounded-full animate-spin mx-auto"></div>
                                <p className="text-sky-400 animate-pulse">Running CatBoost Inference...</p>
                            </div>
                        )}

                        {result && !loading && (
                            <div className="w-full h-full flex flex-col justify-start">
                                <div className="flex justify-between items-start mb-8 border-b border-white/10 pb-4">
                                    <h2 className="text-2xl font-bold text-white">Results <span className="text-xs font-normal text-gray-500 ml-2">({result.interval}% PI)</span></h2>
                                    <button onClick={copyToClipboard} className="text-gray-400 hover:text-white transition-colors" title="Copy to clipboard"><Copy className="w-5 h-5" /></button>
                                </div>

                                <div className="space-y-8 flex-1">

                                    <div className={`p-6 rounded-2xl border transition-all duration-300 ${mode === 'buyer' ? 'bg-emerald-500/10 border-emerald-500/30 scale-105' : 'bg-white/5 border-white/10 opacity-70'}`}>
                                        <p className="text-sm font-semibold uppercase tracking-wider mb-1 text-emerald-400">Buyer Target (Low)</p>
                                        <p className={`text-3xl sm:text-4xl font-extrabold ${mode === 'buyer' ? 'text-white' : 'text-gray-300'}`}>
                                            ${result.price_low.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                        </p>
                                    </div>

                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center px-6">
                                        <p className="text-xs uppercase tracking-wider mb-1 text-gray-400">Estimated Midpoint</p>
                                        <p className="text-2xl font-bold text-gray-200">
                                            ${result.price_mid.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                        </p>
                                    </div>

                                    <div className={`p-6 rounded-2xl border transition-all duration-300 ${mode === 'seller' ? 'bg-sky-500/10 border-sky-500/30 scale-105' : 'bg-white/5 border-white/10 opacity-70'}`}>
                                        <p className="text-sm font-semibold uppercase tracking-wider mb-1 text-sky-400">Seller Target (High)</p>
                                        <p className={`text-3xl sm:text-4xl font-extrabold ${mode === 'seller' ? 'text-white' : 'text-gray-300'}`}>
                                            ${result.price_high.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                        </p>
                                    </div>

                                </div>

                                <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
                                    {result.warnings.length > 0 && (
                                        <div className="bg-yellow-500/10 border border-yellow-500/20 p-3 rounded-lg flex flex-col gap-2">
                                            <span className="text-xs font-bold text-yellow-500 uppercase flex items-center gap-1"><ShieldAlert className="w-3 h-3" /> Warnings</span>
                                            <ul className="text-xs text-yellow-200/80 list-disc list-inside space-y-1">
                                                {result.warnings.map((w, i) => <li key={i}>{w.message}</li>)}
                                            </ul>
                                        </div>
                                    )}

                                    <div className="text-[11px] text-gray-500 font-mono bg-black/40 p-3 rounded border border-white/5 space-y-1">
                                        <p>&gt; Model: DiamondIntel_CatBoost_{result.model_type.toUpperCase()}</p>
                                        <p className="text-sky-500/60">&gt; LogPrice (ln) = {result.log_price}; Price = exp(LogPrice)</p>
                                        <p className="text-emerald-500/60">&gt; PI_Deltas: -{Math.abs(result.log_price - result.log_low).toFixed(3)} / +{Math.abs(result.log_high - result.log_price).toFixed(3)}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
