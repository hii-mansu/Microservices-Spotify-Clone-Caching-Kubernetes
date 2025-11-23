import type { NextFunction, Request, Response } from "express";
import { type UserI } from "./model.js";
export interface AuthRequest extends Request {
    user?: UserI | null;
    songId?: string | null;
}
declare const isAuth: (req: AuthRequest, res: Response, next: NextFunction) => Promise<any>;
export { isAuth };
//# sourceMappingURL=middleware.d.ts.map