import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import OrderItems from '@/components/OrderItems/OrderItems.jsx';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/order-items" element={<OrderItems />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
