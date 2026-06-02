import React, { useRef, useEffect, useState } from 'react';
import { Menu, Hash, Info, Volume2, VolumeX, Send } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { messages } from '../data';
import { playPopSound } from '../utils/audio';

interface ChatMessage {
  id: string;
  author: string;
  time: string;
  content: string;
  footer?: string;
  isUser: boolean;
  image?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  carousel?: any[];
  serviceIcons?: { name: string; src: string }[];
}

const botReplies = [
  { 
    keywords: ['gnome', 'focus', 'shell', 'extension'], 
    response: "### Yes, it supports GNOME natively!\nLoft integrates seamlessly with GNOME desktop, bypassing the default focus-stealing prevention via a custom Shell extension (`chat.loft.ShellHelper`). It hides minimized windows from alt-tab, overview, and dock, and uses `meta_window.activate()` internally to reliably bring chats to the foreground!" 
  },
  { 
    keywords: ['kde', 'plasma', 'kwin'], 
    response: "### KDE is fully supported!\nYou'll get native KDE Plasma panel icons via SNI. The daemon uses KWin scripting over D-Bus (`org.kde.kwin.Scripting`) to intelligently jump windows to the front when you click their tray items!" 
  },
  { 
    keywords: ['source', 'github', 'repo', 'open source', 'license'], 
    response: "### `100% Open Source`\nLoft is entirely open-source (GPL-3.0-or-later)! The codebase is partitioned into a sleek Rust libadwaita Manager GUI, a headless Rust system daemon (`zbus`, `ksni`), and a Chrome Javascript extension (Manifest V3)." 
  },
  { 
    keywords: ['platform', 'distro', 'linux', 'ubuntu', 'fedora', 'arch', 'debian', 'flatpak', 'flathub', 'appimage', 'rpm', 'deb'], 
    response: "### Available on all Linux Distros 🐧\nLoft provides native packages for RPM, DEB, and AppImage. It's also fully sandboxed on Flatpak via FriendlyHub (it is hosted there instead of Flathub since Loft spawns Chrome natively via `flatpak-spawn --host` to run proprietary codecs)!" 
  },
  { 
    keywords: ['service', 'whatsapp', 'messenger', 'slack', 'telegram', 'support'], 
    response: "### Supported Services\nCurrently, Loft supports WhatsApp, Facebook Messenger, Slack, and Telegram! Each service gets its own sandboxed Chrome profile (`~/.local/share/loft/profiles/`) and D-Bus IPC endpoint (`chat.loft.<Service>`)." 
  },
  { 
    keywords: ['architecture', 'electron', 'under the hood', 'chrome', 'rust', 'webrtc', 'video', 'call', 'how it works'], 
    response: "### Not an Electron Wrapper ⚡\nLoft uses your system's real Google Chrome instance (`--app=` UI) to ensure 100% flawless WebRTC voice and video calling support! A lightweight Rust daemon (`zbus`, `ksni`) manages native D-Bus integration and tray icons, while a Chrome extension syncs badging and DOM updates to the daemon natively!" 
  },
  { 
    keywords: ['dnd', 'do not disturb', 'notifications', 'badge'], 
    response: "### Do Not Disturb & Notifications\nThe Chrome extension intercepts the native web `Notification` constructor and parses the DOM to extract badge counts. It channels everything via Native Messaging to the Rust daemon, letting you toggle **Do Not Disturb** globally or per-app directly from the system tray menu!" 
  },
  {
    keywords: ['zoom', 'titlebar', 'minimize', 'close'],
    response: "### Seamless Desktop Integration\nLoft handles window states smartly! Clicking the window's close 'X' button hides it to the tray without killing the daemon (`Close-to-tray`). You also get a custom titlebar with built-in zoom controls (0.3x to 3.0x), completely independent for each app profile!"
  }
];

// Alphabetical autocomplete commands array
const slashCommands = [
  { cmd: '/architecture', desc: 'How does it work under the hood?' },
  { cmd: '/distro', desc: 'Is it available for my Linux distro?' },
  { cmd: '/dnd', desc: 'Does it support Do Not Disturb?' },
  { cmd: '/features', desc: 'Show basic features overview' },
  { cmd: '/gnome', desc: 'How well does it integrate with GNOME?' },
  { cmd: '/kde', desc: 'Is it supported on KDE Plasma?' },
  { cmd: '/services', desc: 'Which chat apps are available?' },
  { cmd: '/source', desc: 'Is the system open-source?' },
  { cmd: '/zoom', desc: 'Window controls & zooming' }
];

