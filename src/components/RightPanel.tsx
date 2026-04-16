import { useEffect, useState } from 'react';
import { Download, ExternalLink, X, Info, Tag, Zap } from 'lucide-react';
import { SiAppimage, SiDebian, SiRedhat, SiFlatpak } from '@icons-pack/react-simple-icons';

interface RightPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ReleaseData {
  tag_name: string;
  published_at: string;
  html_url: string;
}

export function RightPanel({ isOpen, onClose }: RightPanelProps) {
  const [release, setRelease] = useState<ReleaseData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/repos/keithvassallomt/loft/releases/latest')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setRelease(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching release:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className={`right-panel ${isOpen ? 'open' : ''}`}>
      <div className="right-panel-header">
        <h3>Channel Info</h3>
        <button className="icon-btn mobile-close-btn" onClick={onClose}>
          <X size={20} />
        </button>
      </div>

      <div className="right-panel-content">
        <div className="info-block">
          <h4><Info size={16} /> About</h4>
          <p className="info-text">
            Loft turns web-based messaging services into proper Linux desktop applications.
          </p>
          <a href="https://github.com/keithvassallomt/loft" target="_blank" rel="noreferrer" className="github-link">
            <ExternalLink size={16} /> View on GitHub
          </a>
        </div>

        <div className="info-block">
          <h4><Tag size={16} /> Latest Release</h4>
          {loading ? (
            <p className="info-text">Loading...</p>
          ) : release ? (
            <div className="release-info">
              <span className="version-badge">{release.tag_name}</span>
              <span className="release-date">
                {(() => {
                  const d = new Date(release.published_at);
                  const day = d.getDate();
                  const suffix = [11,12,13].includes(day) ? 'th' : {1:'st',2:'nd',3:'rd'}[day % 10] || 'th';
                  return `${day}${suffix} ${d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}`;
                })()}
              </span>
              <a href={release.html_url} target="_blank" rel="noreferrer" className="release-link">
                View Release Notes
              </a>
            </div>
          ) : (
            <p className="info-text">Failed to load latest release.</p>
          )}
          <a href="https://friendlyhub.org/apps/chat.loft.Loft" target="_blank" rel="noreferrer" style={{ marginTop: '16px', display: 'block' }}>
            <img src="/friendlyhub-badge-black.svg" alt="Get it on FriendlyHub" className="friendly-badge friendlyhub-badge friendly-badge-black" />
            <img src="/friendlyhub-badge-white.svg" alt="Get it on FriendlyHub" className="friendly-badge friendlyhub-badge friendly-badge-white" />
          </a>
        </div>

        <div className="info-block">
          <h4><Zap size={16} /> Quick Downloads</h4>
          <div className="download-buttons">
            {release ? (() => {
              const ver = release.tag_name.replace(/^v/, '');
              const base = `https://github.com/keithvassallomt/loft/releases/download/${release.tag_name}`;
              return (
                <>
                  <a href={`${base}/Loft-${ver}-x86_64.AppImage`} className="dl-btn">
                    <SiAppimage size={16} /> AppImage
                  </a>
                  <a href={`${base}/loft-${ver}-1.x86_64.rpm`} className="dl-btn">
                    <SiRedhat size={16} /> RPM Package
                  </a>
                  <a href={`${base}/loft_${ver}-1_amd64.deb`} className="dl-btn">
                    <SiDebian size={16} /> DEB Package
                  </a>
                  <a href={`${base}/Loft-${ver}.flatpak`} className="dl-btn">
                    <SiFlatpak size={16} /> Flatpak
                  </a>
                </>
              );
            })() : (
              <a href="https://github.com/keithvassallomt/loft/releases/latest" className="dl-btn" target="_blank" rel="noreferrer">
                <Download size={16} /> View Releases
              </a>
            )}
          </div>
        </div>

      </div>

      <div className="right-panel-footer">
        <a href="https://friendlymanifesto.org" target="_blank" rel="noreferrer">
          <img src="/friendly-manifesto-badge-black.svg" alt="Friendly Manifesto" className="friendly-badge friendly-badge-black" />
          <img src="/friendly-manifesto-badge-white.svg" alt="Friendly Manifesto" className="friendly-badge friendly-badge-white" />
        </a>
        <p className="copyright">&copy; {new Date().getFullYear()} Keith Vassallo</p>
      </div>
    </div>
  );
}
