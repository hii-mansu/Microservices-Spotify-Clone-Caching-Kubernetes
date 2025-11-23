import { User } from "./model.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
const registerUser = async (req, res) => {
    try {
        const { name, password, email } = req.body;
        let checkUser = await User.findOne({ email });
        if (checkUser) {
            return res.status(400).json({ message: "User exist" });
        }
        ;
        const hashPass = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashPass
        });
        const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
        return res.status(201).json({ message: "User created", user: { name: user.name, email: user.email }, token });
    }
    catch (error) {
        return res.status(402).json({ message: "Error at User service in user register", error });
    }
};
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(email, password);
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not exist" });
        }
        ;
        const comparePass = await bcrypt.compare(password, user.password);
        if (!comparePass) {
            return res.status(400).json({ message: "Incorrect password" });
        }
        const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
        return res.status(200).json({ message: "User loggedin", user: { name: user.name, email: user.email }, token });
    }
    catch (error) {
        console.log(error);
        return res.status(404).json({ message: "Error at user service in login user" });
    }
};
const fatchProfile = async (req, res) => {
    try {
        const user = req.user;
        return res.status(202).json({ message: "Profile fatched", user });
    }
    catch (error) {
        return res.status(404).json({ message: "Error at user service in profile fatch" });
    }
};
const addToPlaylist = async (req, res) => {
    try {
        const userId = req.user?._id;
        const songId = req.params.id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                message: "NO user with this id",
            });
        }
        if (user?.playList.includes(songId)) {
            const index = user.playList.indexOf(songId);
            user.playList.splice(index, 1);
            await user.save();
            return res.status(200).json({ message: "Removed from playlist" });
        }
        user.playList.push(songId);
        await user.save();
        return res.status(200).json({ message: "Added to playlist" });
    }
    catch (error) {
        return res.status(400).json({ message: "Error in add playlist" });
    }
};
export { registerUser, loginUser, fatchProfile, addToPlaylist };
//# sourceMappingURL=controller.js.map