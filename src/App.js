import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import RegistrationForm from './components/RegistrationForm';

function App() {
  return (
    <main className="app">
      <RegistrationForm />
      <ToastContainer position="top-right" autoClose={2500} />
    </main>
  );
}

export default App;
