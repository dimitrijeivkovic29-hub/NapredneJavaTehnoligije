import React from 'react';
import { getIzvestaj } from '../api.js';

export default function Report({ isAdmin }){
  const [data, setData] = React.useState(null);
  const [err, setErr] = React.useState('');

  const kpi = React.useMemo(()=>{ if(!data) return { total:0, pregnant:0, open:0, pregRate:0 }; const total = data.ukupnoGrla || 0; const pregnant = data.brojSteonih || 0; const open = data.brojOtvorenih || 0; const pregRate = total ? Math.round(pregnant * 100 / total) : 0; return { total, pregnant, open, pregRate }; }, [data]);

  async function load(owner){
    try{
      setErr('');
      setData(await getIzvestaj(owner));
    }catch(e){ setErr(e?.message || 'Greška'); }
  }

  React.useEffect(()=>{ load(); },[]);

  return (
    <div className="p-2">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold">Izveštaj</h2>
        <div className="flex gap-2 items-center">
          {isAdmin && (
            <form onSubmit={e=>{e.preventDefault(); const owner=e.target.owner.value.trim(); load(owner||undefined); }} className="flex gap-2 items-center">
              <input name="owner" className="border rounded px-2 py-1" placeholder="owner (samo admin)"/>
              <button className="px-3 py-1 rounded bg-gray-100 border">Učitaj</button>
            </form>
           )}
          <button onClick={()=>load()} className="px-3 py-1 rounded bg-gray-100 border">Osveži</button>
        </div>
      </div>
      {err && <div className="text-red-600 text-sm mb-2">{err}</div>}
      {!data ? <div>Učitavam...</div> : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-center">
            <div className="rounded-2xl p-4 bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm border">
              <div className="text-3xl font-extrabold tracking-tight">{data.brojSteonih}</div>
              <div className="text-[11px] uppercase tracking-wide text-gray-500">Steonih</div>
            </div>
            <div className="rounded-2xl p-4 bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm border">
              <div className="text-3xl font-extrabold tracking-tight">{data.brojOtvorenih}</div>
              <div className="text-[11px] uppercase tracking-wide text-gray-500">Otvorenih</div>
            </div>
            <div className="rounded-2xl p-4 bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm border">
              <div className="text-3xl font-extrabold tracking-tight">{data.zaOsemenjavanje}</div>
              <div className="text-[11px] uppercase tracking-wide text-gray-500">Za osemenjavanje</div>
            </div>
            <div className="rounded-2xl p-4 bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm border">
              <div className="text-3xl font-extrabold tracking-tight">{data.zaPotvrduSteonosti}</div>
              <div className="text-[11px] uppercase tracking-wide text-gray-500">Za potvrdu steonosti</div>
            </div>
            <div className="rounded-2xl p-4 bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm border">
              <div className="text-3xl font-extrabold tracking-tight">{data.ukupnoGrla}</div>
              <div className="text-[11px] uppercase tracking-wide text-gray-500">Ukupno</div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-1">Očekivana teljenja po mesecima</h3>
            <table className="w-full text-sm border">
              <thead>
                <tr className="bg-gray-50"><th className="text-left p-2">Mesec</th><th className="text-right p-2">Broj</th></tr>
              </thead>
              <tbody>
                {data.ocekivanaTeljenjaPoMesecu.map(m => (
                  <tr key={m.mesec} className="border-b">
                    <td className="p-2">{m.mesec}</td>
                    <td className="p-2 text-right">{m.broj}</td>
                  </tr>
                ) )}
              </tbody>
            </table>
          </div>

          <div>
            <h3 className="font-semibold mb-1">Dani od poslednjeg teljenja</h3>
            <table className="w-full text-sm border">
              <thead>
                <tr className="bg-gray-50"><th className="text-left p-2">Bucket</th><th className="text-right p-2">Broj</th></tr>
              </thead>
              <tbody>
                {Object.entries(data.teljenjaPoMesecu).map(([k,v])=> (
                  <tr key={k} className="border-b"><td className="p-2">{k}</td><td className="p-2 text-right">{v}</td></tr>
                ) )}
              </tbody>
            </table>
          </div>

          {data.steonostiPoBiku && (
          <div>
            <h3 className="font-semibold mb-1">Steone krave po biku</h3>
            <table className="w-full text-sm border">
              <thead>
                <tr className="bg-gray-50"><th className="text-left p-2">Bik</th><th className="text-right p-2">Steonih</th></tr>
              </thead>
              <tbody>
                {Object.entries(data.steonostiPoBiku).map(([k,v])=> (
                  <tr key={k} className="border-b"><td className="p-2">{k}</td><td className="p-2 text-right">{v}</td></tr>
                ) )}
              </tbody>
            </table>
          </div> )}

          {data.osemenjavanjaPoBiku && (
          <div>
            <h3 className="font-semibold mb-1">Potrošeno semena po biku</h3>
            <table className="w-full text-sm border">
              <thead>
                <tr className="bg-gray-50"><th className="text-left p-2">Bik</th><th className="text-right p-2">Osemenjavanja</th></tr>
              </thead>
              <tbody>
                {Object.entries(data.osemenjavanjaPoBiku).map(([k,v])=> (
                  <tr key={k} className="border-b"><td className="p-2">{k}</td><td className="p-2 text-right">{v}</td></tr>
                ) )}
              </tbody>
            </table>
          </div> )}

          <div className="text-[11px] uppercase tracking-wide text-gray-500">
            Generisano: {data.generisano} • vlasnik: {data.vlasnik}
          </div>
        </div>
       )}
    </div>
  );
}
