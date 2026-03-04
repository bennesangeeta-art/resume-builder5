import { useParams, Navigate } from 'react-router-dom';
import PremiumLayout from '../components/PremiumLayout';

const steps = [
  { id: '01-problem', name: 'Problem', number: 1 },
  { id: '02-market', name: 'Market', number: 2 },
  { id: '03-architecture', name: 'Architecture', number: 3 },
  { id: '04-hld', name: 'HLD', number: 4 },
  { id: '05-lld', name: 'LLD', number: 5 },
  { id: '06-build', name: 'Build', number: 6 },
  { id: '07-test', name: 'Test', number: 7 },
  { id: '08-ship', name: 'Ship', number: 8 }
];

function StepPage() {
  const { stepId } = useParams();
  const step = steps.find(s => s.id === stepId);

  if (!step) {
    return <Navigate to="/rb/01-problem" />;
  }

  return <PremiumLayout step={step} totalSteps={8} />;
}

export default StepPage;
