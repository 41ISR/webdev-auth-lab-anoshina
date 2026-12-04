import { Link } from 'react-router-dom'
import api from '../api/api'
import { useEffect, useState } from 'react'

const MyBids = () => {
    const [bids, setBids] = useState([])
    
    useEffect(() => {
        api.getMyBids()
        .then((data) => setBids(data))
        .catch((err) => setError(getErrorMessage(err)))
     }, [])

    const winningCount = bids.filter((bid) => bid.isWinning).length
    const totalAmount = bids.reduce((sum, bid) => sum + bid.amount, 0)

    return (
        <div className="container">

            <div className="page-header">
                <h1>Мои ставки</h1>
                <p className="page-subtitle">История ваших ставок на товары</p>
            </div>

            <div className="bids-summary">
                <div className="summary-card">
                    <span className="summary-value">{bids.length}</span>
                    <span className="summary-label">Всего ставок</span>
                </div>
                <div className="summary-card winning">
                    <span className="summary-value">{winningCount}</span>
                    <span className="summary-label">Лидирующих ставок</span>
                </div>
                <div className="summary-card">
                    <span className="summary-value">{totalAmount} ₽</span>
                    <span className="summary-label">Общая сумма</span>
                </div>
            </div>

            <div className="bids-list">
                {bids.map((bid) => (
                    <div key={bid.id}  />


                    
                ))}

                <div className="bid-item winning">
                    
                    <div className="bid-item-content">
                        <div className="bid-item-header">
                            <a href="/items/1" className="bid-item-title">Ноутбук Dell XPS 15</a>
                            <span className="winning-badge">🏆 Лидирую</span>
                        </div>
                        <div className="bid-item-meta">
                            <span>⏰ {new Date(item.createdAt).toLocaleString("ru-RU")}</span>
                        </div>
                    </div>
                    <div className="bid-item-amount">
                        <span className="bid-amount">{bid.amount} ₽</span>
                        <span className="bid-status">Моя ставка</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MyBids
