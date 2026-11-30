import { Link } from 'react-router-dom'
const ItemCard = ({ id, item }) => {
    return (
        <Link to={`/item/${id}`} className="item-card">
            <img src={item.imegeUrl} 
            alt ={item.title}
            className="item-image" 
            />
            
            <div className="item-content">
                <span className="status-badge status-active">Активное</span>
                <h3 className="item-title">{item.title}</h3>
                <p className="item-description">{item.description}</p>
                <div className="item-footer">
                    <div>
                        <div className="item-price">{item.price} ₽</div>
                        <div className="bid-info">
                              {item.highestBid ?? item.price} ₽
                            <span className="bid-count">{item.bidCount}</span>
                        </div>
                    </div>
                    <div className="item-meta">
                          <span className="item-seller">Продавец: {item.username}</span>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default ItemCard
