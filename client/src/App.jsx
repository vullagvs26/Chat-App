
import "./App.css";
import "./style.css";
import UserLogin from "./components/UserLogin";
import ChatContainer from "./components/ChatContainer";

function App() {
  return (
    <div className="App">
      <div className="app_shell">
        {/* <UserLogin /> */}
        <ChatContainer />
      </div>
    </div>
  );
}

export default App
