import type { NextFunction, Request, Response } from 'express';
interface UserI {
    name: string;
    email: string;
    password: string;
    role: string;
    playList: string[];
}
interface AuthenticatedRequest extends Request {
    user?: UserI | null;
}
declare const isAuth: (req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<any>;
declare const uploadFile: import("express").RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
export { uploadFile, isAuth };
//# sourceMappingURL=middleware.d.ts.map