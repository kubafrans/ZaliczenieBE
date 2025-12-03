'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/mongodb';
import ComputerSet from '@/models/ComputerSet';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import mongoose from 'mongoose';

export async function createComputerSet(formData: FormData) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return { error: 'Musisz być zalogowany' };
    }

    await connectDB();

    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const processor = formData.get('processor') as string;
    const motherboard = formData.get('motherboard') as string;
    const ram = formData.get('ram') as string;
    const gpu = formData.get('gpu') as string;
    const storage = formData.get('storage') as string;
    const powerSupply = formData.get('powerSupply') as string;
    const pcCase = formData.get('pcCase') as string;
    const cooling = formData.get('cooling') as string;
    const category = formData.get('category') as string;
    const totalPrice = parseFloat(
      formData.get('totalPrice') as string
    );

    if (
      !title ||
      !description ||
      !processor ||
      !motherboard ||
      !ram ||
      !gpu ||
      !storage ||
      !powerSupply ||
      !pcCase ||
      !totalPrice ||
      !category
    ) {
      return {
        error: 'Wszystkie wymagane pola muszą być wypełnione',
      };
    }

    const images: string[] = [];
    const imageFiles = formData.getAll('images') as File[];

    for (const file of imageFiles) {
      if (file.size > 0) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const filename = `${Date.now()}-${file.name.replace(
          /\s/g,
          '-'
        )}`;
        const uploadDir = join(process.cwd(), 'public', 'uploads');

        await mkdir(uploadDir, { recursive: true });
        await writeFile(join(uploadDir, filename), buffer);

        images.push(`/api/uploads/${filename}`);
      }
    }

    const computerSet = await ComputerSet.create({
      title,
      description,
      processor,
      motherboard,
      ram,
      gpu,
      storage,
      powerSupply,
      pcCase,
      cooling: cooling || 'Standardowe chłodzenie',
      category,
      totalPrice,
      images,
      author: (session.user as any).id,
    });

    revalidatePath('/');
    return { success: true, id: computerSet._id.toString() };
  } catch (error: any) {
    console.error('Create computer set error:', error);
    return { error: 'Wystąpił błąd podczas tworzenia zestawu' };
  }
}

export async function updateComputerSet(
  id: string,
  formData: FormData
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return { error: 'Musisz być zalogowany' };
    }

    await connectDB();

    const computerSet = await ComputerSet.findById(id);

    if (!computerSet) {
      return { error: 'Zestaw nie został znaleziony' };
    }

    if (computerSet.author.toString() !== (session.user as any).id) {
      return { error: 'Nie masz uprawnień do edycji tego zestawu' };
    }

    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const processor = formData.get('processor') as string;
    const motherboard = formData.get('motherboard') as string;
    const ram = formData.get('ram') as string;
    const gpu = formData.get('gpu') as string;
    const storage = formData.get('storage') as string;
    const powerSupply = formData.get('powerSupply') as string;
    const pcCase = formData.get('pcCase') as string;
    const cooling = formData.get('cooling') as string;
    const category = formData.get('category') as string;
    const totalPrice = parseFloat(
      formData.get('totalPrice') as string
    );

    computerSet.title = title;
    computerSet.description = description;
    computerSet.processor = processor;
    computerSet.motherboard = motherboard;
    computerSet.ram = ram;
    computerSet.gpu = gpu;
    computerSet.storage = storage;
    computerSet.powerSupply = powerSupply;
    computerSet.pcCase = pcCase;
    computerSet.cooling = cooling || 'Standardowe chłodzenie';
    computerSet.category = category;
    computerSet.totalPrice = totalPrice;

    // Handle image deletion
    const imagesToDelete = formData.getAll(
      'deleteImages'
    ) as string[];
    if (imagesToDelete.length > 0) {
      computerSet.images = computerSet.images.filter(
        (img) => !imagesToDelete.includes(img)
      );
    }

    const imageFiles = formData.getAll('images') as File[];
    const newImages: string[] = [];

    for (const file of imageFiles) {
      if (file.size > 0) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const filename = `${Date.now()}-${file.name.replace(
          /\s/g,
          '-'
        )}`;
        const uploadDir = join(process.cwd(), 'public', 'uploads');

        await mkdir(uploadDir, { recursive: true });
        await writeFile(join(uploadDir, filename), buffer);

        newImages.push(`/api/uploads/${filename}`);
      }
    }

    if (newImages.length > 0) {
      computerSet.images = [...computerSet.images, ...newImages];
    }

    await computerSet.save();

    revalidatePath('/');
    revalidatePath(`/zestawy/${id}`);
    return { success: true };
  } catch (error: any) {
    console.error('Update computer set error:', error);
    return { error: 'Wystąpił błąd podczas aktualizacji zestawu' };
  }
}

