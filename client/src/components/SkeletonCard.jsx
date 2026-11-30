export default function SkeletonCard() {
  return (
    <div className="product-card" style={{ pointerEvents: 'none' }}>
      <div className="skeleton" style={{ aspectRatio: '1', borderRadius: 0 }} />
      <div className="product-card-info">
        <div className="skeleton" style={{ height: '12px', width: '60%' }} />
        <div className="skeleton" style={{ height: '18px', width: '90%', marginTop: '6px' }} />
        <div className="skeleton" style={{ height: '14px', width: '40%', marginTop: '6px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
          <div className="skeleton" style={{ height: '24px', width: '30%' }} />
          <div className="skeleton" style={{ height: '32px', width: '35%', borderRadius: '999px' }} />
        </div>
      </div>
    </div>
  );
}
