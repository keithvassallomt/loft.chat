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
    response: "### Yes, it supports GNOME natively!\nLoft integrates with GNOME via a Shell helper (installed on request straight from extensions.gnome.org, UUID `loft-shell-helper@loft.chat`) that bypasses the default focus-stealing prevention using `meta_window.activate()`, hides minimized windows from alt-tab/overview/dock, and drives a combined panel menu listing every running service!"
  },
  {
    keywords: ['kde', 'plasma', 'kwin'],
    response: "### KDE is fully supported!\nOn KDE Plasma you get a native SNI tray icon, and window focus/hide is driven by KWin scripting over D-Bus (`org.kde.kwin.Scripting`) — clicking a tray entry reliably jumps that service's window to the front!"
  },
  {
    keywords: ['source', 'github', 'repo', 'open source', 'license'],
    response: "### `100% Open Source`\nLoft is entirely open-source (GPL-3.0-or-later)! Nearly all of it is TypeScript: main process, sandboxed preloads, and renderer, with a Svelte 5 (runes) + Vite hub as the manager UI, and hand-rolled D-Bus integration on Linux via `dbus-next`. Small native helpers do what Electron can't on Windows (in Rust) and macOS (in Objective-C++)."
  },
  {
    keywords: ['platform', 'distro', 'linux', 'ubuntu', 'fedora', 'arch', 'debian', 'flatpak', 'flathub', 'appimage', 'rpm', 'deb', 'macos', 'macbook', 'apple', 'dmg', 'windows', 'microsoft'],
    response: "### Linux, macOS and Windows 🐧🍎🪟\n- **Linux**: the **.deb** for Debian-based distros, the **.rpm** for Red Hat-based ones, and **Flatpak** or **AppImage** for everything else.\n- **macOS**: a **.dmg** for macOS 15 or later on Apple silicon.\n- **Windows**: an **.exe** installer for Windows 11. It isn't signed yet, so Windows may warn about it: choose **More info**, then **Run anyway**."
  },
  {
    keywords: ['service', 'whatsapp', 'messenger', 'slack', 'telegram', 'element', 'nextcloud', 'talk', 'support'],
    response: "### Supported Services\nLoft supports six services: WhatsApp, Facebook Messenger, Slack, Telegram, Element (Matrix), and NextCloud Talk (self-hosted). Each account is isolated in its own Electron session partition — and you can add multiple accounts of the same service side by side!"
  },
  {
    keywords: ['architecture', 'electron', 'under the hood', 'chrome', 'rust', 'webrtc', 'video', 'call', 'how it works'],
    response: "### Not an Electron Wrapper — Just Electron ⚡\nLoft is a single self-contained Electron app that bundles Chromium directly, so voice, video, and screen-share calls all run in-process — no external browser, no separate daemon. Sandboxed preloads take over badge scraping and notification interception, and the tray + D-Bus integration is hand-rolled with `dbus-next`!"
  },
  {
    keywords: ['dnd', 'do not disturb', 'notifications', 'badge'],
    response: "### Do Not Disturb & Notifications\nSandboxed preloads wrap the web `Notification` API directly and scrape unread badge counts straight from the page — no browser extension or messaging layer involved. A single combined tray icon lets you toggle **Do Not Disturb** globally or per-service, right from the menu!"
  },
  {
    keywords: ['zoom', 'titlebar', 'minimize', 'close'],
    response: "### Seamless Desktop Integration\nEvery service window has a structural titlebar with built-in zoom controls (0.3x to 3.0x), independent per service. Clicking the close ✕ button hides the window to the tray (`close-to-tray`) — the service keeps running in the background, badges and all!"
  },
  {
    keywords: ['grid', 'tile', 'tiles', 'layout', 'split'],
    response: "### Grid View 🔲\nPin the **Grid** entry at the top of the rail to tile several live services at once inside the same window — drag a service in, resize by dragging the gutters, and move a cell with its header handle. The arrangement is a binary split tree that's saved automatically, so it's exactly how you left it next time!"
  },
  {
    keywords: ['accounts', 'account', 'multi-account'],
    response: "### Multiple Accounts\nNeed two Slack workspaces or two WhatsApp numbers? Loft supports multiple accounts per service — the first keeps the plain service name, and each extra one gets its own icon, session partition, and D-Bus object, so they stay completely independent!"
  }
];

// Alphabetical autocomplete commands array
const slashCommands = [
  { cmd: '/accounts', desc: 'Can I add multiple accounts of one service?' },
  { cmd: '/architecture', desc: 'How does it work under the hood?' },
  { cmd: '/distro', desc: 'Is it available for my Linux distro?' },
  { cmd: '/dnd', desc: 'Does it support Do Not Disturb?' },
  { cmd: '/features', desc: 'Show basic features overview' },
  { cmd: '/gnome', desc: 'How well does it integrate with GNOME?' },
  { cmd: '/grid', desc: 'Can it tile several services at once?' },
  { cmd: '/kde', desc: 'Is it supported on KDE Plasma?' },
  { cmd: '/platforms', desc: 'Does it run on Linux, macOS and Windows?' },
  { cmd: '/services', desc: 'Which chat apps are available?' },
  { cmd: '/source', desc: 'Is the system open-source?' },
  { cmd: '/zoom', desc: 'Window controls & zooming' }
];

const predefinedPills = [
  "Does it support GNOME?",
  "What platforms are supported?",
  "Where's the source code?",
  "Which chat services work?",
  "Can I run multiple accounts?",
  "What's the Grid view?",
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
      responseText = "### Native Features\nLoft packs a unified window with a live **Grid** view, multiple accounts per service, a single combined tray icon, native notifications with avatars, global + per-service **Do Not Disturb**, and in-process voice/video/screen-share calling — all inside one self-contained Electron app!";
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
