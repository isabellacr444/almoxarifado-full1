'use client';
import React from 'react';
export default function Login(){ async function submit(e:any){ e.preventDefault(); const fm=new FormData(e.target); 
    const body=Object.fromEntries(fm as any);
     const res=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      const d=await res.json(); if(d.token){ sessionStorage.setItem('token',d.token); alert('Logado'); } else alert(d.error||'Erro'); } 
      return (<div><h1 className='text-2xl font-bold mb-4'>Login</h1><form onSubmit={submit} 
        className='p-4 bg-white rounded shadow'><input name='email' placeholder='Email' className='border p-2 rounded w-full mb-2'
         required /><input type='password' name='password' placeholder='Senha' className='border p-2 rounded w-full mb-2' required /><button 
         className='px-3 py-2 bg-indigo-600 text-white rounded'>Entrar</button></form></div>) }
