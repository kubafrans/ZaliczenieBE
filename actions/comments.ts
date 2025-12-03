'use server';

import { revalidatePath } from 'next/cache';
import connectDB from '@/lib/mongodb';
import Comment from '@/models/Comment';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function addComment(
  computerSetId: string,
  content: string
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return { error: 'Musisz być zalogowany' };
    }

    if (!content || content.trim().length === 0) {
      return { error: 'Komentarz nie może być pusty' };
    }

    if (content.length > 1000) {
      return {
        error: 'Komentarz nie może być dłuższy niż 1000 znaków',
      };
    }

    await connectDB();

    const comment = await Comment.create({
      computerSet: computerSetId,
      user: (session.user as any).id,
      content: content.trim(),
    });

    revalidatePath(`/zestawy/${computerSetId}`);
    return { success: true, commentId: comment._id.toString() };
  } catch (error: any) {
    console.error('Add comment error:', error);
    return { error: 'Wystąpił błąd podczas dodawania komentarza' };
  }
}

export async function deleteComment(commentId: string) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return { error: 'Musisz być zalogowany' };
    }

    await connectDB();

    const comment = await Comment.findById(commentId);

    if (!comment) {
      return { error: 'Komentarz nie został znaleziony' };
    }

    if (comment.user.toString() !== (session.user as any).id) {
      return {
        error: 'Nie masz uprawnień do usunięcia tego komentarza',
      };
    }

    await Comment.findByIdAndDelete(commentId);

    revalidatePath(`/zestawy/${comment.computerSet}`);
    return { success: true };
  } catch (error: any) {
    console.error('Delete comment error:', error);
    return { error: 'Wystąpił błąd podczas usuwania komentarza' };
  }
}

export async function getCommentsForComputerSet(
  computerSetId: string
) {
  try {
    await connectDB();

    const comments = await Comment.find({
      computerSet: computerSetId,
    })
      .populate('user', 'username firstName lastName')
      .sort({ createdAt: -1 })
      .lean();

    return {
      success: true,
      comments: JSON.parse(JSON.stringify(comments)),
    };
  } catch (error: any) {
    console.error('Get comments error:', error);
    return { error: 'Wystąpił błąd podczas pobierania komentarzy' };
  }
}

export async function updateComment(
  commentId: string,
  content: string
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return { error: 'Musisz być zalogowany' };
    }

    if (!content || content.trim().length === 0) {
      return { error: 'Komentarz nie może być pusty' };
    }

    if (content.length > 1000) {
      return {
        error: 'Komentarz nie może być dłuższy niż 1000 znaków',
      };
    }

    await connectDB();

    const comment = await Comment.findById(commentId);

    if (!comment) {
      return { error: 'Komentarz nie został znaleziony' };
    }

    if (comment.user.toString() !== (session.user as any).id) {
      return {
        error: 'Nie masz uprawnień do edycji tego komentarza',
      };
    }

    comment.content = content.trim();
    await comment.save();

    revalidatePath(`/zestawy/${comment.computerSet}`);
    return { success: true };
  } catch (error: any) {
    console.error('Update comment error:', error);
    return { error: 'Wystąpił błąd podczas aktualizacji komentarza' };
  }
}
