import { useState } from 'react';

function App() {
    const [count, setCount] = useState(0);

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Simple Counter</h1>
            <h2>{count}</h2>

            <button
                aria-label="subtract"
                onClick={() => {
                    if (count > 0) {
                        setCount(count - 1);
                    }
                }}
            >
                -
            </button>

            <button
                onClick={() => setCount(0)}
                style={{ margin: '0 10px' }}
            >
                Reset
            </button>

            <button aria-label="add" onClick={() => setCount(count + 1)}>
                +
            </button>
        </div>
    );
}

export default App;