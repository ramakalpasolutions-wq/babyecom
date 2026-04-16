// src/app/api/upload/route.js
// Image upload handling with Cloudinary integration

import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

// Helper to get user from request
async function getUserFromRequest(request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.split(' ')[1];
  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

// Cloudinary upload helper
async function uploadToCloudinary(fileBuffer, options = {}) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error('Cloudinary configuration is missing');
  }

  const timestamp = Math.round(Date.now() / 1000);

  // Build params for signature
  const params = {
    timestamp,
    folder: options.folder || 'babybliss',
    transformation: options.transformation || 'c_limit,w_1200,q_auto:good,f_auto',
    ...options.params
  };

  // Generate signature
  const crypto = await import('crypto');
  const signatureString = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join('&') + apiSecret;

  const signature = crypto
    .createHash('sha1')
    .update(signatureString)
    .digest('hex');

  // Create form data for Cloudinary
  const formData = new FormData();
  formData.append('file', new Blob([fileBuffer]));
  formData.append('api_key', apiKey);
  formData.append('timestamp', timestamp.toString());
  formData.append('signature', signature);
  formData.append('folder', params.folder);

  if (params.transformation) {
    formData.append('transformation', params.transformation);
  }

  // Upload to Cloudinary
  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: 'POST',
      body: formData
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.error?.message || `Cloudinary upload failed: ${response.status}`
    );
  }

  return response.json();
}

/**
 * POST /api/upload
 * Upload image(s)
 */
export async function POST(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const files = formData.getAll('files');
    const folder = formData.get('folder') || 'babybliss/uploads';
    const type = formData.get('type') || 'general'; // product, review, avatar, general

    if (!files || files.length === 0) {
      return NextResponse.json(
        { success: false, message: 'No files provided' },
        { status: 400 }
      );
    }

    // Validate file limits
    const maxFiles = 5;
    if (files.length > maxFiles) {
      return NextResponse.json(
        { success: false, message: `Maximum ${maxFiles} files allowed per upload` },
        { status: 400 }
      );
    }

    const uploadResults = [];
    const errors = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
      if (!allowedTypes.includes(file.type)) {
        errors.push({
          index: i,
          fileName: file.name,
          error: `Invalid file type: ${file.type}. Allowed: JPEG, PNG, WebP, GIF, SVG`
        });
        continue;
      }

      // Validate file size (5MB max)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        errors.push({
          index: i,
          fileName: file.name,
          error: `File too large: ${(file.size / (1024 * 1024)).toFixed(2)}MB. Maximum: 5MB`
        });
        continue;
      }

      try {
        // Convert file to buffer
        const buffer = Buffer.from(await file.arrayBuffer());

        // Determine upload options based on type
        let uploadOptions = { folder };

        switch (type) {
          case 'product':
            uploadOptions = {
              folder: 'babybliss/products',
              transformation: 'c_limit,w_1200,h_1200,q_auto:good,f_auto'
            };
            break;
          case 'review':
            uploadOptions = {
              folder: 'babybliss/reviews',
              transformation: 'c_limit,w_800,h_800,q_auto:good,f_auto'
            };
            break;
          case 'avatar':
            uploadOptions = {
              folder: 'babybliss/avatars',
              transformation: 'c_fill,w_200,h_200,g_face,q_auto:good,f_auto'
            };
            break;
          default:
            uploadOptions = {
              folder: 'babybliss/uploads',
              transformation: 'c_limit,w_1200,q_auto:good,f_auto'
            };
        }

        // Check if Cloudinary is configured
        if (process.env.CLOUDINARY_CLOUD_NAME) {
          const result = await uploadToCloudinary(buffer, uploadOptions);

          uploadResults.push({
            index: i,
            fileName: file.name,
            url: result.secure_url,
            publicId: result.public_id,
            width: result.width,
            height: result.height,
            format: result.format,
            size: result.bytes
          });
        } else {
          // Fallback: Return a placeholder URL for development
          // In production, you'd want Cloudinary or another service configured
          const placeholderUrl = `/uploads/${Date.now()}_${file.name.replace(/\s+/g, '_')}`;

          uploadResults.push({
            index: i,
            fileName: file.name,
            url: placeholderUrl,
            publicId: `dev_${Date.now()}`,
            width: 0,
            height: 0,
            format: file.type.split('/')[1],
            size: file.size,
            isDevelopment: true
          });
        }
      } catch (uploadError) {
        console.error(`Upload error for file ${i}:`, uploadError);
        errors.push({
          index: i,
          fileName: file.name,
          error: uploadError.message || 'Upload failed'
        });
      }
    }

    // Determine response status
    const allFailed = uploadResults.length === 0 && errors.length > 0;
    const partialSuccess = uploadResults.length > 0 && errors.length > 0;

    if (allFailed) {
      return NextResponse.json(
        {
          success: false,
          message: 'All uploads failed',
          errors
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: partialSuccess
          ? `${uploadResults.length} of ${files.length} files uploaded successfully`
          : 'All files uploaded successfully',
        data: {
          uploads: uploadResults,
          urls: uploadResults.map((r) => r.url)
        },
        ...(errors.length > 0 && { errors })
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { success: false, message: 'Upload failed. Please try again.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/upload
 * Delete an uploaded image
 */
export async function DELETE(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const publicId = searchParams.get('publicId');

    if (!publicId) {
      return NextResponse.json(
        { success: false, message: 'Public ID is required' },
        { status: 400 }
      );
    }

    // Check if Cloudinary is configured
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
      return NextResponse.json({
        success: true,
        message: 'Image deleted (development mode)'
      });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    const timestamp = Math.round(Date.now() / 1000);

    const crypto = await import('crypto');
    const signatureString = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto
      .createHash('sha1')
      .update(signatureString)
      .digest('hex');

    const formData = new FormData();
    formData.append('public_id', publicId);
    formData.append('api_key', apiKey);
    formData.append('timestamp', timestamp.toString());
    formData.append('signature', signature);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
      {
        method: 'POST',
        body: formData
      }
    );

    const result = await response.json();

    if (result.result === 'ok' || result.result === 'not found') {
      return NextResponse.json({
        success: true,
        message: 'Image deleted successfully'
      });
    }

    return NextResponse.json(
      { success: false, message: 'Failed to delete image' },
      { status: 500 }
    );
  } catch (error) {
    console.error('Delete upload error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete image' },
      { status: 500 }
    );
  }
}