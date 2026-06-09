import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Shield, Users, Server, AlertTriangle } from 'lucide-react';
interface CorporateMailProps {
  onNext: () => void;
}
type Email = {
  id: string;
  from: string;
  subject: string;
  icon: React.ReactNode;
  isNew?: boolean;
};
const emails: Email[] = [
  {
    id: '1',
    from: 'Команда безопасности',
    subject: 'Ежемесячное обновление безопасности',
    icon: < Shield className="w-5 h-5" />
  },
  {
    id: '2',
    from: 'HR Department',
    subject: 'Напоминание о регистрации в программе льгот',
    icon: <Users className="w-5 h-5" />
  },
  {
    id: '3',
    from: 'System Administrator',
    subject: 'Срочно: Срок действия пароля истекает.',
    icon: <Server className="w-5 h-5" />,
    isNew: true
  }];

export function CorporateMail({ onNext }: CorporateMailProps) {
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);
  const selected = emails.find((e) => e.id === selectedEmail);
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
      className="w-full min-h-screen bg-white">

      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Mail className="w-6 h-6 text-blue-600" />
          <h1 className="text-xl font-semibold text-gray-900">
            Corporate Mail
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[600px]">
          {/* Email List */}
          <section
            className="lg:col-span-1 bg-white border border-gray-200 rounded-lg overflow-hidden"
            aria-label="Inbox">

            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">Inbox</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {emails.map((email) =>
                <button
                  key={email.id}
                  onClick={() => setSelectedEmail(email.id)}
                  className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 ${selectedEmail === email.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''}`}
                  aria-pressed={selectedEmail === email.id}>

                  <div className="text-gray-600">{email.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900 truncate">
                        {email.from}
                      </p>
                      {email.isNew &&
                        <span className="px-2 py-0.5 bg-blue-600 text-white text-xs font-semibold rounded">
                          NEW
                        </span>
                      }
                    </div>
                    <p className="text-sm text-gray-600 truncate">
                      {email.subject}
                    </p>
                  </div>
                </button>
              )}
            </div>
          </section>

          {/* Email Reading Pane */}
          <section
            className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-6"
            aria-label="Email content">

            {!selected ?
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <Mail className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>Select an email to read</p>
                </div>
              </div> :

              <motion.div
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                className="space-y-6">

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-1" />
                    <div className="flex-1">
                      <h2 className="text-lg font-semibold text-gray-900">
                        {selected.subject}
                      </h2>
                      <p className="text-sm text-gray-600 mt-1">
                        От:{' '}
                        <span className="font-mono">
                          admin@company-security-support.com
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="prose prose-sm max-w-none">
                    <p className="text-gray-700">Уважаемый сотрудник!</p>
                    <p className="text-gray-700 mt-4">
                      Срок действия вашего пароля истекает сегодня. Пожалуйста, немедленно подтвердите свою учетную запись.
                    </p>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      disabled
                      className="px-4 py-2 bg-gray-100 text-gray-400 rounded-lg font-medium cursor-not-allowed"
                      aria-disabled="true">

                      Подтвердите учетную запись

                    </button>
                    <button
                      disabled
                      className="px-4 py-2 bg-gray-100 text-gray-400 rounded-lg font-medium cursor-not-allowed"
                      aria-disabled="true">

                      Сообщить о фишинге
                    </button>
                  </div>
                </div>

                {selected.id === '3' &&
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    transition={{
                      delay: 0.3
                    }}
                    className="border-t border-gray-200 pt-6">

                    <button
                      onClick={onNext}
                      className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">

                      <Shield className="w-5 h-5" />
                      Анализ электронной почты
                    </button>
                  </motion.div>
                }
              </motion.div>
            }
          </section>
        </div>
      </main>
    </motion.div>);

}