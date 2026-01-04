import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from '@app/providers/router';
import { Header } from '@widget/header';

function App() {
  return (
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <div className="app">
        <Header />
        <AppRouter />
      </div>
    </BrowserRouter>
  );
}

export default App;
