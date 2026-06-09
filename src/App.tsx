import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CorporateMail } from './components/CorporateMail';
import { EmailAnalysis } from './components/EmailAnalysis';
import { SOCDashboard } from './components/SOCDashboard';
import { IncidentReport } from './components/IncidentReport';
import { useScreenInit } from './useScreenInit.js';
export type Stage = 1 | 2 | 3 | 4;
export function App() {
  const screenInit = useScreenInit();
  const [stage, setStage] = useState<Stage>(screenInit?.stage as Stage || 1);
  const resetFlow = () => setStage(1);
  return (
    <div className="w-full min-h-screen bg-gray-50">
      <AnimatePresence mode="wait">
        {stage === 1 &&
        <CorporateMail key="stage-1" onNext={() => setStage(2)} />
        }
        {stage === 2 &&
        <EmailAnalysis key="stage-2" onNext={() => setStage(3)} />
        }
        {stage === 3 &&
        <SOCDashboard key="stage-3" onNext={() => setStage(4)} />
        }
        {stage === 4 && <IncidentReport key="stage-4" onReset={resetFlow} />}
      </AnimatePresence>
    </div>);

}