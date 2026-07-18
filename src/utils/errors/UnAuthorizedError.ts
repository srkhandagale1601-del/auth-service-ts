import { AppError } from "./AppError";

class UnAuthorizedError extends AppError{
    constructor(message = "Unauthorized "){
        super(message,401);
        Object.setPrototypeOf(this,UnAuthorizedError.prototype);
    }
}