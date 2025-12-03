import { NextResponse } from 'next/server';

export function successResponse(data: any, message?: string) {
  return NextResponse.json({
    success: true,
    data,
    message,
  });
}

export function errorResponse(
  error: string,
  statusCode: number = 400
) {
  return NextResponse.json(
    {
      success: false,
      error,
    },
    { status: statusCode }
  );
}

export function validateFileSize(
  file: File,
  maxSizeInMB: number = 10
): boolean {
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  return file.size <= maxSizeInBytes;
}

export function validateFileType(
  file: File,
  allowedTypes: string[]
): boolean {
  return allowedTypes.some((type) => file.type.startsWith(type));
}

export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];
export const MAX_FILE_SIZE_MB = 10;
