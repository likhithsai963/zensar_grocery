import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

export const Header: React.FC = () => {
  const { activeView, setActiveView, cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand>
          <span>Zen Grocery</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link
              active={activeView === 'home'}
              onClick={() => setActiveView('home')}
            >
              Home
            </Nav.Link>
            <Nav.Link
              active={activeView === 'cart'}
              onClick={() => setActiveView('cart')}
            >
              Cart ({totalItems})
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

