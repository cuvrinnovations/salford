import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import fs from 'fs';
import path from 'path';

// Check if AWS S3 environment variables are configured
export function isS3Configured(): boolean {
  return Boolean(
    process.env.AWS_S3_BUCKET &&
    process.env.AWS_ACCESS_KEY_ID &&
    process.env.AWS_SECRET_ACCESS_KEY &&
    process.env.AWS_REGION
  );
}

let s3ClientInstance: S3Client | null = null;

function getS3Client(): S3Client {
  if (!s3ClientInstance) {
    s3ClientInstance = new S3Client({
      region: process.env.AWS_REGION || 'ap-south-1',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
      },
    });
  }
  return s3ClientInstance;
}

export async function uploadAsset(
  buffer: Buffer,
  filename: string,
  contentType: string
): Promise<string> {
  const sanitizedName = filename.toLowerCase().replace(/[^a-z0-9.]/g, '-');
  const uniqueKey = `uploads/${Date.now()}-${sanitizedName}`;

  if (isS3Configured()) {
    const s3 = getS3Client();
    const bucket = process.env.AWS_S3_BUCKET!;
    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: uniqueKey,
      Body: buffer,
      ContentType: contentType,
    });

    await s3.send(command);

    // If custom CloudFront domain is set, use it; otherwise use S3 standard URL
    if (process.env.AWS_CLOUDFRONT_DOMAIN) {
      return `https://${process.env.AWS_CLOUDFRONT_DOMAIN}/${uniqueKey}`;
    }
    return `https://${bucket}.s3.${process.env.AWS_REGION || 'ap-south-1'}.amazonaws.com/${uniqueKey}`;
  } else {
    // Local storage fallback for local development
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const filePath = path.join(uploadDir, path.basename(uniqueKey));
    await fs.promises.writeFile(filePath, buffer);
    return `/uploads/${path.basename(uniqueKey)}`;
  }
}
