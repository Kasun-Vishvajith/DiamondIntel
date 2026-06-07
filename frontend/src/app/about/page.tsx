import { CheckCircle, AlertTriangle, Cpu, TrendingUp } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-4 mb-16">
                <h1 className="text-4xl md:text-5xl font-extrabold glow-text">About Diamond Intel</h1>
                <p className="text-xl text-gray-400">Advanced predictive modeling for the gemstone market.</p>
            </div>

            <section className="glass-card p-8 sm:p-12 rounded-3xl space-y-6">
                <div className="flex items-center gap-3 text-2xl font-bold text-white mb-4">
                    <Cpu className="text-sky-400 w-8 h-8" />
                    The Technology
                </div>
                <p className="text-gray-300 leading-relaxed text-lg">
                    Diamond Intel is powered by <strong>CatBoost</strong>, a high-performance open-source gradient boosting on decision trees library. The model is trained on a comprehensive historical dataset of diamond specifications and their corresponding market prices.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                        <h3 className="font-semibold text-emerald-400 mb-2">Why Log Price?</h3>
                        <p className="text-sm text-gray-400">
                            Diamond prices exhibit exponential growth relative to size. To normalize the variance, the model predicts the natural logarithm of the price: <br />
                            <code className="block mt-2 font-mono bg-black/30 p-2 rounded text-emerald-300">LogPrice = ln(Price)</code>
                            <code className="block mt-1 font-mono bg-black/30 p-2 rounded text-sky-300">Final Price = exp(LogPrice)</code>
                        </p>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                        <h3 className="font-semibold text-blue-400 mb-2">Prediction Intervals</h3>
                        <p className="text-sm text-gray-400">
                            The project outputs bounding intervals (90% and 95%) leveraging symmetric log-space deltas. This means rather than a single point estimate, you receive a mathematically bounded price range.
                        </p>
                    </div>
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-card p-8 rounded-3xl">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2 mb-6">
                        <CheckCircle className="text-sky-400" /> Normal vs Advanced
                    </h2>
                    <ul className="space-y-4 text-gray-300">
                        <li className="flex gap-3">
                            <span className="text-sky-400 font-bold">1</span>
                            <div>
                                <strong>Reduced (Normal):</strong> 7 Features.<br />
                                No proportions needed. Faster for rough estimates.
                            </div>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-blue-400 font-bold">2</span>
                            <div>
                                <strong>Full (Advanced):</strong> 10 Features.<br />
                                Includes Cut, Table%, and Depth%. More rigorous model.
                            </div>
                        </li>
                    </ul>
                </div>

                <div className="glass-card p-8 rounded-3xl border border-red-500/20 bg-red-950/10">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2 mb-6">
                        <AlertTriangle className="text-red-400" /> Disclaimers
                    </h2>
                    <p className="text-gray-300 text-sm mb-4">
                        Diamond pricing is highly subjective and depends on variables the model does not consider:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-sm text-gray-400">
                        <li><strong>Certification:</strong> GIA vs IGI vs none</li>
                        <li><strong>Fluorescence:</strong> Faint, Medium, or Strong</li>
                        <li><strong>Polish & Symmetry:</strong> The finish qualities</li>
                        <li><strong>Market Conditions:</strong> Fluctuating real-world supply and demand algorithms</li>
                    </ul>
                </div>
            </section>
        </div>
    );
}
