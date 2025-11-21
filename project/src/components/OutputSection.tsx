import { AlertCircle, CheckCircle, AlertTriangle, Clock, Activity } from 'lucide-react';
import { AnalysisResult } from '../utils/triageEngine';
import RiskBadge from './RiskBadge';
import DiagnosisList from './DiagnosisList';
import ActionsList from './ActionsList';

interface OutputSectionProps {
  result: AnalysisResult;
}

function OutputSection({ result }: OutputSectionProps) {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 animate-fadeIn">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-lg">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Analysis Complete</h2>
                <p className="text-gray-600">Clinical decision support results</p>
              </div>
            </div>
            <RiskBadge level={result.riskLevel} />
          </div>

          {result.patientInfo && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Patient Information</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                {result.patientInfo.age && (
                  <div>
                    <span className="text-gray-500">Age:</span>
                    <span className="ml-2 font-semibold text-gray-900">{result.patientInfo.age}</span>
                  </div>
                )}
                {result.patientInfo.gender && (
                  <div>
                    <span className="text-gray-500">Gender:</span>
                    <span className="ml-2 font-semibold text-gray-900">{result.patientInfo.gender}</span>
                  </div>
                )}
                {result.patientInfo.duration && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold text-gray-900">{result.patientInfo.duration}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <DiagnosisList diagnoses={result.differentialDiagnoses} />
          <ActionsList actions={result.criticalSteps} />

          {result.warnings && result.warnings.length > 0 && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-red-900 mb-2">Clinical Alerts</h4>
                  <ul className="space-y-1">
                    {result.warnings.map((warning, index) => (
                      <li key={index} className="text-sm text-red-800">{warning}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="font-semibold mb-2">Clinical Decision Support Tool</p>
              <p>
                This analysis is for educational and training purposes only. Always use clinical judgment and follow local protocols.
                This tool does not replace professional medical assessment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OutputSection;
