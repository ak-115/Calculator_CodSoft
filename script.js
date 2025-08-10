    let displayValue = '0';
        let previousValue = null;
        let operator = null;
        let waitingForNewValue = false;

        const display = document.getElementById('display');

        function updateDisplay() {
            if (displayValue.length > 12) {
                display.textContent = parseFloat(displayValue).toExponential(6);
            } else {
                display.textContent = displayValue;
            }
        }

        function inputNumber(num) {
            if (waitingForNewValue) {
                displayValue = num;
                waitingForNewValue = false;
            } else {
                displayValue = displayValue === '0' ? num : displayValue + num;
            }
            updateDisplay();
        }

        function inputOperator(nextOperator) {
            const inputValue = parseFloat(displayValue);

            if (previousValue === null) {
                previousValue = inputValue;
            } else if (operator && !waitingForNewValue) {
                const result = performCalculation();
                
                if (result === null) return;
                
                displayValue = String(result);
                previousValue = result;
                updateDisplay();
            }

            waitingForNewValue = true;
            operator = nextOperator;
        }

        function inputDecimal() {
            if (waitingForNewValue) {
                displayValue = '0.';
                waitingForNewValue = false;
            } else if (displayValue.indexOf('.') === -1) {
                displayValue += '.';
            }
            updateDisplay();
        }

        function clearDisplay() {
            displayValue = '0';
            previousValue = null;
            operator = null;
            waitingForNewValue = false;
            updateDisplay();
        }

        function clearEntry() {
            displayValue = '0';
            updateDisplay();
        }

        function deleteLast() {
            if (displayValue.length > 1) {
                displayValue = displayValue.slice(0, -1);
            } else {
                displayValue = '0';
            }
            updateDisplay();
        }

        function calculate() {
            const inputValue = parseFloat(displayValue);

            if (previousValue !== null && operator && !waitingForNewValue) {
                const result = performCalculation();
                
                if (result === null) return;
                
                displayValue = String(result);
                previousValue = null;
                operator = null;
                waitingForNewValue = true;
                updateDisplay();
            }
        }

        function performCalculation() {
            const prev = previousValue;
            const current = parseFloat(displayValue);
            let result;

            if (prev === null || operator === null) {
                return current;
            }

            switch (operator) {
                case '+':
                    result = prev + current;
                    break;
                case '-':
                    result = prev - current;
                    break;
                case '*':
                    result = prev * current;
                    break;
                case '/':
                    if (current === 0) {
                        displayValue = 'Error';
                        display.classList.add('error');
                        setTimeout(() => {
                            clearDisplay();
                            display.classList.remove('error');
                        }, 2000);
                        return null;
                    }
                    result = prev / current;
                    break;
                default:
                    return current;
            }

            // Round to prevent floating point precision issues
            result = Math.round(result * 100000000) / 100000000;
            return result;
        }

        // Keyboard support
        document.addEventListener('keydown', function(event) {
            const key = event.key;
            
            if (key >= '0' && key <= '9') {
                inputNumber(key);
            } else if (key === '.') {
                inputDecimal();
            } else if (key === '+') {
                inputOperator('+');
            } else if (key === '-') {
                inputOperator('-');
            } else if (key === '*') {
                inputOperator('*');
            } else if (key === '/') {
                event.preventDefault();
                inputOperator('/');
            } else if (key === 'Enter' || key === '=') {
                event.preventDefault();
                calculate();
            } else if (key === 'Escape') {
                clearDisplay();
            } else if (key === 'Backspace') {
                event.preventDefault();
                deleteLast();
            }
        });

        // Initialize display
        updateDisplay();