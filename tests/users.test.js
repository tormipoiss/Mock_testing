const { getUser } = require('../src/users');

describe('getUser', () => {
  let fetchMock;

  test('Edukas päring (ok: true, õige kuju)', async () => {
    fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ id: 42, name: 'Alice' })
    });

    const user = await getUser(42, fetchMock);

    expect(fetchMock).toHaveBeenCalledWith('https://api.example.com/users/42', { method: 'GET' });
    expect(user).toEqual({ id: 42, name: 'Alice' });
  });

  test('HTTP viga (ok: false)', async () => {
    fetchMock = jest.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({})
    });

    await expect(getUser(7, fetchMock)).rejects.toThrow('HTTP 500');
    expect(fetchMock).toHaveBeenCalledWith('https://api.example.com/users/7', { method: 'GET' });
  });

  test('Vale kuju (ok: true, kuid puuduvad väljad)', async () => {
    fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ id: 'x', fullName: 'Bob' }) // id vale tüüp ning puudub name
    });

    await expect(getUser(10, fetchMock)).rejects.toThrow('Bad shape');
    expect(fetchMock).toHaveBeenCalledWith('https://api.example.com/users/10', { method: 'GET' });
  });
});