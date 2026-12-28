const { format } = require('demo-price-label');

exports.badge = (amount) => `from ${format(amount)}`;
