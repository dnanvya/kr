var rates = {
    usd: 0.01144,
    eur: 0.00984,
    cny: 0.07837
};

var input = document.getElementById('amount');
var cards = document.getElementById('cards');

input.addEventListener('input', function() {
    var value = input.value;

    if (value === '' || value < 0) {
        cards.style.display = 'none';
        return;
    }

    cards.style.display = 'flex';

    var num = parseFloat(value);

    document.getElementById('usd').textContent = (num * rates.usd).toFixed(2);
    document.getElementById('eur').textContent = (num * rates.eur).toFixed(2);
    document.getElementById('cny').textContent = (num * rates.cny).toFixed(2);
});