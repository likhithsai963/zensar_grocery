import React, { useEffect, useMemo, useState } from 'react';
import { Button, Card, Col, Container, Form, Row, Spinner } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { fetchProducts } from '../api';

export const Home: React.FC = () => {
  const { products, cart, addItem, setProducts } = useCart();
  const [category, setCategory] = useState<string>('All');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const prodData = await fetchProducts();
        setProducts(prodData);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    if (!products.length) {
      load();
    }
  }, [products.length, setProducts]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => set.add(p.category));
    return ['All', ...Array.from(set)];
  }, [products]);

  const filtered = useMemo(
    () => (category === 'All' ? products : products.filter((p) => p.category === category)),
    [category, products]
  );

  const isInCart = (productId: string) =>
    cart.some((item) => item.productId === productId);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="text-center mt-5">
        <p className="text-danger">{error}</p>
      </Container>
    );
  }

  return (
    <Container>
      <Row className="mb-3">
        <Col xs={12} md={4}>
          <Form.Group controlId="categoryFilter">
            <Form.Label>Filter by Category</Form.Label>
            <Form.Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
      <Row>
        {filtered.map((product) => (
          <Col key={product._id} xs={12} sm={6} md={4} lg={3} className="mb-4">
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
                </Card.Text>
                <Button
                  variant={isInCart(product._id) ? 'success' : 'primary'}
                  disabled={isInCart(product._id)}
                  onClick={() => addItem(product._id)}
                >
                  {isInCart(product._id) ? 'Added to Cart' : 'Add to Cart'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
        {!filtered.length && (
          <Col>
            <p>No products found for this category.</p>
          </Col>
        )}
      </Row>
    </Container>
  );
};

