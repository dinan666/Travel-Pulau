import type { PackageData } from '../data/packages';

interface Props {
  pkg: PackageData;
  delay: number;
  onOrder: (name: string) => void;
}

export default function PackageCard({ pkg, delay, onOrder }: Props) {
  return (
    <div className="col-md-4">
      <div className="card h-100 shadow-sm" data-aos="fade-up-right" data-aos-delay={delay}>
        <img
          src={pkg.image}
          className="card-img-top"
          alt={pkg.displayName}
          style={{ objectFit: 'cover', height: '220px' }}
        />
        <div className="card-body text-center d-flex flex-column">
          <h5 className="card-title fw-bold" style={{ color: '#023e8a' }}>
            {pkg.displayName}
          </h5>
          <button
            className="btn btn-primary mt-auto"
            onClick={() => onOrder(pkg.name)}
          >
            Pesan Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
