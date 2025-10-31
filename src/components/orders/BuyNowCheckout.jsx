import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./BuyNowCheckout.css";

export default function BuyNowCheckout() {
  const navigate = useNavigate();
  const location = useLocation();

  // Case 1: From Buy Now
  const product = location.state?.product || null;
  const quantity = location.state?.quantity || 1;

  // Case 2: From Cart
  const cartItems = location.state?.cartItems || [];

  const [step, setStep] = useState(1);
  const [street, setStreet] = useState("");
  const [district, setDistrict] = useState("");
  const [stateField, setStateField] = useState("");
  const [pincode, setPincode] = useState("");
  const [savedAddress, setSavedAddress] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  // ✅ Determine items dynamically
  const itemsToBuy =
    cartItems.length > 0
      ? cartItems
      : product
      ? [{ ...product, quantity }]
      : [];

  // ✅ Calculate total MRP
  const mrpTotal = itemsToBuy.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Save Address
 const handleSaveAddress = () => {
  const streetRegex = /^[A-Za-z0-9\s,.-]{3,}$/;     // Allows letters, numbers, commas, dots
  const districtRegex = /^[A-Za-z\s]{3,}$/;         // Only letters and spaces
  const stateRegex = /^[A-Za-z\s]{3,}$/;            // Only letters and spaces
  const pincodeRegex = /^[1-9][0-9]{5}$/;           // Indian pincode: 6 digits, cannot start with 0

  if (!street || !district || !stateField || !pincode)
    return alert("Please fill all address fields.");

  if (!streetRegex.test(street))
    return alert("Enter a valid street (min 3 characters).");

  if (!districtRegex.test(district))
    return alert("District name should contain only letters.");

  if (!stateRegex.test(stateField))
    return alert("State name should contain only letters.");

  if (!pincodeRegex.test(pincode))
    return alert("Enter a valid 6-digit pincode.");

  const address = `${street}, ${district}, ${stateField} - ${pincode}`;
  setSavedAddress(address);
  alert("Address saved successfully!");
};


  // Payment Logic
  const handleMakePayment = (method) => {
    if (!savedAddress) return alert("Please add delivery address first.");
    if (method === "UPI") {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setSuccess(true);
        setStep(4);
      }, 2500);
    } else {
      setSuccess(true);
      setStep(4);
    }
  };

  const handleContinueShopping = () => navigate("/");

  return (
    <div className="checkout-container">
      {/* Header & Steps */}
      {step !== 4 && (
        <>
          <h3 className="checkout-title">Checkout</h3>

          <div className="checkout-steps">
            {["Order", "Address", "Payment"].map((label, i) => (
              <div key={i} className="step text-center mx-3">
                <div
                  className={`step-circle ${
                    step === i + 1 || step > i + 1 ? "active" : ""
                  }`}
                >
                  {i + 1}
                </div>
                <div className="step-label">{label}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Step Content */}
      <div
        className={`checkout-body ${
          step === 4 ? "checkout-success-center" : ""
        }`}
      >
        {/* ✅ Step 1: Product Review */}
        {step === 1 && itemsToBuy.length > 0 && (
          <div className="card shadow-sm checkout-card">
            <h5 className="fw-bold mb-3">Order Summary</h5>

            {itemsToBuy.map((item, idx) => (
              <div key={idx} className="d-flex align-items-center mb-3 border-bottom pb-2">
                <img
                  src={item.image}
                  alt={item.title}
                  className="product-image"
                />
                <div className="ms-3 flex-grow-1">
                  <h6>{item.title}</h6>
                  <p className="mb-1">Price: ₹{item.price}</p>
                  <p className="mb-1">Qty: {item.quantity}</p>
                  <p className="mb-0 fw-bold">
                    Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}

            <div className="text-end fw-bold mt-2">
              Total: ₹{mrpTotal.toFixed(2)}
            </div>

            <div className="d-flex justify-content-center mt-3">
              <button
                className="btn btn-primary checkout-btn"
                onClick={() => setStep(2)}
              >
                Proceed to Address
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Address */}
        {step === 2 && (
          <div className="card shadow-sm checkout-card">
            <h5 className="fw-bold mb-3 text-center">Delivery Address</h5>

            {!savedAddress ? (
              <>
                {[
                  { label: "Street", value: street, setter: setStreet },
                  { label: "District", value: district, setter: setDistrict },
                  { label: "State", value: stateField, setter: setStateField },
                  { label: "Pincode", value: pincode, setter: setPincode },
                ].map((field, index) => (
                  <div key={index} className="mt-2">
                    <input
                      type="text"
                      className="form-control"
                      placeholder={field.label}
                      value={field.value}
                      onChange={(e) => field.setter(e.target.value)}
                    />
                  </div>
                ))}

                <div className="d-flex justify-content-center mt-3">
                  <button
                    className="btn btn-success checkout-btn"
                    onClick={handleSaveAddress}
                  >
                    Save Address
                  </button>
                </div>
              </>
            ) : (
              <div className="saved-address text-center">
                <p className="mb-1">{savedAddress}</p>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setSavedAddress(null)}
                >
                  Edit
                </button>
              </div>
            )}

            <div className="d-flex justify-content-center mt-3">
              <button
                className="btn btn-primary checkout-btn"
                onClick={() => setStep(3)}
                disabled={!savedAddress}
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div className="card shadow-sm checkout-card text-center">
            <h5 className="fw-bold mb-4">Select Payment Method</h5>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span>Total Amount</span>
              <strong>₹{mrpTotal.toFixed(2)}</strong>
            </div>

            <div className="d-flex flex-column align-items-center">
              <button
                className="btn btn-outline-primary payment-btn"
                onClick={() => handleMakePayment("UPI")}
              >
                <i className="bi bi-qr-code-scan me-2"></i> UPI Payment
              </button>

              <button
                className="btn btn-outline-success payment-btn"
                onClick={() => handleMakePayment("COD")}
              >
                Cash on Delivery
              </button>
            </div>

            {isProcessing && (
              <div className="processing-box">
                <h6>Scan to Pay</h6>
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=test@upi"
                  alt="QR"
                  className="qr-image"
                />
                <div className="spinner-border text-primary"></div>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Success */}
        {step === 4 && success && (
          <div className="checkout-success text-center">
            <i className="bi bi-check-circle-fill text-success success-icon"></i>
            <h2 className="mt-3 text-success fw-bold">Order Confirmed!</h2>
            <p className="lead">Your payment was successful.</p>
            <p>Thank you for shopping with us!</p>
            <button
              className="btn btn-primary btn-lg mt-3"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
