export const APP_CONFIG = {
  name: 'ComputerSets',
  description: 'Platforma udostępniania zestawów komputerowych',
  url: process.env.NEXTAUTH_URL || 'http://localhost:3000',
};

export const PAGINATION = {
  defaultPage: 1,
  defaultLimit: 12,
  maxLimit: 100,
};

export const RATING = {
  min: 1,
  max: 5,
};

export const FILE_UPLOAD = {
  maxSizeMB: 10,
  allowedImageTypes: [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
  ],
  uploadDir: '/uploads',
};

export const VALIDATION = {
  title: {
    minLength: 1,
    maxLength: 100,
  },
  description: {
    minLength: 1,
    maxLength: 2000,
  },
  comment: {
    minLength: 1,
    maxLength: 1000,
  },
  password: {
    minLength: 6,
  },
  username: {
    minLength: 3,
  },
};
