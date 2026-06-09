import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  AlertTriangle,
  Ban,
  Archive,
  Bell,
  CheckCircle,
  FileText } from
'lucide-react';
interface SOCDashboardProps {
  onNext: () => void;
}
export function SOCDashboard({ onNext }: SOCDashboardProps) {
  const [blockedSender, setBlockedSender] = useState(false);
  const [quarantined, setQuarantined] = useState(false);
  const [notified, setNotified] = useState(false);
  const allActionsComplete = blockedSender && quarantined && notified;
  const blockedDomains = 12 + (blockedSender ? 1 : 0);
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
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Shield className="w-6 h-6 text-blue-400" />
          <h1 className="text-xl font-semibold">Security Operations Center</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h2 className="text-sm font-semibold text-slate-400 uppercase">
                  Open Incidents
                </h2>
              </div>
              <p className="text-3xl font-bold">1</p>
            </motion.div>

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
              
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <h2 className="text-sm font-semibold text-slate-400 uppercase">
                  Critical Alerts
                </h2>
              </div>
              <p className="text-3xl font-bold">1</p>
            </motion.div>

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
                delay: 0.3
              }}
              className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              
              <div className="flex items-center gap-3 mb-2">
                <Ban className="w-5 h-5 text-blue-400" />
                <h2 className="text-sm font-semibold text-slate-400 uppercase">
                  Blocked Domains
                </h2>
              </div>
              <motion.p
                key={blockedDomains}
                initial={{
                  scale: 1.2,
                  color: '#60a5fa'
                }}
                animate={{
                  scale: 1,
                  color: '#ffffff'
                }}
                className="text-3xl font-bold">
                
                {blockedDomains}
              </motion.p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Incidents Table */}
            <section className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-700">
                <h2 className="font-semibold">Active Incidents</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-900 border-b border-slate-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Severity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-700">
                      <td className="px-6 py-4 font-mono text-sm text-blue-400">
                        #INC-001
                      </td>
                      <td className="px-6 py-4 text-sm">Phishing Email</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-red-900 text-red-200 text-xs font-semibold rounded">
                          Critical
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <motion.span
                          key={allActionsComplete ? 'investigating' : 'open'}
                          initial={{
                            opacity: 0
                          }}
                          animate={{
                            opacity: 1
                          }}
                          className={`px-2 py-1 text-xs font-semibold rounded ${allActionsComplete ? 'bg-amber-900 text-amber-200' : 'bg-slate-700 text-slate-300'}`}>
                          
                          {allActionsComplete ? 'Investigating' : 'Open'}
                        </motion.span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Actions Panel */}
            <section className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h2 className="font-semibold mb-4">Response Actions</h2>
              <div className="space-y-3">
                <button
                  onClick={() => setBlockedSender(!blockedSender)}
                  className={`w-full px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-between ${blockedSender ? 'bg-green-900 text-green-100 border border-green-700' : 'bg-slate-700 hover:bg-slate-600 text-white'}`}
                  aria-pressed={blockedSender}>
                  
                  <span className="flex items-center gap-2">
                    <Ban className="w-4 h-4" />
                    Block Sender
                  </span>
                  {blockedSender && <CheckCircle className="w-5 h-5" />}
                </button>

                <button
                  onClick={() => setQuarantined(!quarantined)}
                  className={`w-full px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-between ${quarantined ? 'bg-green-900 text-green-100 border border-green-700' : 'bg-slate-700 hover:bg-slate-600 text-white'}`}
                  aria-pressed={quarantined}>
                  
                  <span className="flex items-center gap-2">
                    <Archive className="w-4 h-4" />
                    Quarantine Email
                  </span>
                  {quarantined && <CheckCircle className="w-5 h-5" />}
                </button>

                <button
                  onClick={() => setNotified(!notified)}
                  className={`w-full px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-between ${notified ? 'bg-green-900 text-green-100 border border-green-700' : 'bg-slate-700 hover:bg-slate-600 text-white'}`}
                  aria-pressed={notified}>
                  
                  <span className="flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    Notify Employees
                  </span>
                  {notified && <CheckCircle className="w-5 h-5" />}
                </button>

                {allActionsComplete &&
                <motion.button
                  initial={{
                    opacity: 0,
                    y: 10
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  onClick={onNext}
                  className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 mt-4">
                  
                    <FileText className="w-5 h-5" />
                    View Incident Report
                  </motion.button>
                }
              </div>
            </section>
          </div>
        </div>
      </main>
    </motion.div>);

}