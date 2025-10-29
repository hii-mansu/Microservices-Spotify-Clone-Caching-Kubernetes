import mongoose, { Document } from "mongoose";
export interface UserI extends Document {
    name: string;
    email: string;
    password: string;
    role: string;
    playList: string[];
}
export declare const User: mongoose.Model<UserI, {}, {}, {}, mongoose.Document<unknown, {}, UserI, {}, {}> & UserI & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=model.d.ts.map