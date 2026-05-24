import { useState, useRef } from 'react';
import { packages, priceTables, additionalCosts, WHATSAPP_NUMBER } from '../data/packages';
import PackageCard from '../components/PackageCard';

export default function Paket() {
  const [selectedPkg, setSelectedPkg] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);

  function bukaModal(namaPaket: string) {
    setSelectedPkg(namaPaket);
    // Use Bootstrap modal via JS
    const modalEl = modalRef.current;
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Halo, saya ingin memesan ${selectedPkg}. Apakah masih tersedia?`
  )}`;

  return (
    <>
      {/* Package Cards */}
      <section id="paket" className="container" data-aos="fade-up">
        <h2 className="text-center mb-4 fw-bold">Paket Wisata</h2>
        <div className="row g-4">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} delay={(i + 1) * 100} onOrder={bukaModal} />
          ))}
        </div>
      </section>

      {/* Order Modal */}
      <div className="modal fade" ref={modalRef} id="pesanModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Konfirmasi Pesanan</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              Anda akan memesan <strong>{selectedPkg}</strong>.
              <br />
              Silakan hubungi WhatsApp kami untuk konfirmasi!
            </div>
            <div className="modal-footer">
              <a href={waLink} target="_blank" rel="noreferrer" className="btn btn-success">
                Hubungi WhatsApp
              </a>
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Batal
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Facility Cards */}
      <section className="container" data-aos="fade-up">
        <h2 className="text-center fw-bold mb-4">Fasilitas Paket Wisata</h2>
        <div className="row g-4 justify-content-center">
          {packages.map((pkg) => (
            <div className="col-md-4" key={pkg.id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <h5 className="card-title fw-bold" style={{ color: '#023e8a' }}>
                    {pkg.name === 'Paket Hemat'
                      ? 'Paket 2H1M'
                      : pkg.name === 'Paket Favorit'
                      ? 'Paket 3H2M'
                      : 'Paket 2H1M (Ancol)'}
                  </h5>
                  <ul className="mt-3">
                    {pkg.facilities.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Price Tables */}
      <section id="paket-wisata" className="container my-5" data-aos="fade-up">
        <h2 className="fw-bold text-center mb-4">List Harga Paket Wisata</h2>
        <div className="row g-4">
          {priceTables.map((table) => (
            <div className="col-12 col-md-6" key={table.title}>
              <div className={`card h-100 ${table.borderColor}`}>
                <div className={`card-header fw-bold ${table.headerColor}`}>
                  {table.title}
                </div>
                <div className="card-body" style={{ overflowX: 'auto' }}>
                  <table className="table table-bordered text-center mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Jumlah Orang</th>
                        <th>Harga per Orang (Rp)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {table.prices.map((row) => (
                        <tr key={row.group}>
                          <td>{row.group}</td>
                          <td>{row.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}

          {/* Additional Costs */}
          <div className="col-12 col-md-6">
            <div className="card h-100 border-danger">
              <div className="card-header bg-danger text-white fw-bold">
                Biaya Tambahan (Opsional)
              </div>
              <div className="card-body" style={{ overflowX: 'auto' }}>
                <table className="table table-bordered text-center mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Fasilitas Tambahan</th>
                      <th>Harga (Rp)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {additionalCosts.map((item) => (
                      <tr key={item.name}>
                        <td>{item.name}</td>
                        <td>{item.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
