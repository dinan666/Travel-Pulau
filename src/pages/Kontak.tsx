import { useState } from 'react';
import { WHATSAPP_NUMBER } from '../data/packages';

const faqItems = [
  {
    question: 'Apa saja fasilitas yang termasuk dalam paket wisata?',
    answer:
      'Paket sudah termasuk penginapan, makan 3x sehari, tour guide, dan snorkeling lengkap dengan alat.',
  },
  {
    question: 'Apakah bisa booking untuk rombongan?',
    answer:
      'Tentu bisa! Kami melayani rombongan keluarga, kantor, maupun komunitas dengan harga spesial.',
  },
  {
    question: 'Bagaimana cara melakukan pembayaran?',
    answer: 'Pembayaran bisa dilakukan melalui QRIS, transfer bank, GoPay, dan Dana.',
  },
];

export default function Kontak() {
  const [pesan, setPesan] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(pesan)}`;
    window.open(link, '_blank');
  }

  return (
    <div
      style={{
        maxWidth: 900,
        margin: '0 auto',
        padding: '120px 20px 60px',
        fontFamily: "'Segoe UI', sans-serif",
        color: '#333',
      }}
    >
      <h1 style={{ textAlign: 'center', fontSize: '2.4rem', color: '#000', marginBottom: 10 }}>
        Kontak Kami
      </h1>
      <p style={{ textAlign: 'center', marginBottom: 30 }}>
        Silakan hubungi kami jika ada pertanyaan atau ingin melakukan pemesanan.
      </p>

      <div
        style={{ display: 'flex', flexWrap: 'wrap', gap: 30, justifyContent: 'center' }}
        data-aos="fade-up"
      >
        {/* Contact Info */}
        <div
          style={{
            flex: '1 1 300px',
            background: '#f9f9f9',
            padding: 25,
            borderRadius: 12,
            boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
          }}
        >
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '1rem' }}>
            <li style={{ marginBottom: 15 }}>
              <i className="fas fa-phone" style={{ color: '#007b5e', marginRight: 8 }}></i>
              <strong>Telepon / WhatsApp:</strong>{' '}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#007b5e', textDecoration: 'none' }}
              >
                +62 877 9283 2018
              </a>
            </li>
            <li style={{ marginBottom: 15 }}>
              <i className="fas fa-envelope" style={{ color: '#007b5e', marginRight: 8 }}></i>
              <strong>Email:</strong> Trip@fnftravelpulaupari.com
            </li>
            <li style={{ marginBottom: 15 }}>
              <i className="fas fa-map-marker-alt" style={{ color: '#007b5e', marginRight: 8 }}></i>
              <strong>Lokasi:</strong> Pulau Pari, Kepulauan Seribu, Jakarta
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div
          style={{
            flex: '1 1 300px',
            background: '#f9f9f9',
            padding: 25,
            borderRadius: 12,
            boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
          }}
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <h2 style={{ marginBottom: 15 }}>Kirim Pesan</h2>
          <form onSubmit={handleSubmit}>
            <label style={{ display: 'block', marginBottom: 15 }}>
              Pesan:
              <textarea
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                placeholder="Tulis pesan di sini..."
                rows={4}
                required
                style={{
                  width: '100%',
                  padding: 10,
                  marginTop: 6,
                  border: '1px solid #ccc',
                  borderRadius: 8,
                  fontFamily: 'inherit',
                  fontSize: '1rem',
                  resize: 'vertical',
                }}
              />
            </label>
            <button
              type="submit"
              style={{
                background: '#007b5e',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: 8,
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'background 0.3s',
                width: '100%',
              }}
            >
              <i className="bi bi-whatsapp me-2"></i>
              Kirim via WhatsApp
            </button>
          </form>
        </div>
      </div>

      {/* FAQ */}
      <div
        style={{
          marginTop: 60,
          background: '#fff',
          padding: 30,
          borderRadius: 12,
          boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
        }}
        data-aos="fade-up"
      >
        <h2
          style={{
            fontSize: '1.8rem',
            color: '#012725',
            marginBottom: 25,
            textAlign: 'center',
          }}
        >
          Pertanyaan Umum (FAQ)
        </h2>

        {faqItems.map((item, i) => (
          <div
            key={i}
            style={{ marginBottom: 15, borderBottom: '1px solid #ddd', paddingBottom: 15 }}
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                padding: '10px 0',
                color: openIndex === i ? '#ffc107' : '#333',
                width: '100%',
                textAlign: 'left',
                transition: 'color 0.3s',
              }}
            >
              {item.question}
            </button>
            <div
              style={{
                maxHeight: openIndex === i ? 200 : 0,
                overflow: 'hidden',
                transition: 'max-height 0.5s ease',
                paddingLeft: 10,
                color: '#555',
              }}
            >
              <p style={{ marginTop: 10 }}>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
