const BouquetCard = ({ bouquet, index = 0 }) => (
  <article className="bouquet-card" style={{ "--card-index": index }}>
    <div className="bouquet-photo">
      <img src={bouquet.image} alt={bouquet.alt} loading="lazy" />
      <span className="bouquet-label">{bouquet.label}</span>
    </div>
    <div className="bouquet-info">
      <div className="bouquet-title-row">
        <h3>{bouquet.name}</h3>
        <span className="bouquet-price">{bouquet.price}</span>
      </div>
      <p>{bouquet.note}</p>
      <span className="bouquet-made">Hand-tied for the holidays</span>
    </div>
  </article>
);

export default BouquetCard;
