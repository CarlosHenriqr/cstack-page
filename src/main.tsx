import { createRoot } from 'react-dom/client';
import '@fontsource-variable/host-grotesk';
import '@fontsource-variable/red-hat-mono';
import 'lenis/dist/lenis.css';
import './styles/site.css';
import './styles/base.css';
import { App } from './App';

// No StrictMode: its unmount and remount in dev freezes metal-fx 2.0.11. The
// late "context lost" event of the discarded WebGL context stops the new one.
createRoot(document.getElementById('root')!).render(<App />);
