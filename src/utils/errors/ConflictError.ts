import { AppError } from "./AppError";

class ConflictError extends AppError{
    constructor(message = "Conflict  "){
        super(message,409);
        Object.setPrototypeOf(this,ConflictError.prototype);
    }
}