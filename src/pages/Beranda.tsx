import Hero from '../components/Hero';

export default function Beranda() {
  const carouselImages = [
    { src: '/images/gambar1.jpeg', alt: 'Pulau Pari 1' },
    { src: '/images/WhatsApp Image 2025-04-13 at 16.35.21_c89110c5.jpg', alt: 'Pulau Pari 2' },
    { src: '/images/WhatsApp Image 2025-04-13 at 16.35.22_b4967e41.jpg', alt: 'Pulau Pari 3' },
    { src: '/images/GOPR0755.JPG', alt: 'Pulau Pari 4' },
  ];

  const features = [
    { icon: 'bi bi-water text-info', title: 'Snorkeling & Diving', desc: 'Terumbu karang & biota laut alami.' },
    { icon: 'bi bi-bicycle text-success', title: 'Bersepeda', desc: 'Keliling pulau dengan nyaman.' },
    { icon: 'bi bi-fire text-danger', title: 'BBQ', desc: 'Pesta bersama di pinggir pantai.' },
    { icon: 'bi bi-sunrise text-warning', title: 'Hiking', desc: 'Lihat sunrise & sunset dari Bukit Matahari.' },
    { icon: 'bi bi-tree text-success', title: 'Wisata Edukasi', desc: 'Kunjungi pusat penelitian mangrove.' },
  ];

  return (
    <>
      <Hero />

      <section className="container my-5 py-5 text-center bg-light rounded shadow-lg" data-aos="fade-up">
        <div className="row align-items-center flex-column-reverse flex-md-row">
          <div className="col-md-6 text-md-start text-center mt-4 mt-md-0">
            <h2 className="fw-bold text-primary">Tentang Pulau Pari</h2>
            <p className="lead">
              Pulau Pari adalah salah satu destinasi eksotis di{' '}
              <strong>Kepulauan Seribu, Jakarta</strong> yang terkenal dengan pantai berpasir putih
              dan air laut yang jernih. Pulau ini menawarkan suasana yang tenang dan alami, jauh dari
              hiruk-pikuk kota.
            </p>
            <ul className="list-unstyled">
              {features.map((f) => (
                <li className="mb-2" key={f.title}>
                  <i className={`${f.icon} me-2`}></i>
                  <strong>{f.title}</strong> &ndash; {f.desc}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-6 mb-4 mb-md-0">
            <div
              id="carouselPulauPari"
              className="carousel slide shadow-lg rounded"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner rounded">
                {carouselImages.map((img, i) => (
                  <div className={`carousel-item ${i === 0 ? 'active' : ''}`} key={img.src}>
                    <img
                      src={img.src}
                      className="d-block w-100 img-fluid"
                      alt={img.alt}
                      style={{ objectFit: 'cover', height: '400px' }}
                    />
                  </div>
                ))}
              </div>
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselPulauPari"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
                <span className="visually-hidden">Sebelumnya</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselPulauPari"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
                <span className="visually-hidden">Berikutnya</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
