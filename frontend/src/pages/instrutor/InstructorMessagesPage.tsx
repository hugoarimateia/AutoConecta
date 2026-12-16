import React from 'react';
import { AppShell } from '../../components/AppShell';
import { BookingChatView } from '../../components/BookingChatView';

export function InstructorMessagesPage() {
  return (
    <AppShell sectionTitle="Mensagens">
      <div className="stack">
        <div>
          <h1>Mensagens</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Converse com seus alunos sobre aulas confirmadas ou concluídas.
          </p>
        </div>
        <BookingChatView />
      </div>
    </AppShell>
  );
}
