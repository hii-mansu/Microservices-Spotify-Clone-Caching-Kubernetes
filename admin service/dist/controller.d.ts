import { type Request, type Response } from 'express';
interface AuthenticateRequest extends Request {
    user?: {
        _id: String;
        role: String;
    };
}
declare const addAlbum: (req: AuthenticateRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const addSong: (req: AuthenticateRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const uploadThumbnail: (req: AuthenticateRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const deleteAlbum: (req: AuthenticateRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const deleteSong: (req: AuthenticateRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export { addAlbum, addSong, uploadThumbnail, deleteAlbum, deleteSong };
//# sourceMappingURL=controller.d.ts.map