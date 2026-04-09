import OrderItems from './components/OrderItems';

function App() {
    return (
        <div style={{ maxWidth: 700, margin: '40px auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif' }}>
            <h1 style={{ fontSize: 20, marginBottom: 8 }}>Order Detail (Learning)</h1>
            <OrderItems />
        </div>
    );
}

export default App;
