import Header from "./components/Header";
import MenuList from "./components/MenuList";
import ContactSection from "./components/ContactSection";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans">
      <Header />
      <About />
      <MenuList />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
