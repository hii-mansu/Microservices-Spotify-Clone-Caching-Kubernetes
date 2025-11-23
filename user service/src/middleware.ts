import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { User, type UserI } from "./model.js";

export interface AuthRequest extends Request{
    user?: UserI | null;
    songId?: string | null;
}

const isAuth = async(req: AuthRequest, res: Response, next: NextFunction):Promise<any> =>{
    try {
        const token = req.headers.token as string;
        if(!token){
            return res.status(403).json({message:"Login first, token not found."})
        };

        const decodeToken = jwt.verify(token, process.env.JWT_SECRET as string)as JwtPayload;
        if(!decodeToken || !decodeToken._id){
            return res.status(403).json({message:"Login first, invalid token."})
        }
        const user = await User.findOne({_id: decodeToken._id}).select("-password");
        if(!user){
            return res.status(403).json({message:"Login first, invalid token , user not found."})
        }
        req.user = user;
        next();
    } catch (error:any) {
        return res.status(403).json({message:"Error at auth middleware.", error})
    }
}

export { isAuth }