import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import 'atropos/css';

const root = document.getElementById('root');

if (root) {
  createRoot(root).render(<App />);
} else {
  console.error('Root element not found');
}
