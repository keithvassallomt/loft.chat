import ReactMarkdown from 'react-markdown';
import { User } from 'lucide-react';
import { ImageCarousel, type CarouselItem } from './ImageCarousel';

interface MessageBubbleProps {
  author: string;
  time: string;
  content: string;
  image?: string;
  carousel?: CarouselItem[];
  isUser?: boolean;
}

export function MessageBubble({ author, time, content, image, carousel, isUser }: MessageBubbleProps) {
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
          {image && <img src={image} alt="Attached content" />}
          {carousel && carousel.length > 0 && <ImageCarousel items={carousel} />}
        </div>
      </div>
    </div>
  );
}
