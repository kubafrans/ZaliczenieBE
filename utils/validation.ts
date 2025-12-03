import { z } from 'zod';

export const computerSetSchema = z.object({
  title: z
    .string()
    .min(1, 'Tytuł jest wymagany')
    .max(100, 'Tytuł nie może być dłuższy niż 100 znaków'),
  description: z
    .string()
    .min(1, 'Opis jest wymagany')
    .max(2000, 'Opis nie może być dłuższy niż 2000 znaków'),
  processor: z.string().min(1, 'Procesor jest wymagany'),
  motherboard: z.string().min(1, 'Płyta główna jest wymagana'),
  ram: z.string().min(1, 'RAM jest wymagany'),
  gpu: z.string().min(1, 'Karta graficzna jest wymagana'),
  storage: z.string().min(1, 'Pamięć masowa jest wymagana'),
  powerSupply: z.string().min(1, 'Zasilacz jest wymagany'),
  pcCase: z.string().min(1, 'Obudowa jest wymagana'),
  cooling: z.string().optional(),
  totalPrice: z.number().min(0, 'Cena nie może być ujemna'),
});

export const userRegistrationSchema = z.object({
  email: z.string().email('Nieprawidłowy format email'),
  password: z.string().min(6, 'Hasło musi mieć co najmniej 6 znaków'),
  username: z
    .string()
    .min(3, 'Nazwa użytkownika musi mieć co najmniej 3 znaki'),
  firstName: z.string().min(1, 'Imię jest wymagane'),
  lastName: z.string().min(1, 'Nazwisko jest wymagane'),
});

export const commentSchema = z.object({
  content: z
    .string()
    .min(1, 'Komentarz nie może być pusty')
    .max(1000, 'Komentarz nie może być dłuższy niż 1000 znaków'),
});

export const ratingSchema = z.object({
  rating: z
    .number()
    .min(1, 'Minimalna ocena to 1')
    .max(5, 'Maksymalna ocena to 5'),
});
