import {Component} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import CartContext from '../../context/CartContext'

import './index.css'

const paymentOptionsList = [
  {
    id: 'CARD',
    displayText: 'Card',
    isDisabled: true,
  },
  {
    id: 'NET_BANKING',
    displayText: 'Net Banking',
    isDisabled: true,
  },
  {
    id: 'UPI',
    displayText: 'UPI',
    isDisabled: true,
  },
  {
    id: 'WALLET',
    displayText: 'Wallet',
    isDisabled: true,
  },
  {
    id: 'COD',
    displayText: 'Cash on delivery',
    isDisabled: false,
  },
]

class CartSummary extends Component {
  state = {paymentMethod: '', isOrderPlaced: false}

  onChangePaymentMethod = event => {
    this.setState({paymentMethod: event.target.value})
  }

  onConfirmOrder = () => {
    this.setState({isOrderPlaced: true})
  }

  renderPaymentPopup = (total, cartList) => {
    const {paymentMethod, isOrderPlaced} = this.state
    const isConfirmDisabled = paymentMethod !== 'COD'
    return (
      <Popup
        modal
        trigger={
          <button type="button" className="checkout-button">
            Checkout
          </button>
        }
        className="popup-content"
        onClose={() => this.setState({paymentMethod: '', isOrderPlaced: false})}
      >
        {close => (
          <div className="modal-container">
            <button
              type="button"
              className="close-button"
              onClick={() => close()}
            >
              &times;
            </button>
            {isOrderPlaced ? (
              <p className="success-message">
                Your order has been placed successfully
              </p>
            ) : (
              <>
                <h1 className="payments-heading">Payment options</h1>
                <div className="options-container">
                  {paymentOptionsList.map(each => (
                    <label className="option-label" key={each.id}>
                      <input
                        type="radio"
                        name="payment"
                        value={each.id}
                        disabled={each.isDisabled}
                        onChange={this.onChangePaymentMethod}
                      />
                      {each.displayText}
                    </label>
                  ))}
                </div>
                <div className="order-details">
                  <p>Order Total: Rs {total}/-</p>
                  <p>Total Items: {cartList.length}</p>
                </div>
                <button
                  type="button"
                  className="confirm-button"
                  disabled={isConfirmDisabled}
                  onClick={this.onConfirmOrder}
                >
                  Confirm Order
                </button>
              </>
            )}
          </div>
        )}
      </Popup>
    )
  }

  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value
          let total = 0
          cartList.forEach(eachCartItem => {
            total += eachCartItem.price * eachCartItem.quantity
          })

          return (
            <>
              <div className="cart-summary-container">
                <h1 className="order-total-value">
                  <span className="order-total-label">Order Total:</span> Rs{' '}
                  {total}
                  /-
                </h1>
                <p className="total-items">{cartList.length} Items in cart</p>
                {this.renderPaymentPopup(total, cartList)}
              </div>
            </>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default CartSummary
