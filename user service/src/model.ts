import mongoose, {Schema, Document} from "mongoose";

export interface UserI extends Document{
    name:string,
    email:string,
    password:string,
    role:string,
    playList: string[]
};

const userSchema: Schema <UserI> = new Schema({
    name:{
        type: String,
        required:true
    },
    email:{
        type: String,
        required:true,
        unique:true
    },
    password:{
        type: String,
        required:true
    },
    role:{
        type: String,
        default:"user"
    },
    playList:[{
        type: String
    }],
    
},{
        timestamps:true
    });

    export const User = mongoose.model<UserI>("User", userSchema)