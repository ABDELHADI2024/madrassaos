import catalogue from '../../../../../../catalogue/historique.json';
export default function Catalogue(){return <main className="space-y-4"><h1 className="text-3xl font-bold">Catalogue historique</h1><p>Référentiel original — couverture V2 non certifiée.</p>{catalogue.entries.map(e=><article key={e.id} className="rounded border bg-white p-3"><strong>{e.id}</strong> · {e.label}</article>)}</main>}



