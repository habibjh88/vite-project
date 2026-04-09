/**
 * Displays subtotal, total, and a recalculate button.
 *
 * This is a "presentational" component - it receives all data via props
 * and communicates back via callback props. It has no state of its own.
 */

export default function OrderSummary({ subtotal, total, onRecalculate }) {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: 16,
            padding: '12px',
            borderTop: '2px solid #e5e7eb',
        }}>
            <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, color: '#576375', marginBottom: 2 }}>
                    Subtotal: <strong>${Number(subtotal).toFixed(2)}</strong>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>
                    Total: ${Number(total).toFixed(2)}
                </div>
            </div>
            <button
                onClick={onRecalculate}
                style={{
                    height: 30,
                    fontSize: 12,
                    padding: '0 12px',
                    borderRadius: 6,
                    border: '1px solid #e5e7eb',
                    background: '#f9fafb',
                    cursor: 'pointer',
                }}
            >
                Recalculate
            </button>
        </div>
    );
}
