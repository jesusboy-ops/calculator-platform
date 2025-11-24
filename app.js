 let current = '';    // Number you are typing now
    let previous = '';   // Previous number before operator
    let operator = '';   // Current operator

    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    const clearBtn = document.getElementById('clear');
    const equalsBtn = document.getElementById('equals');

    // Update screen
    function updateDisplay() {
      display.value = previous + operator + current;
    }

    // Handle number or dot
    function handleNumber(num) {
      current += num;
      updateDisplay();
    }

    // Handle operator
    function handleOperator(op) {
      if (!current) return; // nothing typed yet
      operator = op;
      previous = current;
      current = '';
      updateDisplay();
    }

    // Clear everything
    function clearAll() {
      current = '';
      previous = '';
      operator = '';
      updateDisplay();
    }

    // Calculate
    function calculate() {
      const a = parseFloat(previous);
      const b = parseFloat(current);
      let result = 0;

      if (operator === '+') result = a + b;
      else if (operator === '-') result = a - b;
      else if (operator === '*') result = a * b;
      else if (operator === '/') result = a / b;

      current = result.toString();
      previous = '';
      operator = '';
      updateDisplay();
    }

    // Button clicks
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-value');
        if (['+', '-', '*', '/'].includes(val)) handleOperator(val);
        else handleNumber(val);
      });
    });

    clearBtn.addEventListener('click', clearAll);
    equalsBtn.addEventListener('click', () => {
      if (current && previous && operator) calculate();
    });

    
    document.addEventListener('keydown', (e) => {
      // Numbers and dot
      if (!isNaN(e.key) || e.key === '.') handleNumber(e.key);
    
      // Operators
      else if (['+', '-', '*', '/'].includes(e.key)) handleOperator(e.key);

      // Enter = calculate
      else if (e.key === 'Enter') {
        if (current && previous && operator) calculate();
      }

      // Clear
      else if (e.key.toLowerCase() === 'c') clearAll();

      // Backspace
      else if (e.key === 'Backspace') {
        current = current.slice(0, -1);
        updateDisplay();
      }

      // Always update display for any key press
      updateDisplay();
    });

    