/**
 * BUG-025: the route-change focus (OMX-027 AC2) ran one frame after navigation and could take focus
 * away from a field the user (or Playwright `fill`) had already focused — the caret then landed at
 * the start of the old value ("80" + "1,000.00" → "801,000.00").
 */
import { describe, expect, it } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { createMemoryRouter, Outlet, RouterProvider, useNavigate } from 'react-router-dom';
import { useRouteFocus } from './AppShell';

function Shell() {
  useRouteFocus();
  return (
    <main>
      <Outlet />
    </main>
  );
}
function List() {
  const navigate = useNavigate();
  return (
    <>
      <h1 tabIndex={-1} data-page-title>
        List
      </h1>
      <button onClick={() => navigate('/edit')}>open</button>
    </>
  );
}
function Edit() {
  return (
    <>
      <h1 tabIndex={-1} data-page-title>
        Edit
      </h1>
      <input aria-label="amount" defaultValue="1,000.00" />
    </>
  );
}

const frame = () => act(() => new Promise<void>((r) => requestAnimationFrame(() => r())));

function setup() {
  const router = createMemoryRouter([
    {
      element: <Shell />,
      children: [
        { path: '/', element: <List /> },
        { path: '/edit', element: <Edit /> },
      ],
    },
  ]);
  render(<RouterProvider router={router} />);
  return router;
}

describe('useRouteFocus (OMX-027 AC2, BUG-025)', () => {
  it('moves focus to the new page title after navigation', async () => {
    setup();
    act(() => screen.getByRole('button', { name: 'open' }).click());
    await frame();
    expect(screen.getByRole('heading', { name: 'Edit' })).toHaveFocus();
  });

  it('does not steal focus from a field focused before the frame', async () => {
    setup();
    act(() => screen.getByRole('button', { name: 'open' }).click());
    const input = screen.getByLabelText('amount') as HTMLInputElement;
    input.focus();
    input.select();
    await frame();
    expect(input).toHaveFocus();
    expect(input.selectionStart).toBe(0);
    expect(input.selectionEnd).toBe(input.value.length);
  });
});
