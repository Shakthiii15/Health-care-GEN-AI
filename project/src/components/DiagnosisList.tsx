import { Activity } from 'lucide-react';
import { Diagnosis } from '../utils/triageEngine';

interface DiagnosisListProps {
  diagnoses: Diagnosis[];
}

function DiagnosisList({ diagnoses }: DiagnosisListProps) {
  const priorityColors = {
    critical: 'border-l-red-500 bg-red-50',
    high: 'border-l-orange-500 bg-orange-50',
    moderate: 'border-l-yellow-500 bg-yellow-50',
    low: 'border-l-blue-500 bg-blue-50'
  };

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-gray-700" />
        <h3 className="text-lg font-bold text-gray-900">Differential Diagnoses</h3>
      </div>
      <div className="space-y-3">
        {diagnoses.map((diagnosis, index) => (
          <div
            key={index}
            className={`border-l-4 ${priorityColors[diagnosis.priority]} p-4 rounded-r-lg transition-all hover:shadow-md`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">{diagnosis.condition}</h4>
                <p className="text-sm text-gray-700">{diagnosis.category}</p>
              </div>
              <span className="text-xs font-semibold px-2 py-1 bg-white rounded-full text-gray-600 uppercase tracking-wide">
                {diagnosis.priority}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DiagnosisList;
