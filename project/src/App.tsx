import { useState } from 'react';
import { Activity } from 'lucide-react';
import Hero from './components/Hero';
import InputSection from './components/InputSection';
import OutputSection from './components/OutputSection';
import { analyzePatient, AnalysisResult } from './utils/triageEngine';

function App() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = (patientNotes: string) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = analyzePatient(patientNotes);
      setAnalysisResult(result);
      setIsAnalyzing(false);
    }, 800);
  };

  const handleClear = () => {
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2">
            <Activity className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Emergency Triage Assistant</h1>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <InputSection
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
          onClear={handleClear}
        />
        {analysisResult && (
          <OutputSection result={analysisResult} />
        )}
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>Emergency Triage Assistant - AI-Powered Clinical Decision Support</p>
          <p className="text-sm mt-2">For educational and training purposes only. Not a substitute for professional medical judgment.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
