import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

const components = [
    {
        name: 'Order Items',
        path: '/order-items',
        description: 'Editable order table with qty/price inputs, remove, and recalculate totals.',
    },
];

export default function Home() {
    return (
        <div className="max-w-2xl mx-auto py-10 px-4">
            <h1 className="text-2xl font-bold mb-1">Component Playground</h1>
            <p className="text-muted-foreground mb-6">Pick a component to explore how it works.</p>

            <div className="flex flex-col gap-3">
                {components.map((item) => (
                    <Link key={item.path} to={item.path} className="no-underline">
                        <Card className="hover:bg-muted/40 transition-colors cursor-pointer">
                            <CardHeader className="flex-row items-center justify-between">
                                <div>
                                    <CardTitle>{item.name}</CardTitle>
                                    <CardDescription>{item.description}</CardDescription>
                                </div>
                                <ChevronRight className="size-5 text-muted-foreground" />
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
