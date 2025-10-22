'use client';
import React, { useEffect, useState } from 'react';
import Papa from 'papaparse';
export default function Reports(){
  const [movements,setMovements]=useState<any[]>([]);
  useEffect(()=>{ fetch('/api/movements').then(r=>r.json()).then(setMovements); }, []);
  function exportCSV(){ const csv = Papa.unparse(movements.map(m=>({ date:new Date(m.date).toLocaleString(), operator:m.operatorName, type:m.type, qty:m.quantity, product:m.product?.name }))); const blob=new Blob([csv],{type:'text/csv'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='movements.csv'; a.click(); }
  return (<div><h1 className='text-2xl font-bold mb-4'>Relatórios</h1><button onClick={exportCSV} className='px-3 py-2 bg-blue-600 text-white rounded'>Exportar CSV</button></div>)
}
