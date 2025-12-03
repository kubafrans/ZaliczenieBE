'use server';

import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';

export async function registerUser(formData: FormData) {
  try {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const username = formData.get('username') as string;
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;

    if (!email || !password || !username || !firstName || !lastName) {
      return { error: 'Wszystkie pola są wymagane' };
    }

    if (password.length < 6) {
      return { error: 'Hasło musi mieć co najmniej 6 znaków' };
    }

    await connectDB();

    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return {
        error:
          'Użytkownik z tym adresem email lub nazwą użytkownika już istnieje',
      };
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      email,
      password: hashedPassword,
      username,
      firstName,
      lastName,
    });

    return { success: true, userId: user._id.toString() };
  } catch (error: any) {
    console.error('Registration error:', error);
    return { error: 'Wystąpił błąd podczas rejestracji' };
  }
}
