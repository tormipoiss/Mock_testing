const { normalizeUser } = require('../src/shape');

describe('normalizeUser', () => {
  test('Tulemuse „leping“: paindlikud matcherid', async () => {
    // Positiivne: „müraga“ sisend
    const rawOk = { id: '42', name: ' Ann ', tags: ['x'] };
    const resOk = normalizeUser(rawOk);

    // Kontrolli kuju/tüüpe paindlike matcheritega (ilma täpsete literaalideta)
    expect(resOk).toEqual(
      expect.objectContaining({
        id: expect.any(Number),          // number
        name: expect.any(String),        // string
        tags: expect.arrayContaining([   // massiiv, mis sisaldab string(e)
          expect.any(String)
        ])
      })
    );

    // Paindlikud lisakriteeriumid (mitte täpsed väärtused)
    expect(resOk.id).toBeGreaterThan(0);    // number > 0
    expect(resOk.name).toMatch(/\S/);       // mitte-tühi pärast trimmi
    expect(resOk.tags).toHaveLength(1);     // pikkus 1 antud näites

    // Negatiivne: tags === null -> tulemuses tühi massiiv
    const rawNull = { id: '7', name: 'Bob', tags: null };
    const resNull = normalizeUser(rawNull);

    expect(Array.isArray(resNull.tags)).toBe(true);
    expect(resNull.tags).toHaveLength(0);   // tühi massiiv
  });
});