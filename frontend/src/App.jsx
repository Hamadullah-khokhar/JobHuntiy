import { BrowserRouter } from 'react-router-dom';
import { ApplicationsProvider } from './context/ApplicationsContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <ApplicationsProvider>
        <AppRoutes />
      </ApplicationsProvider>
    </BrowserRouter>
  );
}
