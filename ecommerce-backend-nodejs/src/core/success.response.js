// không cần import type nữa
// import { Response } from "express";

export const STATUS_CODE = {
  OK: 200,
  CREATED: 201,
};

export const ReasonStatusCode = {
  OK: "Success",
  CREATED: "Created",
};

export class SuccessResponse {
  constructor({
    message,
    statusCode = STATUS_CODE.OK,
    reasonStatusCode = ReasonStatusCode.OK,
    metadata = {},
  } = {}) {
    this.message = message ?? reasonStatusCode;
    this.status = statusCode;
    this.reason = reasonStatusCode;
    this.metadata = metadata;
  }

  send(res, headers = {}) {
    return res.status(this.status).set(headers).json({
      message: this.message,
      reason: this.reason,
      metadata: this.metadata,
    });
  }
}

/* =======================
   OK RESPONSE (200)
======================= */

export class OK extends SuccessResponse {
  constructor(message, metadata) {
    super({ message, metadata });
  }
}

/* =======================
   CREATED RESPONSE (201)
======================= */

export class Created extends SuccessResponse {
  constructor(message, metadata, options = {}) {
    super({
      message,
      statusCode: STATUS_CODE.CREATED,
      reasonStatusCode: ReasonStatusCode.CREATED,
      metadata,
    });
    this.options = options;
  }
}
