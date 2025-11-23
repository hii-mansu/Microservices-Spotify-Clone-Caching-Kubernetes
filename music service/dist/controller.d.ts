import type { Request, Response } from 'express';
declare const getRedisAlbums: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getRedisSongs: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getRedisAlbumSongs: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getAllAlbums: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getSongs: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getAlbumSongs: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getSong: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export { getAllAlbums, getSongs, getAlbumSongs, getSong, getRedisAlbums, getRedisSongs, getRedisAlbumSongs };
//# sourceMappingURL=controller.d.ts.map