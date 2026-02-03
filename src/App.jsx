import CartItem from "./CartItem";

function App() {
  return (
    <div style={styles.app}>
      <h1>Giỏ hàng của bạn</h1>

      <CartItem />

    </div>
  );
}

export default App;

const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
    fontFamily: "Arial, sans-serif",
  },
};
