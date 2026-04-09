import { useState } from 'react';
import OrderItemRow from './OrderItemRow';
import OrderSummary from './OrderSummary';

// Mock data - no WooCommerce, just local state
const initialItems = [
    { item_id: 1, name: 'Chicken Burger', quantity: 2, unit_price: 8.99, total: 17.98 },
    { item_id: 2, name: 'French Fries', quantity: 1, unit_price: 3.50, total: 3.50 },
    { item_id: 3, name: 'Cola Drink', quantity: 3, unit_price: 1.99, total: 5.97 },
];

export default function OrderItems() {
    const [items, setItems] = useState(initialItems);

    // Update quantity for a specific item
    const handleUpdateItemQty = (itemId, newQty) => {
        setItems(prev => prev.map(item =>
            item.item_id === itemId
                ? { ...item, quantity: newQty, total: newQty * item.unit_price }
                : item
        ));
    };

    // Update price for a specific item
    const handleUpdateItemPrice = (itemId, newPrice) => {
        setItems(prev => prev.map(item =>
            item.item_id === itemId
                ? { ...item, unit_price: newPrice, total: item.quantity * newPrice }
                : item
        ));
    };

    // Remove an item
    const handleRemoveItem = (itemId) => {
        setItems(prev => prev.filter(item => item.item_id !== itemId));
    };

    // Recalculate all totals (useful if data gets out of sync)
    const handleRecalculate = () => {
        setItems(prev => prev.map(item => ({
            ...item,
            total: item.quantity * item.unit_price,
        })));
    };

    // Derived values - computed from items state
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const total = subtotal; // Could add tax, discounts, etc.

    return (
        <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, marginTop: 16, background: '#fff' }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>
                <h3 style={{ margin: 0 }}>Order Items</h3>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                        <th style={{ textAlign: 'left', padding: '8px 12px', fontWeight: 500 }}>Product</th>
                        <th style={{ textAlign: 'center', padding: '8px 12px', fontWeight: 500, width: 60 }}>Qty</th>
                        <th style={{ textAlign: 'right', padding: '8px 12px', fontWeight: 500, width: 90 }}>Price</th>
                        <th style={{ textAlign: 'right', padding: '8px 12px', fontWeight: 500, width: 80 }}>Total</th>
                        <th style={{ textAlign: 'center', padding: '8px 12px', fontWeight: 500, width: 40 }}></th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(item => (
                        <OrderItemRow
                            key={item.item_id}
                            item={item}
                            onUpdateQty={handleUpdateItemQty}
                            onUpdatePrice={handleUpdateItemPrice}
                            onRemove={handleRemoveItem}
                        />
                    ))}
                    {items.length === 0 && (
                        <tr>
                            <td colSpan={5} style={{ padding: '16px 12px', textAlign: 'center', color: '#9ca3af', fontSize: 12 }}>
                                No items yet.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
            <OrderSummary
                subtotal={subtotal}
                total={total}
                onRecalculate={handleRecalculate}
            />
        </div>
    );
}
