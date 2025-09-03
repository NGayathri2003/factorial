// React Component for Factorial Calculator
const FactorialCalculator = () => {
    const [number, setNumber] = React.useState('');
    const [result, setResult] = React.useState(null);
    const [error, setError] = React.useState('');
    const [steps, setSteps] = React.useState([]);
    const [showSteps, setShowSteps] = React.useState(false);

    const handleInputChange = (e) => {
        const value = e.target.value;
        setNumber(value);
        
        // Clear previous results when input changes
        if (result !== null || error) {
            setResult(null);
            setError('');
            setSteps([]);
            setShowSteps(false);
        }
    };

    const calculateFactorial = () => {
        const num = parseInt(number);
        
        // Input validation
        if (number === '' || isNaN(num)) {
            setError('Please enter a valid number');
            setResult(null);
            setSteps([]);
            return;
        }
        
        if (num < 0) {
            setError('Factorial is not defined for negative numbers');
            setResult(null);
            setSteps([]);
            return;
        }
        
        if (num > 170) {
            setError('Number too large (maximum: 170)');
            setResult(null);
            setSteps([]);
            return;
        }
        
        try {
            // Calculate factorial using iterative approach
            const factorialResult = factorialIterative(num);
            
            // Get calculation steps
            const calculationSteps = getFactorialSteps(num);
            
            setResult(factorialResult);
            setSteps(calculationSteps);
            setError('');
            setShowSteps(num <= 10); // Auto-show steps for small numbers
            
        } catch (err) {
            setError(err.message);
            setResult(null);
            setSteps([]);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            calculateFactorial();
        }
    };

    const toggleSteps = () => {
        setShowSteps(!showSteps);
    };

    return (
        <div className="factorial-container">
            <h1 className="title">Factorial Calculator</h1>
            
            <div className="input-group">
                <label htmlFor="numberInput" className="input-label">
                    Enter a number:
                </label>
                <input
                    id="numberInput"
                    type="number"
                    value={number}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                    className="number-input"
                    placeholder="Enter a positive integer"
                    min="0"
                    max="170"
                />
            </div>
            
            <button 
                onClick={calculateFactorial}
                className="calculate-btn"
            >
                Calculate Factorial
            </button>
            
            {error && (
                <div className="result-container error">
                    <p className="result-text">{error}</p>
                </div>
            )}
            
            {result !== null && !error && (
                <div className="result-container">
                    <p className="result-text">
                        <span className="result-value">{number}!</span> = 
                        <span className="result-value"> {formatNumber(result)}</span>
                    </p>
                    
                    {steps.length > 1 && (
                        <button 
                            onClick={toggleSteps}
                            style={{
                                background: 'none',
                                border: '1px solid #a8e6cf',
                                color: '#4a7c59',
                                padding: '5px 10px',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                marginTop: '10px',
                                fontSize: '14px'
                            }}
                        >
                            {showSteps ? 'Hide Steps' : 'Show Calculation Steps'}
                        </button>
                    )}
                    
                    {showSteps && steps.length > 1 && (
                        <div className="calculation-steps">
                            <div className="steps-title">Calculation Steps:</div>
                            {steps.map((step, index) => (
                                <div key={index} className="step">{step}</div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// Export for use in other files (if using module system)
// export default FactorialCalculator;