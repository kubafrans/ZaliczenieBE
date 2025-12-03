'use server';

import { revalidatePath } from 'next/cache';
import connectDB from '@/lib/mongodb';
import Rating from '@/models/Rating';
import ComputerSet from '@/models/ComputerSet';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function addOrUpdateRating(
  computerSetId: string,
  rating: number
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return { error: 'Musisz być zalogowany' };
    }

    if (rating < 1 || rating > 5) {
      return { error: 'Ocena musi być w zakresie od 1 do 5' };
    }

    await connectDB();

    const computerSet = await ComputerSet.findById(computerSetId);

    if (!computerSet) {
      return { error: 'Zestaw nie został znaleziony' };
    }

    const existingRating = await Rating.findOne({
      computerSet: computerSetId,
      user: (session.user as any).id,
    });

    if (existingRating) {
      existingRating.rating = rating;
      await existingRating.save();
    } else {
      await Rating.create({
        computerSet: computerSetId,
        user: (session.user as any).id,
        rating,
      });
    }

    // Recalculate average rating
    const ratings = await Rating.find({ computerSet: computerSetId });
    const totalRating = ratings.reduce((sum, r) => sum + r.rating, 0);
    const averageRating = totalRating / ratings.length;

    computerSet.averageRating = averageRating;
    computerSet.ratingsCount = ratings.length;
    await computerSet.save();

    revalidatePath(`/zestawy/${computerSetId}`);
    return {
      success: true,
      averageRating,
      ratingsCount: ratings.length,
    };
  } catch (error: any) {
    console.error('Add/Update rating error:', error);
    return { error: 'Wystąpił błąd podczas dodawania oceny' };
  }
}

export async function getUserRating(computerSetId: string) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return { rating: null };
    }

    await connectDB();

    const rating = await Rating.findOne({
      computerSet: computerSetId,
      user: (session.user as any).id,
    });

    return { rating: rating?.rating || null };
  } catch (error: any) {
    console.error('Get user rating error:', error);
    return { rating: null };
  }
}

export async function getRatingsForComputerSet(
  computerSetId: string
) {
  try {
    await connectDB();

    const ratings = await Rating.find({ computerSet: computerSetId })
      .populate('user', 'username')
      .sort({ createdAt: -1 })
      .lean();

    return {
      success: true,
      ratings: JSON.parse(JSON.stringify(ratings)),
    };
  } catch (error: any) {
    console.error('Get ratings error:', error);
    return { error: 'Wystąpił błąd podczas pobierania ocen' };
  }
}
