import { CheckSquare, Clock } from 'lucide-react';

interface ActionsListProps {
  actions: string[];
}

function ActionsList({ actions }: ActionsListProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="bg-green-100 p-2 rounded-lg">
          <CheckSquare className="w-5 h-5 text-green-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900">Critical Next Steps</h3>
      </div>
      <div className="space-y-3">
        {actions.map((action, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-4 bg-green-50 border border-green-200 rounded-lg hover:shadow-md transition-all"
          >
            <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
              {index + 1}
            </div>
            <div className="flex-1">
              <p className="text-gray-900 font-medium">{action}</p>
            </div>
            {index === 0 && (
              <div className="flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded-full">
                <Clock className="w-3 h-3" />
                Immediate
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActionsList;
