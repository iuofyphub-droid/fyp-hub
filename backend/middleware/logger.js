// Request logging middleware
export const requestLogger = (req, res, next) => {
  const start = Date.now();

  // Log request
  const method = req.method;
  const path = req.path;
  const ip = req.ip || req.connection.remoteAddress;

  // Listen for response finish
  res.on('finish', () => {
    const duration = Date.now() - start;
    const statusCode = res.statusCode;
    const statusColor = statusCode >= 200 && statusCode < 300 ? '✓' : 
                       statusCode >= 300 && statusCode < 400 ? '→' :
                       statusCode >= 400 && statusCode < 500 ? '⚠' : '✗';

    console.log(
      `${statusColor} [${new Date().toISOString()}] ${method.padEnd(6)} ${path.padEnd(30)} ${String(statusCode).padEnd(3)} ${duration}ms ${ip}`
    );
  });

  next();
};

// Error logging
export const errorLogger = (err, req, res, next) => {
  console.error('✗ Error:', {
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.path,
    ip: req.ip,
    status: err.status || 500,
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
  next(err);
};
