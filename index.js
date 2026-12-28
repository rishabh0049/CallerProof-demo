exports.format = (amount, currency = '$') =>
  currency + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