const predefinedPills = [
  "Does it support GNOME?",
  "What platforms are supported?",
  "Where's the source code?",
  "Which chat services work?",
];

interface ChatAreaProps {
  onOpenMobileMenu: () => void;
  onToggleRightPanel: () => void;
  activeSection: string;
}

export function ChatArea({ onOpenMobileMenu, onToggleRightPanel, activeSection }: ChatAreaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(messages as ChatMessage[]);
  const [isTyping, setIsTyping] = useState(false);
  const [usedPills, setUsedPills] = useState<string[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [inputValue, setInputValue] = useState('');
  
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [autocompleteFiltered, setAutocompleteFiltered] = useState(slashCommands);
  const [autocompleteIndex, setAutocompleteIndex] = useState(0);

  const soundEnabledRef = useRef(soundEnabled);
  useEffect(() => { soundEnabledRef.current = soundEnabled; }, [soundEnabled]);

  // Scroll and highlight active section
  useEffect(() => {
    if (activeSection && containerRef.current) {
      const element = document.getElementById(`section-${activeSection}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        setHighlighted(activeSection);
        const timer = setTimeout(() => {
          setHighlighted(null);
        }, 1500); 
        
        return () => clearTimeout(timer);
      }
    }
  }, [activeSection]);

  useEffect(() => {
    if (chatMessages.length <= messages.length && !isTyping) return;
    if (endOfMessagesRef.current) endOfMessagesRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages.length, isTyping]);
  
  const submitMessage = (text: string, isPill = false) => {
    if (!text.trim() || isTyping) return;
    
    if (isPill) setUsedPills(prev => [...prev, text]);
    
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newUserMsg: ChatMessage = {
      // eslint-disable-next-line react-hooks/purity
      id: `user-${Date.now()}`,
      author: 'You',
      time: timeStr,
      content: text,
      isUser: true,
    };

    setChatMessages(prev => [...prev, newUserMsg]);
    setIsTyping(true);
    setInputValue('');
    setShowAutocomplete(false);

    let responseText = "Sorry, my simulated knowledge bank doesn't have an exact answer for that yet! Try using the autocomplete `/` commands or basic keywords like 'architecture', 'service'.";
    
    // Evaluate advanced matching logic based strictly on keywords
    const lower = text.toLowerCase();
    
    let bestMatch = null;
    let maxMatchScore = 0;
    
    for (const reply of botReplies) {
      let score = 0;
      for (const kw of reply.keywords) {
        if (lower.includes(kw)) score += 1;
      }
      if (score > maxMatchScore) {
        maxMatchScore = score;
        bestMatch = reply.response;
      }
    }
    
    if (bestMatch) {
      responseText = bestMatch;
    } else if (lower.includes('/download')) {
      responseText = botReplies.find(r => r.keywords.includes('platform'))!.response;
    } else if (lower.includes('/features')) {
      responseText = "### Native Features\nLoft features native desktop notifications, system tray integration, deep OS theming (light/dark adaptive), WebRTC calling natively via Chrome, and secure Flatpak FriendlyHub isolation!";
    }

    const delay = Math.min(3000, Math.max(800, responseText.length * 15));

    setTimeout(() => {
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        author: 'Loft Bot',
        time: timeStr,
        content: responseText,
        isUser: false,
      };
      setIsTyping(false);
      setChatMessages(prev => [...prev, botMsg]);
      
      if (soundEnabledRef.current) playPopSound();
    }, delay);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMessage(inputValue, false);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    
    if (val.startsWith('/')) {
      const query = val.toLowerCase();
      const filtered = slashCommands.filter(cmd => cmd.cmd.startsWith(query));
      setAutocompleteFiltered(filtered);
      setShowAutocomplete(filtered.length > 0);
      setAutocompleteIndex(0);
    } else {
      setShowAutocomplete(false);
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (showAutocomplete) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setAutocompleteIndex(prev => (prev + 1) % autocompleteFiltered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setAutocompleteIndex(prev => (prev - 1 + autocompleteFiltered.length) % autocompleteFiltered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const selected = autocompleteFiltered[autocompleteIndex];
        setInputValue(selected.cmd);
        setShowAutocomplete(false);
      } else if (e.key === 'Escape') {
        setShowAutocomplete(false);
      }
    }
  };
  
  const handleAutocompleteClick = (cmd: string) => {
    setInputValue(cmd);
    setShowAutocomplete(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-header-left">
          <button className="icon-btn mobile-menu-btn" onClick={onOpenMobileMenu}>
            <Menu size={24} />
          </button>
          <div className="chat-header-title">
            <span className="header-desktop">
              <Hash size={20} color="var(--text-muted)" />
              welcome-to-loft
            </span>
            <span className="header-mobile">
              <img src="/loft.svg" alt="Loft Icon" style={{ width: '20px', height: '20px' }} />
              Loft
            </span>
          </div>
        </div>
        <div className="header-actions">
          <button className="icon-btn right-panel-toggle-btn" onClick={() => setSoundEnabled(!soundEnabled)} aria-label="Toggle Sound">
            {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
          <button className="icon-btn right-panel-toggle-btn" onClick={onToggleRightPanel} aria-label="Toggle Channel Info">
            <Info size={20} />
          </button>
        </div>
      </div>

      <div className="messages-area" ref={containerRef}>
        {chatMessages.map((msg) => {
          const isSectionAnchor = ['intro', 'features', 'download', 'privacy'].includes(msg.id);
          const isHighlighted = highlighted === msg.id;
          
          return (
            <div 
              key={msg.id} 
              className={`message-wrapper ${isHighlighted ? 'highlight-section' : ''}`}
            >
              {isSectionAnchor && <div id={`section-${msg.id}`} className="section-anchor" />}
              <MessageBubble 
                author={msg.author}
                time={msg.time}
                content={msg.content}
                footer={msg.footer}
                image={msg.image}
                carousel={msg.carousel}
                serviceIcons={msg.serviceIcons}
                isUser={msg.isUser}
              />
            </div>
          );
        })}
        {isTyping && (
          <div className="message-wrapper">
            <div className="message-group">
              <div className="message-avatar">
                <img src="/loft-outline.svg" alt="Loft Bot" style={{ width: '24px', height: '24px' }} />
              </div>
              <div className="message-content">
                <div className="message-author">
                   Loft Bot <span className="message-time">typing...</span>
                </div>
                <div className="message-bubble typing-indicator-bubble">
                  <div className="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={endOfMessagesRef} style={{ height: '1px' }} />
      </div>

      <div className="chat-input-area">
        <div className={`pills-container ${isInputFocused ? '' : 'hidden'}`}>
          {predefinedPills.map((pill) => (
            <button 
              key={pill}
              type="button"
              className={`pill-button ${usedPills.includes(pill) ? 'disabled' : ''}`}
              onMouseDown={(e) => {
                e.preventDefault(); // Prevents input from losing focus
                submitMessage(pill, true);
              }}
              disabled={usedPills.includes(pill) || isTyping}
            >
              {pill}
            </button>
          ))}
        </div>
        <form className="chat-input-form" onSubmit={handleCommandSubmit}>
          <div className="chat-input-wrapper">
            {showAutocomplete && (
              <div className="autocomplete-dropdown">
                {autocompleteFiltered.map((item, idx) => (
                  <div 
                     key={item.cmd}
                     className={`autocomplete-item ${idx === autocompleteIndex ? 'selected' : ''}`}
                     onMouseDown={(e) => {
                       e.preventDefault(); // Maintain focus in text input
                       handleAutocompleteClick(item.cmd);
                     }}
                     onMouseEnter={() => setAutocompleteIndex(idx)}
                  >
                    <code>{item.cmd}</code> <span className="autocomplete-desc">{item.desc}</span>
                  </div>
                ))}
              </div>
            )}
            <input 
              type="text" 
              value={inputValue} 
              onChange={handleInputChange} 
              onKeyDown={handleKeyDown}
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setTimeout(() => setIsInputFocused(false), 150)}
              placeholder="Type a message or command (e.g. /features, gnome, /download)..." 
              disabled={isTyping}
            />
            <button type="submit" className="send-btn" disabled={!inputValue.trim() || isTyping} aria-label="Send message">
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
