import { useState } from 'react';
import { Stethoscope, Loader, Trash2 } from 'lucide-react';

interface InputSectionProps {
  onAnalyze: (notes: string) => void;
  isAnalyzing: boolean;
  onClear: () => void;
}

function InputSection({ onAnalyze, isAnalyzing, onClear }: InputSectionProps) {
  const [patientNotes, setPatientNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (patientNotes.trim()) {
      onAnalyze(patientNotes);
    }
  };

  const handleClear = () => {
    setPatientNotes('');
    onClear();
  };

  const exampleText = "75-year-old male, dizzy, chest pain, sweating, symptoms began 2 hours ago";

  return (
    <section id="input-section" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Stethoscope className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Patient Assessment</h2>
              <p className="text-gray-600">Enter unstructured patient notes for analysis</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="patient-notes" className="block text-sm font-semibold text-gray-700 mb-2">
                Patient Notes
              </label>
              <textarea
                id="patient-notes"
                value={patientNotes}
                onChange={(e) => setPatientNotes(e.target.value)}
                placeholder={exampleText}
                rows={6}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none text-gray-900"
                disabled={isAnalyzing}
              />
              <p className="text-sm text-gray-500 mt-2">
                Include: age, gender, symptoms, duration, vital signs, relevant history
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={!patientNotes.trim() || isAnalyzing}
                className="flex-1 bg-blue-600 text-white px-6 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Stethoscope className="w-5 h-5" />
                    Analyze Patient
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClear}
                disabled={isAnalyzing}
                className="bg-gray-100 text-gray-700 px-6 py-4 rounded-lg font-semibold hover:bg-gray-200 disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
              >
                <Trash2 className="w-5 h-5" />
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default InputSection;
