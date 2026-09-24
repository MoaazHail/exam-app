import React from 'react'
import QueryProvider from './query-client.provider';
import AuthSessionProvider from './session.provider';

type ProvidersProps = {
  children: React.ReactNode;
}
function Providers({children}: ProvidersProps) {
  return (
    <QueryProvider>
      <AuthSessionProvider>
        {children}
      </AuthSessionProvider>
    </QueryProvider>
  )
}

export default Providers