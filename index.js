exports.format = (amount, currency = '$') => `${currency}${amount.toFixed(2)}`;
