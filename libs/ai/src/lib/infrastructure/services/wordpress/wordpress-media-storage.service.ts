import { Injectable } from '@nestjs/common';
// import sharp from 'sharp';
import { IMediaStorageService } from '../../../domain/services/media-storage.service';

@Injectable()
export class WordpressMediaStorageService implements IMediaStorageService {
  async upload(image: Buffer, filename: string): Promise<number> {
    // const compressed = await sharp(image)
    //   .resize({ width: 1920, withoutEnlargement: true })
    //   .jpeg({ quality: 85 })
    //   .toBuffer();

    const jpegFilename = filename.replace(/\.[^.]+$/, '.jpg');

    const formData = new FormData();
    // formData.append(
    //   'file',
    //   new Blob([compressed], { type: 'image/jpeg' }),
    //   jpegFilename,
    // );
    formData.append(
      'file',
      new Blob([image], { type: 'image/jpeg' }),
      jpegFilename,
    );

    const wpToken = process.env['WP_APPLICATION_TOKEN'];
    const res = await fetch(`${process.env['WP_URL']}/wp-json/wp/v2/media`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${wpToken}`,
      },
      body: formData,
    });

    if (!res.ok) {
      throw new Error(`Media upload failed: ${res.status}`);
    }

    const data = (await res.json()) as { id: number };
    return data.id;
  }
}
