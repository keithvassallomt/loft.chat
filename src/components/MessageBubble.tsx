import ReactMarkdown from 'react-markdown';
import { User } from 'lucide-react';
import { ImageCarousel, type CarouselItem } from './ImageCarousel';

export interface ServiceIcon {
  name: string;
  src: string;
}

interface MessageBubbleProps {
  author: string;
  time: string;
  content: string;
  footer?: string;
  image?: string;
  carousel?: CarouselItem[];
  serviceIcons?: ServiceIcon[];
  isUser?: boolean;
}

export function MessageBubble({ author, time, content, footer, image, carousel, serviceIcons, isUser }: MessageBubbleProps) {
  return (
    <div className={`message-group ${isUser ? 'user' : ''}`}>
      <div className="message-avatar">
        {isUser ? <User size={24} /> : <img src="/loft-outline.svg" alt="Loft Bot" style={{ width: '24px', height: '24px' }} />}
      </div>
      <div className="message-content">
        <div className="message-author">
          {author} <span className="message-time">{time}</span>
        </div>
        <div className="message-bubble">
          <ReactMarkdown>{content}</ReactMarkdown>
          {serviceIcons && serviceIcons.length > 0 && (
            <div className="service-icons">
              {serviceIcons.map((service) => (
                <div key={service.name} className="service-icon" title={service.name}>
                  <img src={service.src} alt={service.name} />
                </div>
              ))}
            </div>
          )}
          {footer && <ReactMarkdown>{footer}</ReactMarkdown>}
          {image && <img src={image} alt="Attached content" />}
          {carousel && carousel.length > 0 && <ImageCarousel items={carousel} />}
        </div>
      </div>
    </div>
  );
}
