let billE1 = document.getElementById('bill');
let perE1 = document.getElementById('percentage');
let totalE1 = document.getElementById('total');
let btnE1 = document.getElementById('btn');


function calculateTotal(event) {
    event.preventDefault(); // Prevent form from submitting

    let billvalue = parseFloat(billE1.value);
    let pervalue = parseFloat(perE1.value);

    if (!isNaN(billvalue) && !isNaN(pervalue)) {
        let totalvalue = billvalue * (1 + pervalue / 100);
        totalE1.textContent = "Total: " + totalvalue.toFixed(2);
    } else {
        totalE1.textContent = "Please enter valid numbers.";
    }
}

btnE1.addEventListener("click", calculateTotal);