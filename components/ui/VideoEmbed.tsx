interface VideoEmbedProps {
  videoId: string;
  title: string;
  className?: string;
}

export default function VideoEmbed({ videoId, title, className = '' }: VideoEmbedProps) {
  return (
    <div className={`video-wrapper ${className}`}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