export async function deleteComputerSet(id: string) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return { error: 'Musisz być zalogowany' };
    }

    await connectDB();

    const computerSet = await ComputerSet.findById(id);

    if (!computerSet) {
      return { error: 'Zestaw nie został znaleziony' };
    }

    if (computerSet.author.toString() !== (session.user as any).id) {
      return {
        error: 'Nie masz uprawnień do usunięcia tego zestawu',
      };
    }

    await ComputerSet.findByIdAndDelete(id);

    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    console.error('Delete computer set error:', error);
    return { error: 'Wystąpił błąd podczas usuwania zestawu' };
  }
}

export async function getComputerSets(
  page: number = 1,
  limit: number = 12,
  filters?: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
  }
) {
  try {
    await connectDB();

    const skip = (page - 1) * limit;

    const query: any = {};

    if (filters?.category && filters.category !== 'all') {
      query.category = filters.category;
    }

    if (filters?.minPrice !== undefined) {
      query.totalPrice = {
        ...query.totalPrice,
        $gte: filters.minPrice,
      };
    }

    if (filters?.maxPrice !== undefined) {
      query.totalPrice = {
        ...query.totalPrice,
        $lte: filters.maxPrice,
      };
    }

    let sortOptions: any = { createdAt: -1 };

    if (filters?.sortBy === 'price-asc') {
      sortOptions = { totalPrice: 1 };
    } else if (filters?.sortBy === 'price-desc') {
      sortOptions = { totalPrice: -1 };
    } else if (filters?.sortBy === 'rating') {
      sortOptions = { averageRating: -1, ratingsCount: -1 };
    }

    const computerSets = await ComputerSet.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit)
      .populate('author', 'username firstName lastName')
      .lean();

    const total = await ComputerSet.countDocuments(query);

    return {
      success: true,
      computerSets: JSON.parse(JSON.stringify(computerSets)),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  } catch (error: any) {
    console.error('Get computer sets error:', error);
    return { error: 'Wystąpił błąd podczas pobierania zestawów' };
  }
}

export async function getComputerSetById(id: string) {
  try {
    await connectDB();

    const computerSet = await ComputerSet.findById(id)
      .populate('author', 'username firstName lastName email')
      .lean();

    if (!computerSet) {
      return { error: 'Zestaw nie został znaleziony' };
    }

    return {
      success: true,
      computerSet: JSON.parse(JSON.stringify(computerSet)),
    };
  } catch (error: any) {
    console.error('Get computer set error:', error);
    return { error: 'Wystąpił błąd podczas pobierania zestawu' };
  }
}

export async function getUserComputerSets(userId: string) {
  try {
    await connectDB();

    const computerSets = await ComputerSet.find({ author: userId })
      .sort({ createdAt: -1 })
      .populate('author', 'username firstName lastName')
      .lean();

    return {
      success: true,
      computerSets: JSON.parse(JSON.stringify(computerSets)),
    };
  } catch (error: any) {
    console.error('Get user computer sets error:', error);
    return {
      error: 'Wystąpił błąd podczas pobierania zestawów użytkownika',
    };
  }
}
