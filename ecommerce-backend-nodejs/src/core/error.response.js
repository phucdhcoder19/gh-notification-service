"use strict";

export const STATUS_CODE = {
  FORBIDDEN: 403,
  CONFLICT: 409,
  NOT_FOUND: 404,
};

export const ResponseStatusCode = {
  FORBIDDEN: "bad request",
  CONFLICT: "Conflict error",
};

export const ReasonPhrases = {
  FORBIDDEN: "Forbidden",
  UNAUTHORIZED: "Unauthorized",
  NOT_FOUND: "Not found",
};

export class ErrorResponse extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;

    // Fix prototype chain when extending Error
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ConflictRequestError extends ErrorResponse {
  constructor(
    message = ResponseStatusCode.CONFLICT,
    statusCode = STATUS_CODE.CONFLICT
  ) {
    super(message, statusCode);
  }
}

export class BadRequestError extends ErrorResponse {
  constructor(
    message = ResponseStatusCode.FORBIDDEN,
    statusCode = STATUS_CODE.FORBIDDEN
  ) {
    super(message, statusCode);
  }
}

export class AuthFailureError extends ErrorResponse {
  constructor(
    message = ReasonPhrases.UNAUTHORIZED,
    statusCode = STATUS_CODE.FORBIDDEN
  ) {
    super(message, statusCode);
  }
}

export class NotFoundError extends ErrorResponse {
  constructor(
    message = ReasonPhrases.NOT_FOUND,
    statusCode = STATUS_CODE.NOT_FOUND
  ) {
    super(message, statusCode);
  }
}

export class ForbiddenError extends ErrorResponse {
  constructor(
    message = ReasonPhrases.FORBIDDEN,
    statusCode = STATUS_CODE.FORBIDDEN
  ) {
    super(message, statusCode);
  }
}
