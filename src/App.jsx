import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Button from "./components/Button";
import Counter from "./components/Counter";
import Todo from "./components/Todo";
import Form from "./components/Form";
import Modal from "./components/Modal";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '50px', backgroundColor: '#F8F9FD' }}>
        <Hero />
        <div style={{ display: 'flex', margin: 'auto', justifyContent: 'space-between', flexWrap: 'wrap', gap: '30px', marginTop: '20px', padding: '40px' }}>
          <Button />
          <Counter />
          <Todo />
          <Form />
          <Modal />
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  )
}

export default App;