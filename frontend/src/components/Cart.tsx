import React, { useEffect, useMemo, useState } from 'react';
import { Button, Card, Col, Container, Row, Spinner } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { fetchCart, fetchProducts } from '../api';

export const Cart: React.FC = () => {
  const { cart, products, removeItem, setCart, setProducts } = useCart();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [cartData, productData] = await Promise.all([
          cart.length ? Promise.resolve(cart) : fetchCart(),
          products.length ? Promise.resolve(products) : fetchProducts()
        ]);

        if (!cart.length) {
          setCart(cartData);
        }
        if (!products.length) {
          setProducts(productData);
        }
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    if (!cart.length || !products.length) {
      load();
    }
  }, [cart.length, products.length, setCart, setProducts]);

  const itemsWithProduct = useMemo(
    () =>
      cart.map((ci) => ({
        cartItem: ci,
        product: products.find((p) => p._id === ci.productId)
      })),
    [cart, products]
  );

  if (loading) {
    return (
      <Container className="mt-4 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4 text-center">
        <p className="text-danger">{error}</p>
      </Container>
    );
  }

  if (!cart.length) {
    return (
      <Container className="mt-4 text-center">
        <h4>No items in your cart!</h4>
      </Container>
    );
  }

  return (
    <Container className="mt-3">
      <Row>
        {itemsWithProduct.map(({ cartItem, product }) =>
          product ? (
            <Col key={cartItem.productId} xs={12} md={6} lg={4} className="mb-4">
              <Card>
                <Card.Img
                  variant="top"
                  src={product.imageUrl}
                  alt={product.name}
                  style={{ height: '160px', objectFit: 'cover' }}
                />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>
                    <strong>₹{product.price}</strong>
                    <br />
                    <small className="text-muted">{product.category}</small>
                    <br />
                    <span>Quantity: {cartItem.quantity}</span>
                  </Card.Text>
                  <Button
                    variant="danger"
                    onClick={() => removeItem(cartItem.productId)}
                  >
                    Remove from Cart
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ) : null
        )}
      </Row>
    </Container>
  );
};

