class HttpError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.name = this.constructor.name;
    }
}

class BadRequestError extends HttpError {
    constructor(message) {
        super(message, 400);
    }
}

class UnauthorizedError extends HttpError {
    constructor(message) {
        super(message, 401);
    }
}

class ConflictError extends HttpError {
    constructor(message) {
        super(message, 409);
    }
}

class NotFoundError extends HttpError {
    constructor(message) {
        super(message, 404);
    }
}

class ForbiddenError extends HttpError {
    constructor(message) {
        super(message, 403);
    }
}

class InternalServerError extends HttpError {
    constructor(message) {
        super(message, 500);
    }
}

export {
    ConflictError,
    BadRequestError,
    UnauthorizedError,
    NotFoundError,
    ForbiddenError,
    InternalServerError
};
