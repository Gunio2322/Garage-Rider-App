import { useState, useEffect } from 'react';

/**
 * Komponent galerii zdjęć z lightbox
 */
const BlogGallery = ({ images, className = '' }) => {
  const [currentImage, setCurrentImage] = useState(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const openLightbox = (image, index) => {
    setCurrentImage({ ...image, index });
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setCurrentImage(null);
  };

  const nextImage = () => {
    if (currentImage && currentImage.index < images.length - 1) {
      const nextIndex = currentImage.index + 1;
      setCurrentImage({ ...images[nextIndex], index: nextIndex });
    }
  };

  const prevImage = () => {
    if (currentImage && currentImage.index > 0) {
      const prevIndex = currentImage.index - 1;
      setCurrentImage({ ...images[prevIndex], index: prevIndex });
    }
  };

  // Escape key handler
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') closeLightbox();
    };

    if (isLightboxOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isLightboxOpen]);

  return (
    <>
      <div className={`blog-gallery ${className}`}>
        {images.map((image, index) => (
          <div key={index} className="blog-gallery-item">
            <img
              src={image.src}
              alt={image.alt || `Zdjęcie ${index + 1}`}
              loading="lazy"
              onClick={() => openLightbox(image, index)}
              className="blog-gallery-image"
            />
            {image.caption && (
              <div className="blog-gallery-caption">{image.caption}</div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {isLightboxOpen && currentImage && (
        <div className="blog-lightbox" onClick={closeLightbox}>
          <div className="blog-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="blog-lightbox-close" onClick={closeLightbox}>
              <i className="fas fa-times"></i>
            </button>
            
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="blog-lightbox-image"
            />
            
            {images.length > 1 && (
              <>
                <button 
                  className="blog-lightbox-nav blog-lightbox-prev"
                  onClick={prevImage}
                  disabled={currentImage.index === 0}
                >
                  <i className="fas fa-chevron-left"></i>
                </button>
                <button 
                  className="blog-lightbox-nav blog-lightbox-next"
                  onClick={nextImage}
                  disabled={currentImage.index === images.length - 1}
                >
                  <i className="fas fa-chevron-right"></i>
                </button>
              </>
            )}
            
            {currentImage.caption && (
              <div className="blog-lightbox-caption">{currentImage.caption}</div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

/**
 * Komponent porównania Before/After
 */
const BeforeAfterComparison = ({ beforeImage, afterImage, className = '' }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <div 
      className={`before-after-container ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseUp}
    >
      <div className="before-after-images">
        <img
          src={afterImage.src}
          alt={afterImage.alt || 'Po'}
          className="before-after-after"
        />
        <div 
          className="before-after-before"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={beforeImage.src}
            alt={beforeImage.alt || 'Przed'}
          />
        </div>
      </div>
      
      <div 
        className="before-after-slider"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
      >
        <div className="before-after-handle">
          <i className="fas fa-arrows-alt-h"></i>
        </div>
      </div>
      
      <div className="before-after-labels">
        <span className="before-label">Przed</span>
        <span className="after-label">Po</span>
      </div>
    </div>
  );
};

/**
 * Komponent video z custom kontrolkami
 */
const BlogVideo = ({ src, poster, caption, autoplay = false, loop = false, className = '' }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);
  const handleTimeUpdate = (e) => setCurrentTime(e.target.currentTime);
  const handleLoadedMetadata = (e) => setDuration(e.target.duration);

  return (
    <div className={`blog-video-container ${className}`}>
      <video
        className="blog-video"
        src={src}
        poster={poster}
        controls
        autoPlay={autoplay}
        loop={loop}
        preload="metadata"
        onPlay={handlePlay}
        onPause={handlePause}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
      />
      {caption && <div className="blog-video-caption">{caption}</div>}
    </div>
  );
};

/**
 * Komponent audio z custom kontrolkami
 */
const BlogAudio = ({ src, title, description, className = '' }) => {
  return (
    <div className={`blog-audio-container ${className}`}>
      <div className="blog-audio-info">
        <i className="fas fa-volume-up"></i>
        <div className="blog-audio-details">
          {title && <div className="blog-audio-title">{title}</div>}
          {description && <div className="blog-audio-description">{description}</div>}
        </div>
      </div>
      <audio className="blog-audio" src={src} controls preload="metadata" />
    </div>
  );
};

/**
 * Komponent YouTube embed
 */
const YouTubeEmbed = ({ videoId, title, className = '' }) => {
  return (
    <div className={`blog-youtube-container ${className}`}>
      <div className="blog-youtube-wrapper">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title || 'YouTube video'}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="blog-youtube-iframe"
        />
      </div>
    </div>
  );
};

export {
  BlogGallery,
  BeforeAfterComparison,
  BlogVideo,
  BlogAudio,
  YouTubeEmbed
};