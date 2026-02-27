import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadResult {
    public_id: string;
    secure_url: string;
    format: string;
    bytes: number;
}

// Upload file to Cloudinary
export async function uploadFile(
    file: Buffer,
    folder: string = 'products',
    resourceType: 'image' | 'raw' | 'auto' = 'auto'
): Promise<UploadResult> {
    return new Promise((resolve, reject) => {
        cloudinary.uploader
            .upload_stream(
                {
                    folder: `madeeasy/${folder}`,
                    resource_type: resourceType,
                    access_mode: 'authenticated', // Private files
                },
                (error, result) => {
                    if (error) reject(error);
                    else if (result) {
                        resolve({
                            public_id: result.public_id,
                            secure_url: result.secure_url,
                            format: result.format,
                            bytes: result.bytes,
                        });
                    }
                }
            )
            .end(file);
    });
}

// Generate signed URL for secure download
export function generateSignedUrl(publicId: string, expiresInSeconds: number = 3600): string {
    const timestamp = Math.floor(Date.now() / 1000) + expiresInSeconds;

    return cloudinary.url(publicId, {
        sign_url: true,
        type: 'authenticated',
        secure: true,
        attachment: true,
        expires_at: timestamp,
    });
}

// Delete file from Cloudinary
export async function deleteFile(publicId: string): Promise<void> {
    await cloudinary.uploader.destroy(publicId);
}

export default cloudinary;
