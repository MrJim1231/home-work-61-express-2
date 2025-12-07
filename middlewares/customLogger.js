module.exports = function customLogger(message) {
  return function (req, res, next) {
    console.log(`📝 LOG: ${message}`);
    next();
  };
};
