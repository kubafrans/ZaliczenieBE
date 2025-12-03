'use server';

import connectDB from '@/lib/mongodb';
import ComputerSet from '@/models/ComputerSet';

export async function getTopRatedComputerSets(limit: number = 10) {
  try {
    await connectDB();

    const computerSets = await ComputerSet.find({
      ratingsCount: { $gte: 1 },
    })
      .sort({ averageRating: -1, ratingsCount: -1 })
      .limit(limit)
      .populate('author', 'username firstName lastName')
      .lean();

    return {
      success: true,
      computerSets: JSON.parse(JSON.stringify(computerSets)),
    };
  } catch (error: any) {
    console.error('Get top rated computer sets error:', error);
    return { error: 'Wystąpił błąd podczas pobierania rankingu' };
  }
}
