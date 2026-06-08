export const MEDIA_STORAGE_SERVICE = Symbol('MEDIA_STORAGE_SERVICE');

export interface IMediaStorageService {
  upload(image: Buffer, filename: string): Promise<number>;
}
