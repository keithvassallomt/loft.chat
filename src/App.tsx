import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { RightPanel } from './components/RightPanel';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');

  useEffect(() => {
    // Apply theme
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    
    if (theme !== 'system') {
      root.classList.add(theme);
    }
  }, [theme]);

  const handleNavigate = (id: string, external?: string) => {
    if (external) {
      window.location.href = external;
      return;
    }
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  const toggleTheme = () => {
    setTheme(prev => {
      if (prev === 'system') return 'dark';
      if (prev === 'dark') return 'light';
      return 'system';
    });
  };

  return (
    <div className="app-container">
      <Sidebar 
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isOpen={mobileMenuOpen}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      {/* Mobile overlays */}
      <div 
        className={`mobile-overlay ${mobileMenuOpen || rightPanelOpen ? 'open' : ''}`} 
        onClick={() => {
          setMobileMenuOpen(false);
          setRightPanelOpen(false);
        }}
      />

      <ChatArea 
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onToggleRightPanel={() => setRightPanelOpen(!rightPanelOpen)}
        activeSection={activeSection}
      />

      <RightPanel 
        isOpen={rightPanelOpen} 
        onClose={() => setRightPanelOpen(false)}
      />
    </div>
  );
}

export default App;
