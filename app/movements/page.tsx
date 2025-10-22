'use client';
import React, { useEffect, useState } from 'react';
export default function Movements(){
  const [products,setProducts]=useState<any[]>([]);
  const [movements,setMovements]=useState<any[]>([]);
  const [token,setToken]=useState<string|null>(null);
  useEffect(()=>{ fetchProducts(); fetchMovements(); }, []);
  async function fetchProducts(){ const res=await fetch('/api/products'); setProducts(await res.json()||[]); }
  async function fetchMovements(){ const res=await fetch('/api/movements'); setMovements(await res.json()||[]); }
  async function login(){ const res=await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'admin@devsolutions.test',password:'admin123'})}); const d=await res.json(); if(d.token) setToken(d.token); }
  async function submit(e:any){ e.preventDefault(); const fm=new FormData(e.target); const body=Object.fromEntries(fm as any); await fetch('/api/movements',{method:'POST',headers:{'Content-Type':'application/json','Authorization': token? 'Bearer '+token : ''},body:JSON.stringify(body)}); fetchMovements(); fetchProducts(); e.target.reset(); }
  return (<div><div className='flex gap-2 mb-4'><button onClick={login} className='px-3 py-1 bg-green-600 text-white rounded'>Login Admin</button></div><div className='grid grid-cols-2 gap-4'><div className='p-4 bg-white rounded shadow'><h3>Registrar Movimentação</h3><form onSubmit={submit} className='mt-2'><select name='productId' className='border p-2 rounded w-full mb-2' required><option value=''>Selecione</option>{products.map(p=>(<option key={p._id} value={p._id}>{p.name}</option>))}</select><select name='type' className='border p-2 rounded w-full mb-2'><option value='in'>Entrada</option><option value='out'>Saída</option></select><input name='quantity' type='number' defaultValue={1} className='border p-2 rounded w-full mb-2' required /><input name='operatorName' placeholder='Operador' className='border p-2 rounded w-full mb-2' /><button className='px-3 py-2 bg-indigo-600 text-white rounded'>Registrar</button></form></div><div className='p-4 bg-white rounded shadow'><h3>Histórico</h3><ul>{movements.map(m=>(<li key={m._id} className='text-sm'>{new Date(m.date).toLocaleString()} — {m.operatorName} — {m.type} — {m.quantity} x {m.product?.name}</li>))}</ul></div></div></div>)
}
