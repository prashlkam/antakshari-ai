import React, { useState, useEffect } from 'react';

interface YouTubeEmbedProps {
  embedId: string;
  title: string;
  duration?: number;
}

const YouTubeEmbed: React.FC<YouTubeEmbedProps> = ({ embedId, title, duration }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // When the song changes (new embedId), reset to show the thumbnail
  useEffect(() => {
    setIsPlaying(false);
  }, [embedId]);

  if (!isPlaying) {
    return (
      <div 
        className="aspect-video w-full relative cursor-pointer group rounded-lg overflow-hidden"
        onClick={() => setIsPlaying(true)}
        role="button"
        aria-label={`Play song: ${title}`}
      >
        <img
          src={`https://img.youtube.com/vi/${embedId}/hqdefault.jpg`}
          alt={`Thumbnail for ${title}`}
          className="w-full h-full object-cover shadow-lg"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center transition-opacity group-hover:bg-opacity-60">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 text-white opacity-80 group-hover:opacity-100 transform group-hover:scale-110 transition-transform"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <span className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
          Click to play
        </span>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full">
      <iframe
        src={`https://www.youtube.com/embed/${embedId}?autoplay=1${duration ? `&end=${duration}` : ''}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="w-full h-full rounded-lg shadow-lg"
      ></iframe>
    </div>
  );
};

export default YouTubeEmbed;
