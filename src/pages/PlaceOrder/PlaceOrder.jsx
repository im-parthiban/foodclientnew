/*import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import { calculateCartTotals } from '../../util/cartUtil'

const PlaceOrder = () => {
  const { foodList, quantities, setQuantities } = useContext(StoreContext)

  const cartItems = foodList.filter(food => quantities[food.id] > 0);

  const { subtotal, shipping, tax, total } = calculateCartTotals(cartItems, quantities);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  return (
    <div className='container mt-5'>
      <main>
        <div className="py-5 text-center">
          <img className="d-block mx-auto" src={assets.logo} alt="" width="98" height="98" />
        </div>
        <div className="row g-5">
          <div className="col-md-5 col-lg-4 order-md-last">
            <h4 className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-primary">Your cart</span>
              <span className="badge bg-primary rounded-pill">{cartItems.length}</span>
            </h4>
            <ul className="list-group mb-3">
              {
                cartItems.map(item => (
                  <li className="list-group-item d-flex justify-content-between lh-sm">
                    <div>
                      <h6 className="my-0">{item.name}</h6>
                      <small className="text-muted">Qty: {quantities[item.id]}</small>
                    </div>
                    <span className="text-muted">&#8377;{item.price * quantities[item.id]}</span>
                  </li>
                ))
              }
              <li className="list-group-item d-flex justify-content-between">
                <div>

                  <span>Shipping</span>
                </div>
                <span className="text-muted">&#8377;{subtotal == 0 ? 0.0 : shipping.toFixed(2)}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <div>

                  <span>Tax (10%)</span>
                </div>
                <span className="text-muted">&#8377;{tax.toFixed(2)}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span>Total (INR)</span>
                <strong>&#8377;{total.toFixed(2)}</strong>
              </li>
            </ul>


          </div>
          <div className="col-md-7 col-lg-8">
            <h4 className="mb-3">Billing address</h4>
            <form className="needs-validation" novalidate>
              <div className="row g-3">
                <div className="col-sm-6">
                  <label htmlFor="firstName" className="form-label">First name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="col-sm-6">
                  <label htmlFor="lastName" className="form-label">Last name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="col-12">
                  <label htmlFor="email" className="form-label">Email</label>
                  <div className="input-group has-validation">
                    <span className="input-group-text">@</span>
                    <input type="email" className="form-control" id="email" placeholder="Email@gmail.com" required />

                  </div>
                </div>

                <div className="col-12">
                  <label htmlFor="phone" className="form-label">Phone Number</label>
                  <input type="number" className="form-control" id="phone" placeholder="+91" required />

                </div>

                <div className="col-12">
                  <label htmlFor="address" className="form-label">Address</label>
                  <input type="text" className="form-control" id="address" placeholder="1234 Main St" required />

                </div>

                <div className="col-md-5">
                  <label htmlFor="country" className="form-label">Country</label>
                  <select className="form-select" id="country" required>
                    <option value="">Choose...</option>
                    <option>India</option>
                  </select>

                </div>

                <div className="col-md-4">
                  <label htmlFor="state" className="form-label">State</label>
                  <select className="form-select" id="state" required>
                    <option value="">Choose...</option>
                    <option>Tamil Nadu</option>
                  </select>

                </div>

                <div className="col-md-3">
                  <label htmlFor="zip" className="form-label">Zip</label>
                  <input type="number" className="form-control" id="zip" placeholder="92370" required />

                </div>
              </div>

              <hr className="my-4" />

              <button className="w-100 btn btn-primary btn-lg" type="submit" disabled={cartItems.length == 0}>Continue to checkout</button>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}
export default PlaceOrder
*/


import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import { calculateCartTotals } from '../../util/cartUtil'
import gpay from '../../assets/gpay.png'
import phonepe from '../../assets/phonepe.png'
import paytm from '../../assets/paytm.png'
import card from '../../assets/card.png'
import success from '../../assets/success.png'
import axios from "axios";

