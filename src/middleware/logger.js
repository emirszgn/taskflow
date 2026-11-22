const logger = (req, res, next) => {
    console.log(`Tarih: ${new Date().toISOString()}, Method: ${req.method}, URL: ${req.originalUrl}`);
    next();
}

module.exports = logger;