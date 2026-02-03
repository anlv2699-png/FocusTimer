import { useState } from "react";

function CartItem() {
  const [quantity, setQuantity] = useState(1);
  const price = 500000;

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const total = quantity * price;
  
  const formatMoney = (number) => {
    return number.toLocaleString("vi-VN") + " VND";
  };

  return (
    <div style={styles.card}>
      <h2>Sản phẩm: Tai nghe Gaming</h2>
      <p>Đơn giá: {formatMoney(price)}</p>

      {/* Điều khiển số lượng */}
      <div style={styles.quantityBox}>
        <button onClick={decrease} style={styles.btn}>-</button>
        <span style={styles.quantity}>{quantity}</span>
        <button onClick={increase} style={styles.btn}>+</button>
      </div>

      {/* Thành tiền */}
      <h3>Thành tiền: {formatMoney(total)}</h3>

      {/* Khuyến mãi */}
      {total > 2000000 && (
        <p style={styles.promo}>🎉 Bạn được miễn phí vận chuyển!</p>
      )}
    </div>
  );
}

export default CartItem;

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "20px",
    width: "300px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  quantityBox: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
    margin: "15px 0",
  },
  btn: {
    width: "35px",
    height: "35px",
    fontSize: "18px",
    cursor: "pointer",
  },
  quantity: {
    fontSize: "20px",
    minWidth: "30px",
    display: "inline-block",
  },
  promo: {
    color: "green",
    fontWeight: "bold",
  },
};
