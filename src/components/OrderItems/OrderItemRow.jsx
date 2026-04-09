import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TableRow, TableCell } from '@/components/ui/table';

/**
 * Single row in the order items table.
 *
 * KEY CONCEPT: `key` prop on inputs
 * The inputs use `key={`qty-${item.item_id}-${item.quantity}`}`.
 * This forces React to DESTROY and RECREATE the input whenever the
 * state value changes (from a blur event or parent update).
 *
 * Why? We use `defaultValue` (uncontrolled input) so the user can
 * freely type without triggering re-renders on every keystroke.
 * When the parent state updates after onBlur, the changing `key`
 * tells React "this is a new input" so it re-mounts with the fresh
 * defaultValue.
 */
export default function OrderItemRow({ item, onUpdateQty, onUpdatePrice, onRemove }) {
    return (
        <TableRow>
            <TableCell>{item.name}</TableCell>

            <TableCell className="text-center">
                <Input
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
                    className="w-14 text-center"
                />
            </TableCell>

            <TableCell className="text-right">
                <Input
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
                    className="w-20 text-right ml-auto"
                />
            </TableCell>

            <TableCell className="text-right font-medium">
                ${Number(item.total).toFixed(2)}
            </TableCell>

            <TableCell className="text-center">
                <Button
                    variant="destructive"
                    size="icon-xs"
                    onClick={() => onRemove(item.item_id)}
                >
                    <Trash2 className="size-3.5" />
                </Button>
            </TableCell>
        </TableRow>
    );
}
