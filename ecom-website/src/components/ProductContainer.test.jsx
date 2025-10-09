import { it, expect, describe, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProductContainer from './ProductContainer';


describe('ProductContainer', () => {
  it('displayse the prod det correctly', () => {

    const product = {
      id: "8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
      image: "images/products/3-piece-cooking-set.jpg",
      name: "3 Piece Non-Stick, Black Cooking Pot Set",
      rating: {
        stars: 4.5,
        count: 175
      },
      priceCents: 3499,
      keywords: ["kitchen", "cookware"]
    };

    const loadCart = vi.fn();

    render(<ProductContainer
      id={product.id}
      image={product.image}
      name={product.name}
      rating={product.rating}
      priceCents={product.priceCents}
      loadCart={loadCart} />);

    expect(
      screen.getByText('3 Piece Non-Stick, Black Cooking Pot Set')
    ).toBeInTheDocument();

    expect(
      screen.getByText('$34.99')
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('product-image')
    ).toHaveAttribute('src', 'images/products/3-piece-cooking-set.jpg');

    expect(
      screen.getByTestId('product-rating-stars')
    ).toHaveAttribute('src', 'images/ratings/rating-45.png');

    expect(
      screen.getByText('175')
    ).toBeInTheDocument();

  });
})