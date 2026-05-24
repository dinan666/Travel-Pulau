import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <header
      className="d-flex align-items-center justify-content-center text-center text-white"
      style={{
        background: "url('/images/gambar1.jpeg') center/cover no-repeat",
        height: '100vh',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.4)',
        }}
      />
      <div className="container position-relative" data-aos="fade-up">
        <h1 className="display-4 fw-bold">Jelajahi Keindahan Pulau Pari</h1>
        <p className="lead">Nikmati pengalaman wisata terbaik bersama kami</p>
        <Link to="/paket" className="btn btn-warning btn-lg shadow-lg">
          Lihat Paket Wisata
        </Link>
      </div>
    </header>
  );
}
