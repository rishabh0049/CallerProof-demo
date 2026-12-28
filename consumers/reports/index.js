const { format } = require('demo-price-label');

exports.csvRow = (item, amount) => `${item},${format(amount)}`;
