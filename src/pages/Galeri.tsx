import { useEffect } from 'react';
import { galleryImages } from '../data/packages';
import lightbox from 'lightbox2';

export default function Galeri() {
  useEffect(() => {
    lightbox.option({
      resizeDuration: 200,
      wrapAround: true,
      albumLabel: 'Gambar %1 dari %2',
    });
  }, []);

  return (
    <section id="galeri" className="container my-5" data-aos="fade-up">
      <h2 className="text-center mb-4 fw-bold">Galeri Pulau Pari</h2>
      <div className="row g-4">
        {galleryImages.map((filename, i) => (
          <div className="col-lg-3 col-md-4 col-sm-6 col-12" key={filename} data-aos="zoom-in">
            <a
              href={`/images/${filename}`}
              data-lightbox="galeri"
              data-title={`Pulau Pari ${i + 1}`}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  paddingTop: '100%',
                  overflow: 'hidden',
                  borderRadius: '12px',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
                }}
              >
                <img
                  src={`/images/${filename}`}
                  alt={`Pulau Pari ${i + 1}`}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
