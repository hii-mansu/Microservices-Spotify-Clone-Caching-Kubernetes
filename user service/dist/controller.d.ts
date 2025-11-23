import type { Request, Response } from "express";
import type { AuthRequest } from "./middleware.js";
declare const registerUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const loginUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const fatchProfile: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const addToPlaylist: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export { registerUser, loginUser, fatchProfile, addToPlaylist };
//# sourceMappingURL=controller.d.ts.map