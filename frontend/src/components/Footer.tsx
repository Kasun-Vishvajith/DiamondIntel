import Link from 'next/link';
import { Diamond } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="w-full mt-auto py-8 glass-card border-none border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                    <Diamond className="h-5 w-5 text-sky-400" />
                    <span className="font-semibold text-gray-200">Diamond Intel</span>
                </div>

                <div className="flex gap-6 text-sm text-gray-400">
                    <Link href="/about" className="hover:text-sky-400 transition-colors">About the Model</Link>
                    <Link href="/learn" className="hover:text-sky-400 transition-colors">Variables Guide</Link>
                    <Link href="/predict" className="hover:text-sky-400 transition-colors">Predict Form</Link>
                </div>

                <div className="text-xs text-gray-500 text-center md:text-right">
                    <p>Powered by CatBoost Machine Learning</p>
                    <p>&copy; {new Date().getFullYear()} Diamond Intel Project</p>
                </div>
            </div>
        </footer>
    );
}
