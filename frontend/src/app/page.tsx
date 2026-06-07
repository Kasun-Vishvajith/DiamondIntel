import Link from 'next/link';
import { ArrowRight, Gem, Info, Settings2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 space-y-24">
      {/* Hero Section */}
      <section className="text-center space-y-8 mt-12 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          <span className="diamond-gradient">Diamond Intel</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Predict diamond price from specs — Buyer and Seller ranges powered by Advanced ML.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <Link
            href="/predict"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-sky-500 hover:bg-sky-400 text-white font-bold text-lg shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all flex items-center justify-center gap-2 group"
          >
            Predict Price
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/learn"
            className="w-full sm:w-auto px-8 py-4 rounded-full glass-card hover:bg-white/10 text-white font-bold text-lg transition-all flex items-center justify-center gap-2"
          >
            Learn Variables
            <Info className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="w-full max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold glow-text mb-4">How it works</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Our CatBoost machine learning model analyzes thousands of diamond records to estimate precise market values.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-2xl space-y-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center mb-6">
              <Settings2 className="text-sky-400 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">1. Enter Specifications</h3>
            <p className="text-gray-400 leading-relaxed">
              Input physical traits like Carat, Color, Clarity, and exact millimeter dimensions (X, Y, Z). Choose between Diamond or Cubic Zirconia.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl space-y-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-6">
              <Gem className="text-blue-400 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">2. Process & Analyze</h3>
            <p className="text-gray-400 leading-relaxed">
              The model evaluates the non-linear relationships using deep decision trees. Pick the Normal or Advanced model for higher accuracy.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl space-y-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6">
              <ArrowRight className="text-emerald-400 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">3. Get Market Range</h3>
            <p className="text-gray-400 leading-relaxed">
              Receive a statistically bounds-checked prediction (90% or 95% interval). View tailored high/low estimates depending on if you are buying or selling.
            </p>
          </div>
        </div>
      </section>

      {/* Normal vs Advanced */}
      <section className="w-full max-w-4xl mx-auto glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl -z-10"></div>
        <h2 className="text-3xl font-bold mb-6">Normal vs Advanced Model</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-sky-400 mb-2">Normal Model</h3>
            <p className="text-gray-300 mb-4">Uses the standard 7 core features: Type, X, Y, Z, Carat, Clarity, and Color. Faster and great for basic estimations when cut proportions are unknown.</p>
            <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
              <li>Excellent baseline accuracy</li>
              <li>Fewer inputs required</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-blue-400 mb-2">Advanced Model</h3>
            <p className="text-gray-300 mb-4">Incorporates all 10 features including Cut, Table %, and Depth %. Provides tighter prediction intervals and improved accuracy for premium gems.</p>
            <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
              <li>Highest precision available</li>
              <li>Includes proportion geometry</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
