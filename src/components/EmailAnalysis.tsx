import React from 'react';
import { motion } from 'framer-motion';
import { Shield, XCircle, AlertTriangle, FileText } from 'lucide-react';
interface EmailAnalysisProps {
  onNext: () => void;
}
export function EmailAnalysis({ onNext }: EmailAnalysisProps) {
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
      className="w-full min-h-screen bg-gray-50">
      
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <Shield className="w-6 h-6 text-blue-600" />
          <h1 className="text-xl font-semibold text-gray-900">
            Email Security Analysis
          </h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <div className="space-y-6">
          {/* Sender Info */}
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
            className="bg-white border border-gray-200 rounded-lg p-6">
            
            <h2 className="text-sm font-semibold text-gray-500 uppercase mb-3">
              Sender Information
            </h2>
            <p className="font-mono text-gray-900">
              admin@company-security-support.com
            </p>
          </motion.div>

          {/* Authentication Results */}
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
            className="bg-white border border-gray-200 rounded-lg p-6">
            
            <h2 className="text-sm font-semibold text-gray-500 uppercase mb-4">
              Authentication Results
            </h2>
            <div className="space-y-3">
              {[
              {
                label: 'SPF',
                status: 'Failed'
              },
              {
                label: 'DKIM',
                status: 'Failed'
              },
              {
                label: 'DMARC',
                status: 'Failed'
              }].
              map((check) =>
              <div
                key={check.label}
                className="flex items-center justify-between py-2">
                
                  <span className="font-medium text-gray-700">
                    {check.label}:
                  </span>
                  <div className="flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-600" />
                    <span className="text-red-600 font-semibold">
                      {check.status}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Domain Info */}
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
            className="bg-white border border-gray-200 rounded-lg p-6">
            
            <h2 className="text-sm font-semibold text-gray-500 uppercase mb-4">
              Domain Analysis
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <span className="font-medium text-gray-700">Domain Age:</span>
                <span className="text-amber-600 font-semibold">3 days</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="font-medium text-gray-700">Reputation:</span>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <span className="text-red-600 font-semibold">Malicious</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Risk Score */}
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
              delay: 0.4
            }}
            className="bg-white border border-red-200 rounded-lg p-6">
            
            <h2 className="text-sm font-semibold text-gray-500 uppercase mb-4">
              Risk Score
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-red-600">95%</span>
                <span className="px-3 py-1 bg-red-100 text-red-700 font-semibold rounded-full text-sm">
                  Critical Risk
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{
                    width: 0
                  }}
                  animate={{
                    width: '95%'
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.6,
                    ease: 'easeOut'
                  }}
                  className="h-full bg-red-600" />
                
              </div>
            </div>
          </motion.div>

          {/* Action Button */}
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
              delay: 0.8
            }}>
            
            <button
              onClick={onNext}
              className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
              
              <FileText className="w-5 h-5" />
              Create Incident
            </button>
          </motion.div>
        </div>
      </main>
    </motion.div>);

}