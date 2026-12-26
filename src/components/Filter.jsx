export default function Filter({ active, setActive }) {
  const cats = ["All", "Ukay", "Skincare", "Clothes"];
  return (
    <div className="filter">
      {cats.map(c => (
        <button key={c} className={active === c ? "active" : ""} onClick={() => setActive(c)}>{c}</button>
      ))}
    </div>
  );
}