const PlaceOrder = () => {
  const { foodList, quantities, setQuantities } = useContext(StoreContext)

  const cartItems = foodList.filter(food => quantities[food.id] > 0);

  const { subtotal, shipping, tax, total } = calculateCartTotals(cartItems, quantities);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPayment(true);
  };

  const [showPayment, setShowPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [loading, setLoading] = useState(false);



  return (
    <>
      <div className='container mt-5'>
        <main>
          <div className="py-5 text-center">
            <img className="d-block mx-auto" src={assets.logo} alt="" width="98" height="98" />
          </div>
          <div className="row g-5">
            <div className="col-md-5 col-lg-4 order-md-last">
              <h4 className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-primary">Your cart</span>
                <span className="badge bg-primary rounded-pill">{cartItems.length}</span>
              </h4>
              <ul className="list-group mb-3">
                {
                  cartItems.map(item => (
                    <li className="list-group-item d-flex justify-content-between lh-sm">
                      <div>
                        <h6 className="my-0">{item.name}</h6>
                        <small className="text-muted">Qty: {quantities[item.id]}</small>
                      </div>
                      <span className="text-muted">&#8377;{item.price * quantities[item.id]}</span>
                    </li>
                  ))
                }
                <li className="list-group-item d-flex justify-content-between">
                  <div>

                    <span>Shipping</span>
                  </div>
                  <span className="text-muted">&#8377;{subtotal == 0 ? 0.0 : shipping.toFixed(2)}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <div>

                    <span>Tax (10%)</span>
                  </div>
                  <span className="text-muted">&#8377;{tax.toFixed(2)}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span>Total (INR)</span>
                  <strong>&#8377;{total.toFixed(2)}</strong>
                </li>
              </ul>


            </div>
            <div className="col-md-7 col-lg-8">
              <h4 className="mb-3">Billing address</h4>
              <form className="needs-validation" novalidate>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <label htmlFor="firstName" className="form-label">First name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="col-sm-6">
                    <label htmlFor="lastName" className="form-label">Last name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="col-12">
                    <label htmlFor="email" className="form-label">Email</label>
                    <div className="input-group has-validation">
                      <span className="input-group-text">@</span>
                      <input type="email" className="form-control" id="email" placeholder="Email@gmail.com" required />

                    </div>
                  </div>

                  <div className="col-12">
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input type="number" className="form-control" id="phone" placeholder="+91" required />

                  </div>

                  <div className="col-12">
                    <label htmlFor="address" className="form-label">Address</label>
                    <input type="text" className="form-control" id="address" placeholder="1234 Main St" required />

                  </div>

                  <div className="col-md-5">
                    <label htmlFor="country" className="form-label">Country</label>
                    <select className="form-select" id="country" required>
                      <option value="">Choose...</option>
                      <option>India</option>
                    </select>

                  </div>

                  <div className="col-md-4">
                    <label htmlFor="state" className="form-label">State</label>
                    <select className="form-select" id="state" required>
                      <option value="">Choose...</option>
                      <option>Tamil Nadu</option>
                    </select>

                  </div>

                  <div className="col-md-3">
                    <label htmlFor="zip" className="form-label">Zip</label>
                    <input type="number" className="form-control" id="zip" placeholder="92370" required />

                  </div>
                </div>

                <hr className="my-4" />


                <button
                  className="w-100 btn btn-primary btn-lg"
                  type="submit"
                  onClick={handleSubmit}
                  disabled={cartItems.length === 0}
                >
                  Continue to checkout
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>

      {showPayment && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">

              {!paymentSuccess ? (
                <>
                  {/* HEADER */}
                  <div className="modal-header bg-primary text-white">
                    <h5 className="modal-title">Razorpay</h5>
                    <button className="btn-close" onClick={() => setShowPayment(false)}></button>
                  </div>

                  {/* BODY */}
                  <div className="modal-body">
                    <div className="row">

                      {/* LEFT SIDE */}
                      <div className="col-md-5 border-end">
                        <h6 className="mb-3">Payment Methods</h6>

                        <div
                          className={`p-2 mb-2 border rounded ${selectedMethod === "upi" ? "bg-light" : ""}`}
                          onClick={() => setSelectedMethod("upi")}
                        >
                          <img src={gpay} width="30" /> GPay / UPI
                        </div>

                        <div
                          className={`p-2 mb-2 border rounded ${selectedMethod === "card" ? "bg-light" : ""}`}
                          onClick={() => setSelectedMethod("card")}
                        >
                          <img src={card} width="30" /> Card
                        </div>

                        <div
                          className={`p-2 mb-2 border rounded ${selectedMethod === "netbanking" ? "bg-light" : ""}`}
                          onClick={() => setSelectedMethod("netbanking")}
                        >
                          <img src={phonepe} width="30" /> Net Banking
                        </div>
                      </div>

                      {/* RIGHT SIDE */}
                      <div className="col-md-7">
                        <h5 className="mb-3">Pay ₹{total.toFixed(2)}</h5>

                        {selectedMethod === "upi" && (
                          <>
                            <p className="text-muted">Enter UPI ID</p>
                            <input className="form-control mb-2" placeholder="test@upi" />

                            <div className="d-flex gap-2">
                              <img src={gpay} width="40" />
                              <img src={phonepe} width="40" />
                              <img src={paytm} width="40" />
                            </div>
                          </>
                        )}

                        {selectedMethod === "card" && (
                          <>
                            <input className="form-control mb-2" placeholder="Card Number" />
                            <div className="d-flex gap-2">
                              <input className="form-control" placeholder="MM/YY" />
                              <input className="form-control" placeholder="CVV" />
                            </div>
                          </>
                        )}

                        {selectedMethod === "netbanking" && (
                          <select className="form-select">
                            <option>Select Bank</option>
                            <option>SBI</option>
                            <option>HDFC</option>
                            <option>ICICI</option>
                          </select>
                        )}

                        <button
  className="btn btn-primary w-100 mt-3"
  onClick={() => {
    setLoading(true);

    setTimeout(async () => {
      setLoading(false);

      try {
        // ✅ Clear backend cart
        await axios.delete("http://localhost:8080/api/cart", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });

        // ✅ Clear frontend cart
        setQuantities({});

        // ✅ Show success
        setPaymentSuccess(true);

      } catch (error) {
        console.error("Error clearing cart:", error);
      }

    }, 2000);
  }}
>
  {loading ? "Processing..." : `Pay ₹${total.toFixed(2)}`}
</button>
                      </div>

                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center p-5">
                  <img src={success} width="70" className="mb-3" />
                  <h4 className="text-success">Payment Successful</h4>
                  <p className="text-muted">Your order has been placed</p>

                  <button
                    className="btn btn-success mt-3"
                    onClick={() => {
                      setShowPayment(false);
                      setPaymentSuccess(false);
                    }}
                  >
                    Continue
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </>
  )
}
export default PlaceOrder