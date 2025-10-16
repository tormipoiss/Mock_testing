const { Storage, Cache } = require('../src/cache');

describe('Storage, Cache', () => {
    test('Klass + spyOn meetoditel', () => {
        const storage = new Storage();

        // Spy'd meetoditel
        const getSpy = jest.spyOn(storage, 'get');
        const setSpy = jest.spyOn(storage, 'set');

        const cache = new Cache(storage);

        // Factory funktsioon, mis tagastab 123
        const factory = jest.fn(() => 123);

        // Esimene kutse - peaks jooksma factory ja set meetod
        const first = cache.getOrSet('key', factory);
        expect(first).toBe(123);

        // Teine kutse - kasutab vahemälu, factory ei jookse
        const second = cache.getOrSet('key', factory);
        expect(second).toBe(123);

        // Kontrollime järjekorda ja argumente
        expect(getSpy).toHaveBeenCalledTimes(2);
        expect(getSpy).toHaveBeenNthCalledWith(1, 'key');
        expect(getSpy).toHaveBeenNthCalledWith(2, 'key');

        expect(setSpy).toHaveBeenCalledTimes(1);
        expect(setSpy).toHaveBeenCalledWith('key', 123);

        expect(factory).toHaveBeenCalledTimes(1);

        // Kõik spy’d taastame
        getSpy.mockRestore();
        setSpy.mockRestore();
    });
});