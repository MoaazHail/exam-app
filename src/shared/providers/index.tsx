import React from 'react'
import QueryProvider from './query-client.provider';
import AuthSessionProvider from './session.provider';
import ExamLockGuard from '../components/exam-lock-guard';

type ProvidersProps = {
  children: React.ReactNode;
}
function Providers({children}: ProvidersProps) {
  return (
    <QueryProvider>
      <AuthSessionProvider>
        {/* Keeps the user on a running exam */}
        <ExamLockGuard />

        {children}
      </AuthSessionProvider>
    </QueryProvider>
  )
}

export default Providers