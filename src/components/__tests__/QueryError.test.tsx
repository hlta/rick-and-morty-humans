import { render, screen } from '@testing-library/react';
import QueryError from '../QueryError';

describe('QueryError', () => {
  test('renders default error message', () => {
    render(<QueryError />);
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByText('Please try again later.')).toBeInTheDocument();
  });

  test('renders custom error message', () => {
    render(<QueryError message="Custom error message" />);
    expect(screen.getByText('Custom error message')).toBeInTheDocument();
  });

  test('matches snapshot with default message', () => {
    const { container } = render(<QueryError />);
    expect(container).toMatchSnapshot();
  });

  test('matches snapshot with custom message', () => {
    const { container } = render(<QueryError message="Custom error message" />);
    expect(container).toMatchSnapshot();
  });
}); 