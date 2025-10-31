import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useAddToCart } from "../../hooks/useAddToCart";

import MyWishlist from "./MyWishlist";
import HelpAndSupport from "./HelpAndSupport";
import SignOutConfirmation from "./SignOutConfirmation";

export default function MyAccountPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { clearCart } = useAddToCart();

  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);
  const [activeSection, setActiveSection] = useState("account");

  const [userDetails, setUserDetails] = useState({
    name: "",
    mobile: "",
    email: "",
    full_name: "",
    default_address: "",
  });

  useEffect(() => {
    let fetchedName = "";
    let fetchedMobile = "";

    if (location.state?.user) {
      const { name, mobile } = location.state.user;
      fetchedName = name;
      fetchedMobile = mobile;
    } else {
      fetchedName = localStorage.getItem("userName") || "";
      fetchedMobile = localStorage.getItem("userMobile") || "";
    }

    const derivedEmail = fetchedName
      ? `${fetchedName.toLowerCase().replace(/\s+/g, "")}@jiomart.com`
      : "";
    const derivedMobile = fetchedMobile || "+91 XXXXXXXXXX";

    let defaultAddress = "";
    const savedAddresses = localStorage.getItem("addresses");
    if (savedAddresses) {
      const addressList = JSON.parse(savedAddresses);
      if (Array.isArray(addressList) && addressList.length > 0) {
        defaultAddress = addressList[0];
      }
    }

    setUserDetails({
      name: fetchedName,
      full_name: fetchedName,
      mobile: derivedMobile,
      email: derivedEmail,
      default_address: defaultAddress,
    });
  }, [location.state]);

  const handleSignOut = () => {
    clearCart();
    localStorage.removeItem("usedCoupons");
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userMobile");
    localStorage.removeItem("cartItems");
    localStorage.removeItem("likedProducts");
    localStorage.removeItem("addresses");
    sessionStorage.clear();

    window.dispatchEvent(new Event("user-logout"));
    setTimeout(() => {
      navigate("/", { state: { user: null } });
    }, 200);
  };

  const renderSectionContent = () => {
    switch (activeSection) {
      case "account":
        return (
          <div
            className="p-4 bg-white rounded-4 shadow-sm"
            style={{
              minHeight: "70vh",
              border: "1px solid #eee",
              background: "linear-gradient(135deg, #f9f9ff, #fff)",
            }}
          >
            <h4 className="fw-bold text-primary mb-4">
              <i className="bi bi-person-circle me-2"></i>Account Information
            </h4>
            <div className="ps-2">
              <p>
                <strong>Full Name:</strong> {userDetails.full_name}
              </p>
              <p>
                <strong>Email ID:</strong> {userDetails.email}
              </p>
              <p>
                <strong>Mobile No:</strong> {userDetails.mobile}
              </p>
              <p>
                <strong>Default Address:</strong>{" "}
                {userDetails.default_address || "No address saved yet."}
              </p>
            </div>
          </div>
        );
      case "wishlist":
        return <MyWishlist />;
      case "help":
        return <HelpAndSupport />;
      default:
        return <p>Select a section to view details.</p>;
    }
  };

  const menuItems = [
    { key: "account", label: "Account", icon: "bi-person" },
    { key: "wishlist", label: "Wishlist", icon: "bi-heart" },
    { key: "help", label: "Help & Support", icon: "bi-question-circle" },
  ];

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 col-lg-3 mb-3">
          <div
            className="bg-white rounded-4 shadow-sm p-3"
            style={{
              minHeight: "85vh",
              border: "1px solid #eee",
            }}
          >
            <h5 className="fw-bold mb-4 text-center text-primary border-bottom pb-2">
              <i className="bi bi-person-lines-fill me-2"></i>My Account
            </h5>

            <div className="list-group">
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveSection(item.key)}
                  className={`list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 rounded-3 mb-2 ${
                    activeSection === item.key
                      ? "bg-primary text-white shadow-sm"
                      : "text-dark bg-light border-0"
                  }`}
                  style={{
                    transition: "all 0.3s ease",
                    fontWeight: activeSection === item.key ? "600" : "500",
                  }}
                >
                  <i
                    className={`bi ${item.icon} fs-5 ${
                      activeSection === item.key ? "text-white" : "text-primary"
                    }`}
                  ></i>
                  <span>{item.label}</span>
                </button>
              ))}

              <button
                className="list-group-item list-group-item-action mt-4 text-danger fw-semibold border-0 bg-light rounded-3 py-3 d-flex align-items-center gap-3"
                onClick={() => setShowSignOutConfirm(true)}
                style={{ transition: "all 0.3s ease" }}
              >
                <i className="bi bi-box-arrow-right fs-5"></i>
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-9">
          <div
            className="p-4 bg-white rounded-4 shadow-sm border"
            style={{
              minHeight: "85vh",
              overflowY: "auto",
              background: "linear-gradient(135deg, #fdfdfd, #f8f9ff)",
            }}
          >
            {renderSectionContent()}
          </div>
        </div>
      </div>

      {/* Sign Out Confirmation */}
      <SignOutConfirmation
        isOpen={showSignOutConfirm}
        onCancelSignOut={() => setShowSignOutConfirm(false)}
        onConfirmSignOut={handleSignOut}
      />
    </div>
  );
}
