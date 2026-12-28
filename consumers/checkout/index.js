const { format } = require('demo-price-label');

exports.label = (amount) => format(amount);
// The payment provider needs the number back.
exports.charge = (amount) => Number(format(amount).slice(1));
