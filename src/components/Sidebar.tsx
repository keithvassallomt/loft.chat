import { navigationItems } from '../data';
import { Moon, Sun } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  isOpen: boolean;
  theme: 'light' | 'dark' | 'system';
  toggleTheme: () => void;
}

export function Sidebar({ activeSection, onNavigate, isOpen, theme, toggleTheme }: SidebarProps) {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <img src="/loft.svg" alt="Loft Icon" style={{ width: '34px', height: '34px' }} />
        Loft
      </div>
      
      <div className="sidebar-nav">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const content = (
            <>
              <div className="nav-item-avatar">
                <Icon size={20} />
              </div>
              <div className="nav-item-content">
                <div className="nav-item-title">{item.label}</div>
                <div className="nav-item-excerpt">{item.excerpt}</div>
              </div>
            </>
          );
          return item.href ? (
            <a key={item.id} className="nav-item" href={item.href}>{content}</a>
          ) : (
            <div
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {content}
            </div>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <span style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>
          {theme === 'system' ? 'System Theme' : `${theme.charAt(0).toUpperCase() + theme.slice(1)} Mode`}
        </span>
        <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle Theme">
          {theme === 'dark' ? <Moon size={20}/> : <Sun size={20}/>}
        </button>
      </div>
    </div>
  );
}
