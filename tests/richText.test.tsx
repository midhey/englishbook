import { render } from '@testing-library/react';
import { RichText } from '../src/components/RichText';

describe('RichText', () => {
  it('renders bold, italic examples and lists without literal asterisks', () => {
    const { container } = render(<RichText text={'**must** — правило: *You must sign in.*\n\n- *one*\n- two'} />);
    expect(container.querySelector('strong')?.textContent).toBe('must');
    expect([...container.querySelectorAll('em')].map(e => e.textContent)).toEqual(['You must sign in.', 'one']);
    expect(container.textContent).not.toContain('*');
  });

  it('leaves a lone asterisk as text', () => {
    const { container } = render(<RichText text="2 * 3 = 6" />);
    expect(container.textContent).toBe('2 * 3 = 6');
  });
});
