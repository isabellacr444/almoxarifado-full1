'use client';
import Link from 'next/link';
export default function Sidebar(){ return (<aside className="w-64 p-4 bg-white rounded shadow h-screen fixed"><h2 className="text-lg font-bold mb-4">Almoxarifado</h2><nav className="flex flex-col gap-2"><Link href="/">Dashboard</Link><Link href="/products">Produtos</Link><Link href="/movements">Movimentações</Link><Link href="/reports">Relatórios</Link><Link href="/profile">Meu Perfil</Link></nav></aside>) }
