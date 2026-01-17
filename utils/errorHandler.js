class ErrorHandler extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;

    // Error stack trace create korbe jeta debug korte help kore
    Error.captureStackTrace(this, this.constructor);
  }
}

export default ErrorHandler;