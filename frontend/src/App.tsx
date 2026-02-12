import React from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Cart } from './components/Cart';
import { ToastMessage } from './components/ToastMessage';
import { useCart } from './context/CartContext';

const AppInner: React.FC = () => {
  const { activeView } = useCart();

  return (
    <>
      <Header />
      {activeView === 'home' ? <Home /> : <Cart />}
      <ToastMessage />
    </>
  );
};

export const App: React.FC = () => {
  return <AppInner />;
};

