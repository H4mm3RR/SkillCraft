document.addEventListener('DOMContentLoaded', () => {
    const temperatureInput = document.getElementById('temperature');
    const fromUnitSelect = document.getElementById('fromUnit');
    const toUnitSelect = document.getElementById('toUnit');
    const convertBtn = document.getElementById('convertBtn');
    const resultParagraph = document.getElementById('result');

    convertBtn.addEventListener('click', () => {
        const tempValue = parseFloat(temperatureInput.value);
        const fromUnit = fromUnitSelect.value;
        const toUnit = toUnitSelect.value;

        
        if (isNaN(tempValue)) {
            resultParagraph.textContent = "Please enter a valid number.";
            return;
        }

        let result;

        if (fromUnit === toUnit) {
            result = tempValue;
        } else if (fromUnit === 'celsius') {
            if (toUnit === 'fahrenheit') {
                result = (tempValue * 9/5) + 32;
            } else if (toUnit === 'kelvin') {
                result = tempValue + 273.15;
            }
        } else if (fromUnit === 'fahrenheit') {
            if (toUnit === 'celsius') {
                result = (tempValue - 32) * 5/9;
            } else if (toUnit === 'kelvin') {
                result = (tempValue - 32) * 5/9 + 273.15;
            }
        } else if (fromUnit === 'kelvin') {
            if (toUnit === 'celsius') {
                result = tempValue - 273.15;
            } else if (toUnit === 'fahrenheit') {
                result = (tempValue - 273.15) * 9/5 + 32;
            }
        }
        
        
        resultParagraph.textContent = `${tempValue.toFixed(2)} ${getUnitSymbol(fromUnit)} is equal to ${result.toFixed(2)} ${getUnitSymbol(toUnit)}.`;
    });

    
    function getUnitSymbol(unit) {
        switch (unit) {
            case 'celsius':
                return '°C';
            case 'fahrenheit':
                return '°F';
            case 'kelvin':
                return 'K';
            default:
                return '';
        }
    }
});