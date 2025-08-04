import { render } from '@testing-library/react';
import Spinner from '../Spinner';

describe('Spinner', () => {
  test('renders spinner with correct role', () => {
    const { container } = render(<Spinner />);
    expect(container.querySelector('[role="status"]')).toBeInTheDocument();
  });

  test('matches snapshot', () => {
    const { container } = render(<Spinner />);
    expect(container).toMatchSnapshot();
  });
}); 