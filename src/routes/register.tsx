import { createFileRoute } from '@tanstack/react-router';
import { DemoAccess } from './login';
import { pageHead } from '@/lib/demo';
export const Route=createFileRoute('/register')({head:()=>pageHead('Demo ro‘yxatdan o‘tish','KASBIFY imkoniyatlarini hisob yaratmasdan sinab ko‘ring.'),component:()=> <DemoAccess register/>});
