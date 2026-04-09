import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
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

    const handleUpdateItemQty = (itemId, newQty) => {
        setItems(prev => prev.map(item =>
            item.item_id === itemId
                ? { ...item, quantity: newQty, total: newQty * item.unit_price }
                : item
        ));
    };

    const handleUpdateItemPrice = (itemId, newPrice) => {
        setItems(prev => prev.map(item =>
            item.item_id === itemId
                ? { ...item, unit_price: newPrice, total: item.quantity * newPrice }
                : item
        ));
    };

    const handleRemoveItem = (itemId) => {
        setItems(prev => prev.filter(item => item.item_id !== itemId));
    };

    const handleRecalculate = () => {
        setItems(prev => prev.map(item => ({
            ...item,
            total: item.quantity * item.unit_price,
        })));
    };

    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const total = subtotal;

    return (
        <div className="max-w-2xl mx-auto py-10 px-4">
            <Button variant="ghost" size="sm" asChild className="mb-4">
                <Link to="/"><ArrowLeft className="size-4" /> Back</Link>
            </Button>

            <Card>
                <CardHeader>
                    <CardTitle>Order Items</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead className="text-center w-16">Qty</TableHead>
                                <TableHead className="text-right w-24">Price</TableHead>
                                <TableHead className="text-right w-20">Total</TableHead>
                                <TableHead className="w-10"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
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
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center text-muted-foreground py-6">
                                        No items yet.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    <OrderSummary
                        subtotal={subtotal}
                        total={total}
                        onRecalculate={handleRecalculate}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
