'use client';
import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
export default function Page(){
  const [products,setProducts]=useState<any[]>([]);
  const [movements,setMovements]=useState<any[]>([]);
  useEffect(()=>{ fetchProducts(); fetchMovements(); }, []);
  async function fetchProducts(){ const res=await fetch('/api/products'); setProducts(await res.json()||[]); }
  async function fetchMovements(){ const res=await fetch('/api/movements'); setMovements(await res.json()||[]); }
  const totalValue = products.reduce((s,p)=>s + (p.price||0)*(p.qty||0), 0);
  const data = products.slice(0,6).map(p=>({ name:p.name, qty:p.qty }));
  return (<div><h1 className='text-2xl font-bold mb-4'>Dashboard</h1><div className='grid grid-cols-2 gap-4 mb-6'><div className='p-4 bg-white rounded shadow'><h3 className='font-semibold'>Total do Estoque</h3><div className='text-3xl'>R$ {totalValue.toFixed(2)}</div></div><div className='p-4 bg-white rounded shadow'><h3 className='font-semibold'>Movimentações Recentes</h3><ul className='mt-2'>{movements.slice(0,5).map(m=>(<li key={m._id} className='text-sm'>{new Date(m.date).toLocaleString()} — {m.operatorName} — {m.type} — {m.quantity}</li>))}</ul></div></div><div className='p-4 bg-white rounded shadow'><h3 className='font-semibold mb-3'>Produtos (Qtd)</h3><div style={{width:'100%',height:250}}><ResponsiveContainer><BarChart data={data}><XAxis dataKey='name' /><YAxis /><Tooltip /><Bar dataKey='qty' /></BarChart></ResponsiveContainer></div></div></div>) 
}
