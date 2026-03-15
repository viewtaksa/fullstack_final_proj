const sendResponse = (res, statusCode, message, data = null) => {
  const response = {
    status: 'success',
    message,
  };

  if (data) {
    response.data = data;
  }

  res.status(statusCode).json(response);
};

const sendErrorResponse = (res, statusCode, message, error = null) => {
  const response = {
    status: 'error',
    message,
  };

  if (error && process.env.NODE_ENV === 'development') {
    response.error = error;
  }

  res.status(statusCode).json(response);
};

module.exports = {
  sendResponse,
  sendErrorResponse,
};
