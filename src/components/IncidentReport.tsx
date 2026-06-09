import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, RotateCcw } from 'lucide-react';
interface IncidentReportProps {
  onReset: () => void;
}
const timelineEvents = [
{
  time: '09:10',
  event: 'Email Received'
},
{
  time: '09:11',
  event: 'Threat Detected'
},
{
  time: '09:13',
  event: 'Investigation Started'
},
{
  time: '09:15',
  event: 'Domain Blocked'
},
{
  time: '09:17',
  event: 'Notification Sent'
},
{
  time: '09:20',
  event: 'Incident Resolved'
}];

export function IncidentReport({ onReset }: IncidentReportProps) {
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      exit={{
        opacity: 0
      }}
      className="w-full min-h-screen bg-slate-900 text-white">
      
      <header className="border-b border-slate-700 bg-slate-800 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <FileText className="w-6 h-6 text-green-400" />
          <h1 className="text-xl font-semibold">Incident Report</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <div className="space-y-6">
          {/* Incident Header */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.1
            }}
            className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            
            <h2 className="text-2xl font-bold font-mono text-green-400 mb-6">
              #INC-001
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-400 mb-1">Threat Type</p>
                <p className="font-semibold">Phishing</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Affected Users</p>
                <p className="font-semibold">1</p>
              </div>
            </div>
          </motion.div>

          {/* Actions Taken */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.2
            }}
            className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            
            <h3 className="text-sm font-semibold text-slate-400 uppercase mb-4">
              Actions Taken
            </h3>
            <div className="space-y-3">
              {[
              'Sender Blocked',
              'Email Quarantined',
              'Employees Notified'].
              map((action, index) =>
              <motion.div
                key={action}
                initial={{
                  opacity: 0,
                  x: -20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                transition={{
                  delay: 0.3 + index * 0.1
                }}
                className="flex items-center gap-3">
                
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-slate-200">{action}</span>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Status */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.6
            }}
            className="bg-slate-800 border border-green-700 rounded-lg p-6">
            
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-400 uppercase">
                Status
              </h3>
              <span className="px-3 py-1 bg-green-900 text-green-200 font-semibold rounded-full text-sm">
                Resolved
              </span>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.7
            }}
            className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            
            <h3 className="text-sm font-semibold text-slate-400 uppercase mb-6">
              Timeline
            </h3>
            <div className="space-y-4">
              {timelineEvents.map((item, index) =>
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: -20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                transition={{
                  delay: 0.8 + index * 0.1
                }}
                className="flex gap-4">
                
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 bg-blue-400 rounded-full" />
                    {index < timelineEvents.length - 1 &&
                  <div className="w-0.5 h-full bg-slate-700 mt-1" />
                  }
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="font-mono text-sm text-blue-400">
                      {item.time}
                    </p>
                    <p className="text-slate-200 mt-1">{item.event}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Reset Button */}
          <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              delay: 1.4
            }}
            className="flex justify-center pt-4">
            
            <button
              onClick={onReset}
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2">
              
              <RotateCcw className="w-4 h-4" />
              Start Over
            </button>
          </motion.div>
        </div>
      </main>
    </motion.div>);

}