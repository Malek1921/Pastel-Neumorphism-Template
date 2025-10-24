import Header from "./features/header/pages/Header";
import Footer from "./features/footer/pages/Footer";
import { BrowserRouter } from "react-router";
import MyRoutes from "./features/Routes/MyRoutes";
import "./global.css";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 via-purple-50 to-blue-50">
        <Header />
        <main className="flex-1">
          <MyRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
