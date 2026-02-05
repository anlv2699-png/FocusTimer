import FocusTimer from "./FocusTimer.jsx";

function App() {
  return (
    <div style={styles.app}>
      <FocusTimer></FocusTimer>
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
