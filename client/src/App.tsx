import React, { useState } from 'react';
import { ConversationProvider } from './context/ConversationContext';
import { useConversation } from './hooks/useConversation';
import { ChatWindow } from './components/chat/ChatWindow';
import { LeadInfoPanel } from './components/lead-panel/LeadInfoPanel';
import { ErrorBanner } from './components/common/ErrorBanner';
import './App.css';

const AppContent: React.FC = () => {
  const { error, retryLastAction } = useConversation();
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <div className="app-container">
      {error && (
        <div className="global-error-container">
          <ErrorBanner 
            error={error} 
            onRetry={retryLastAction} 
            onDismiss={() => {}} 
          />
        </div>
      )}
      
      <main className="main-layout">
        <section className="chat-section">
          <header className="mobile-header">
            <h1>Aria Travel Assistant</h1>
            <button 
              className="panel-toggle" 
              onClick={() => setPanelOpen(!panelOpen)}
              aria-label="Toggle Lead Info"
            >
              {panelOpen ? 'Close Panel' : 'Lead Info'}
            </button>
          </header>
          <ChatWindow />
        </section>

        <aside className={`panel-section ${panelOpen ? 'open' : ''}`}>
          <LeadInfoPanel />
        </aside>
      </main>
    </div>
  );
};

function App() {
  return (
    <ConversationProvider>
      <AppContent />
    </ConversationProvider>
  );
}

export default App;
