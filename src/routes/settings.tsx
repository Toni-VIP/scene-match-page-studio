import { createFileRoute, Link } from '@tanstack/react-router';
import { PublicLayout, DashboardLayout, DemoNotice } from '@/components/kasbify/shared';
import { useDemo, pageHead, dateUz, money } from '@/lib/demo';
export const Route=createFileRoute('/settings')({head:()=>pageHead('Sozlamalar','Demo sozlamalari.'),component:Page});
function Page(){const d=useDemo();return <DashboardLayout role={d.role??'student'} title="Sozlamalar"><div className="panel"><h3>Demo ma’lumotlari</h3><p className="my-4">Barcha demo amallarni o‘chirib, boshlang‘ich holatga qaytaradi.</p><button className="btn btn-outline" onClick={d.reset}>Demoni tozalash</button></div></DashboardLayout>;}
