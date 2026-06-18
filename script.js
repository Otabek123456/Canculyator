const display = document.getElementById('display');

// Operatorlar ro'yxati (vergul ham qo'shildi)
const operators = ['+', '-', '*', '/', '%', '.', ','];

function appendValue(val) {
    const lastChar = display.value.slice(-1);

    // Ketma-ket ikkita operator yozilishini oldini olish
    if (operators.includes(val) && operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + val;
        return;
    }

    if (display.value === '0' && !operators.includes(val)) {
        display.value = val;
    } else {
        display.value += val;
    }
}

function clearDisplay() {
    display.value = '0';
}

function deleteLast() {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = '0';
    }
}

function calculate() {
    try {
        let expression = display.value;

        // Hisoblashdan oldin barcha vergullarni nuqtaga almashtiramiz
        expression = expression.replace(/,/g, '.');
        
        // Foiz amalini moslashtirish
        expression = expression.replace(/%/g, '/100');

        if (expression) {
            let result = eval(expression);
            
            if (result % 1 !== 0) {
                result = parseFloat(result.toFixed(4));
            }
            
            display.value = result;
        }
    } catch (error) {
        display.value = 'Xatolik';
        setTimeout(clearDisplay, 1300);
    }
}

/* KLAVIATURA INTEGRATSIYASI */
document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (!isNaN(key)) {
        appendValue(key);
    } else if (operators.includes(key)) {
        appendValue(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});