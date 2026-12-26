export default function ProductCard({ product }) {
  const msg = encodeURIComponent(`Hi! I want to order ${product.name} - ₱${product.price}`);
  return (
    <article className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">₱{product.price}</p>
      <p className="badge">{product.category} · COD / Pick-up</p>
      <a className="btn" href={`https://m.me/?text=${msg}`} target="_blank" rel="noreferrer">Order via Messenger</a>
    </article>
  );
}