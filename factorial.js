// Factorial calculation functions

// Iterative approach
function factorialIterative(n) {
    if (n < 0) {
        throw new Error('Factorial is not defined for negative numbers');
    }
    
    if (n === 0 || n === 1) {
        return 1;
    }
    
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    
    return result;
}

// Recursive approach
function factorialRecursive(n) {
    if (n < 0) {
        throw new Error('Factorial is not defined for negative numbers');
    }
    
    if (n === 0 || n === 1) {
        return 1;
    }
    
    return n * factorialRecursive(n - 1);
}

// Function to generate calculation steps
function getFactorialSteps(n) {
    if (n < 0) {
        return ['Error: Factorial not defined for negative numbers'];
    }
    
    if (n === 0 || n === 1) {
        return [`${n}! = 1`];
    }
    
    const steps = [];
    steps.push(`${n}! = ${Array.from({length: n}, (_, i) => n - i).join(' × ')}`);
    
    let calculation = '';
    let result = 1;
    
    for (let i = 1; i <= n; i++) {
        result *= i;
        if (i === 1) {
            calculation = '1';
        } else if (i === 2) {
            calculation = `1 × 2 = 2`;
        } else {
            calculation = calculation.split(' = ')[0] + ` × ${i} = ${result}`;
        }
        
        if (i > 1) {
            steps.push(calculation);
        }
    }
    
    return steps;
}

// Utility function to format large numbers
function formatNumber(num) {
    if (num < 1000) {
        return num.toString();
    }
    
    // For very large numbers, use exponential notation
    if (num > 1e15) {
        return num.toExponential(3);
    }
    
    return num.toLocaleString();
}