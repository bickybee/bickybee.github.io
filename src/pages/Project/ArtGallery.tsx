import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight, faXmark } from '@fortawesome/free-solid-svg-icons';

import { ART_GALLERIES, type ArtworkGallery } from '../../data/artGallery';
import { encodePublicAssetPath } from '../../lib/encodePublicAssetPath';
import styles from './artGallery.module.css';

type GallerySelection = {
  galleryIndex: number;
  artworkIndex: number;
};

type ArtworkRowProps = {
  gallery: ArtworkGallery;
  galleryIndex: number;
  onSelectArtwork: (galleryIndex: number, artworkIndex: number) => void;
};

function ArtworkRow({ gallery, galleryIndex, onSelectArtwork }: ArtworkRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const updateScrollState = () => {
      setHasMore(row.scrollLeft + row.clientWidth < row.scrollWidth - 1);
    };

    updateScrollState();
    row.addEventListener('scroll', updateScrollState, { passive: true });

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(row);
    Array.from(row.children).forEach((artwork) => resizeObserver.observe(artwork));

    return () => {
      row.removeEventListener('scroll', updateScrollState);
      resizeObserver.disconnect();
    };
  }, []);

  const scrollToNextArtwork = () => {
    const row = rowRef.current;
    if (!row) return;

    const rowRect = row.getBoundingClientRect();
    const scrollPadding = Number.parseFloat(window.getComputedStyle(row).scrollPaddingLeft) || 0;
    const nextCardStart = rowRect.left + row.clientLeft + scrollPadding + 1;
    const nextArtwork = Array.from(row.children).find(
      (artwork) => artwork.getBoundingClientRect().left > nextCardStart,
    );
    if (!nextArtwork) return;

    const nextArtworkLeft = nextArtwork.getBoundingClientRect().left;
    row.scrollTo({
      left: row.scrollLeft + nextArtworkLeft - rowRect.left - row.clientLeft - scrollPadding,
      behavior: 'auto',
    });
  };

  return (
    <div className={styles.artworkRowFrame}>
      <div className={styles.artworkRow} ref={rowRef} aria-label={`${gallery.title} artwork`}>
        {gallery.artworks.map((artwork, artworkIndex) => (
          <button
            className={styles.artwork}
            key={artwork.src}
            type="button"
            aria-label={`View ${artwork.alt} in ${gallery.title} gallery`}
            onClick={() => onSelectArtwork(galleryIndex, artworkIndex)}
          >
            <span className={styles.thumbnail}>
              <img src={encodePublicAssetPath(artwork.src)} alt="" loading="lazy" decoding="async" />
            </span>
            <span className={styles.caption}>{artwork.caption}</span>
          </button>
        ))}
      </div>
      {hasMore && (
        <button
          className={styles.scrollNext}
          type="button"
          aria-label={`Scroll ${gallery.title} to the next artwork`}
          onClick={scrollToNextArtwork}
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      )}
    </div>
  );
}

export function ArtGallery() {
  const [selection, setSelection] = useState<GallerySelection | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeGallery = selection ? ART_GALLERIES[selection.galleryIndex] : undefined;
  const activeArtwork = activeGallery && selection
    ? activeGallery.artworks[selection.artworkIndex]
    : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!selection) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        dialog.close();
      } else if (event.key === 'ArrowLeft' && selection.artworkIndex > 0) {
        setSelection({ ...selection, artworkIndex: selection.artworkIndex - 1 });
      } else if (
        event.key === 'ArrowRight' &&
        selection.artworkIndex < ART_GALLERIES[selection.galleryIndex].artworks.length - 1
      ) {
        setSelection({ ...selection, artworkIndex: selection.artworkIndex + 1 });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selection]);

  const closeGallery = () => dialogRef.current?.close();

  const moveArtwork = (direction: -1 | 1) => {
    if (!selection) return;
    setSelection({ ...selection, artworkIndex: selection.artworkIndex + direction });
  };

  return (
    <section className={styles.gallery} aria-label="Artwork galleries">
      {ART_GALLERIES.map((gallery, galleryIndex) => (
        <section className={styles.gallerySection} key={gallery.title} aria-labelledby={`gallery-${galleryIndex}`}>
          <h2 id={`gallery-${galleryIndex}`}>{gallery.title}</h2>
          <ArtworkRow
            gallery={gallery}
            galleryIndex={galleryIndex}
            onSelectArtwork={(selectedGallery, artworkIndex) =>
              setSelection({ galleryIndex: selectedGallery, artworkIndex })}
          />
        </section>
      ))}

      <dialog
        className={styles.lightbox}
        ref={dialogRef}
        aria-label={activeGallery ? `${activeGallery.title} artwork gallery` : 'Artwork gallery'}
        onClose={() => setSelection(null)}
        onCancel={(event) => {
          event.preventDefault();
          closeGallery();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeGallery();
        }}
      >
        {activeGallery && activeArtwork && selection && (
          <div className={styles.lightboxContent}>
            <header className={styles.lightboxHeader}>
              <h2>{activeGallery.title}</h2>
              <button className={styles.closeButton} type="button" onClick={closeGallery} aria-label="Close gallery">
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </header>
            <div className={styles.lightboxArtwork}>
              <button
                className={styles.navigationButton}
                type="button"
                onClick={() => moveArtwork(-1)}
                disabled={selection.artworkIndex === 0}
                aria-label="Previous artwork"
              >
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
              <img src={encodePublicAssetPath(activeArtwork.src)} alt={activeArtwork.alt} />
              <button
                className={styles.navigationButton}
                type="button"
                onClick={() => moveArtwork(1)}
                disabled={selection.artworkIndex === activeGallery.artworks.length - 1}
                aria-label="Next artwork"
              >
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>
            <footer className={styles.lightboxFooter}>
              <p>{activeArtwork.caption}</p>
              <span>{selection.artworkIndex + 1} / {activeGallery.artworks.length}</span>
            </footer>
          </div>
        )}
      </dialog>
    </section>
  );
}
