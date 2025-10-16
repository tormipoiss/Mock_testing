const { sumBy } = require('../src/accumulator');

describe('Sum tests', () => {
    test('mockReturnValueOnce: erinevad vastused järjekorras', () => {
        const calc = jest.fn()
        calc.mockReturnValueOnce(10).mockReturnValueOnce(20).mockReturnValue(1)
        expect(sumBy(calc, [5, 6, 7, 8])).toBe(32);
        expect(calc).toHaveBeenCalledTimes(4)
        expect(calc).toHaveBeenCalledWith(5)
        expect(calc).toHaveBeenCalledWith(6)
        expect(calc).toHaveBeenCalledWith(7)
        expect(calc).toHaveBeenCalledWith(8)
    });
});