import { WHATSAPP_NUMBER, EMAIL } from '../data/packages';

export default function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-4 shadow-lg">
      <section id="kontak" className="container my-3 text-center">
        <h2 className="fw-bold mb-3">Hubungi Kami</h2>
        <p>
          <i className="fa-solid fa-envelope text-danger me-2"></i>
          Email:{' '}
          <a href={`mailto:${EMAIL}`} className="text-decoration-none text-white">
            {EMAIL}
          </a>
        </p>
        <p>
          <i className="bi bi-whatsapp text-success me-2"></i>
          WhatsApp:{' '}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="text-decoration-none text-white"
          >
            +62-877-9283-2018
          </a>
        </p>
        <p>
          <i className="fa-solid fa-map-marker-alt text-primary me-2"></i>
          Alamat: Pulau Pari, Kepulauan Seribu, Jakarta
        </p>
      </section>
      <hr className="border-secondary" />
      <p className="mb-0">&copy; 2025 F&F Travel Pulau Pari - All Rights Reserved.</p>
    </footer>
  );
}
