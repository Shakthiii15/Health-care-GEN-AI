import { AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';

interface RiskBadgeProps {
  level: 'high' | 'medium' | 'low';
}

function RiskBadge({ level }: RiskBadgeProps) {
  const configs = {
    high: {
      bg: 'bg-red-100',
      border: 'border-red-300',
      text: 'text-red-800',
      icon: AlertTriangle,
      label: 'High Risk'
    },
    medium: {
      bg: 'bg-yellow-100',
      border: 'border-yellow-300',
      text: 'text-yellow-800',
      icon: AlertCircle,
      label: 'Medium Risk'
    },
    low: {
      bg: 'bg-green-100',
      border: 'border-green-300',
      text: 'text-green-800',
      icon: CheckCircle,
      label: 'Low Risk'
    }
  };

  const config = configs[level];
  const Icon = config.icon;

  return (
    <div className={`${config.bg} ${config.border} border-2 ${config.text} px-4 py-2 rounded-full font-semibold flex items-center gap-2`}>
      <Icon className="w-5 h-5" />
      {config.label}
    </div>
  );
}

export default RiskBadge;
