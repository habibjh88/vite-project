import { Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OrderSummary({ subtotal, total, onRecalculate }) {
    return (
        <div className="flex justify-end items-center gap-4 px-4 py-3 border-t">
            <div className="text-right">
                <div className="text-xs text-muted-foreground mb-0.5">
                    Subtotal: <strong>${Number(subtotal).toFixed(2)}</strong>
                </div>
                <div className="text-sm font-semibold">
                    Total: ${Number(total).toFixed(2)}
                </div>
            </div>
            <Button variant="outline" size="sm" onClick={onRecalculate}>
                <Calculator className="size-3.5" /> Recalculate
            </Button>
        </div>
    );
}
