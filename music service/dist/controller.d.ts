import type { Request, Response } from 'express';
declare const getAllAlbums: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getSongs: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getAlbumSongs: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getSong: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export { getAllAlbums, getSongs, getAlbumSongs, getSong };
//# sourceMappingURL=controller.d.ts.map