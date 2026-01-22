// AppUsuarios.test.js
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AppUsuarios from './AppUsuarios';
// Mock de fetch
global.fetch = jest.fn();
describe('AppUsuarios', () => {
  beforeEach(() => {
    fetch.mockClear();
  });
  test('muestra cargando al inicio', () => {
    fetch.mockImplementation(
      () =>
        new Promise(() => {
          // Nunca resuelve
        })
    );
    render(<AppUsuarios />);
    expect(screen.getByText(/cargando/i)).toBeInTheDocument();
  });
  test('muestra usuarios correctamente', async () => {
    const usuariosMock = [
      {
        id: 1,
        name: 'Juan',
        email: 'juan@test.com',
        phone: '123',
        website: 'juan.com',
      },
    ];
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => usuariossMock,
    });
    render(<AppUsuarios />);
    await waitFor(() => {
      expect(screen.getByText('Juan')).toBeInTheDocument();
    });
  });
  test('muestra error si fetch falla', async () => {
    fetch.mockRejectedValueOnce(
      new Error('Error de red')
    );
    render(<AppUsuarios />);
    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });
  test('botón de recargar funciona', async () => {
    const usuariosMock = [
      {
        id: 1,
        name: 'Juan',
        email: 'juan@test.com',
        phone: '123',
        website: 'juan.com',
      },
    ];
    fetch.mockResolvedValue({
      ok: true,
      json: async () => usuariosMock,
    });
    const user = userEvent.setup();
    render(<AppUsuarios />);
    const boton = await screen.findByText(/recargar/i);
    await user.click(boton);
    expect(fetch).toHaveBeenCalledTimes(2); // Una inicial + una del click
});
});
