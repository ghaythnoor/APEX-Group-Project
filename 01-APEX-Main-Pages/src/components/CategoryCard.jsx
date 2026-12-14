import React from 'react';
export default function CategoryCard({category, onSelect}) {
  return <article className="bg-white rounded-lg p-4 shadow-sm"><img src={category.image} onError={event => { if (!event.currentTarget.src.endsWith("/unavailable.svg")) event.currentTarget.src = "/product-images/unavailable.svg"; }} alt={category.name} className="w-full h-36 object-cover rounded"/><h3 className="font-bold mt-3">{category.name}</h3><p className="text-sm text-slate-500 my-2">Explore gaming hardware</p><button onClick={() => onSelect(category.name)} className="bg-slate-100 w-full rounded py-2 text-sm font-bold">Explore Products →</button></article>;
}
