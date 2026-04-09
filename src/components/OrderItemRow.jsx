/**
 * Single row in the order items table.
 *
 * KEY CONCEPT: `key` prop on inputs
 * -----------------------------------
 * The inputs use `key={`qty-${item.item_id}-${item.quantity}`}`.
 * This forces React to DESTROY and RECREATE the input whenever the
 * state value changes (from a blur event or parent update).
 *
 * Why? Because we use `defaultValue` (uncontrolled input) for performance -
 * the input manages its own internal value while the user types.
 * But when the parent state updates (e.g., after onBlur), we need the
 * input to reflect the new value. Changing the `key` tells React
 * "this is a new input" so it re-mounts with the fresh defaultValue.
 *
 * Alternative: Use `value` + `onChange` (controlled input), but that
 * requires more state wiring and re-renders on every keystroke.
 */

export default function OrderItemRow({ item, onUpdateQty, onUpdatePrice, onRemove }) {
    const inputStyle = {
        borderRadius: 6,
        border: '1px solid #e5e7eb',
        padding: '3px',
        fontSize: 12,
    };

    return (
        <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
            {/* Product Name */}
            <td style={{ padding: '8px 12px' }}>{item.name}</td>

            {/* Quantity - uncontrolled input, updates on blur */}
            <td style={{ textAlign: 'center', padding: '8px 12px' }}>
                <input
                    type="number"
                    key={`qty-${item.item_id}-${item.quantity}`}
                    defaultValue={item.quantity}
                    min={1}
                    onBlur={(e) => {
                        const val = parseInt(e.target.value);
                        if (val > 0 && val !== item.quantity) {
                            onUpdateQty(item.item_id, val);
                        }
                    }}
                    style={{ ...inputStyle, width: 44, textAlign: 'center' }}
                />
            </td>

            {/* Unit Price - uncontrolled input, updates on blur */}
            <td style={{ textAlign: 'right', padding: '8px 12px' }}>
                <input
                    type="number"
                    key={`price-${item.item_id}-${item.unit_price}`}
                    defaultValue={item.unit_price}
                    min={0}
                    step="0.01"
                    onBlur={(e) => {
                        const val = parseFloat(e.target.value);
                        if (!isNaN(val) && val !== item.unit_price) {
                            onUpdatePrice(item.item_id, val);
                        }
                    }}
                    style={{ ...inputStyle, width: 70, textAlign: 'right' }}
                />
            </td>

            {/* Computed Total (qty * price) */}
            <td style={{ textAlign: 'right', padding: '8px 12px', fontWeight: 500 }}>
                ${Number(item.total).toFixed(2)}
            </td>

            {/* Delete Button */}
            <td style={{ textAlign: 'center', padding: '8px 12px' }}>
                <button
                    onClick={() => onRemove(item.item_id)}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#dc2626',
                        padding: 2,
                        fontSize: 16,
                    }}
                    title="Remove item"
                >
                    &#x1D5EB;{/* Using × symbol instead of lucide-react Trash2 icon */}
                </button>
            </td>
        </tr>
    );
}
