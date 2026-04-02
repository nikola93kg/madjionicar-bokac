'use client';

import { useState } from 'react';
import Image from 'next/image';
import VideoEmbed from '@/components/ui/VideoEmbed';
import Card from '@/components/ui/Card';
import { GALLERY_IMAGES, VIDEO_GALLERY } from '@/lib/constants';

export default function GalleryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const openLightbox = (image: { src: string; alt: string }) => {
    setSelectedImage(image);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="min-h-screen bg-gradient-dark pt-16 lg:pt-24">
      {/* Photo Gallery Section */}
      <section className="py-10 sm:py-16">
        <div className="text-center mb-8 sm:mb-12 px-4">
          <h1 className="heading-section">Galerija</h1>
          <p className="text-white font-comfortaa mt-4 text-base sm:text-lg">
            Pogledajte trenutke magije sa mojih nastupa
          </p>
        </div>

        <div className="masonry-gallery">
          {GALLERY_IMAGES.map((image, index) => (
            <Card
              key={index}
              className="gallery-item"
              enableTilt={true}
            >
              <div
                className="relative w-full aspect-[4/3] cursor-pointer"
                onClick={() => openLightbox(image)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover rounded-lg"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="gallery-overlay">
                  <i className="fa fa-search-plus"></i>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Video Gallery Section */}
      <section className="py-10 sm:py-16">
        <div className="text-center mb-8 sm:mb-12 px-4">
          <h1 className="heading-section">Video galerija</h1>
          <p className="text-white font-comfortaa mt-4 text-base sm:text-lg">
            Najlepši trenuci u pokretnim slikama
          </p>
        </div>

        <div className="video-grid">
          {VIDEO_GALLERY.map((video, index) => (
            <Card
              key={`${video.id}-${index}`}
              className="video-item"
              enableTilt={true}
            >
              <VideoEmbed videoId={video.id} title={video.title} />
              <div className="p-4 text-center">
                <h3 className="text-white font-amatic text-xl">{video.title}</h3>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-[1000] flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-8 right-8 text-white text-5xl font-light hover:text-red-600 transition-colors cursor-pointer bg-transparent border-none z-[1001]"
            aria-label="Zatvori"
          >
            &times;
          </button>
          <div className="relative max-w-[90vw] max-h-[90vh]">
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              width={1200}
              height={900}
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="text-white text-center mt-4 font-comfortaa">
              {selectedImage.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
