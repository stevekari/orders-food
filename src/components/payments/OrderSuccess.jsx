import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="success">
      <h1>Thank you for your order!</h1>
      <p>Your food is being prepared.</p>
      <Link to="/shop" className="btn">
        Back to Shop
      </Link>
    </div>
  );
}
