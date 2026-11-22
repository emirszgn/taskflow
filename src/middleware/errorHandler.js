const errorHandler = (err, req, res, next) => {
    console.error(`[HATA] ${req.method} ${req.originalUrl}`, err);

    const status = err.status || 500;
    res.status(status).json({
    message: status === 500 ? 'Sunucu hatası oluştu.' : 'Geçersiz istek.'
    });
};

module.exports = errorHandler;