const { formatName, greet } = require('../src/greeter');

describe('Greet tests', () => {
    test('jest.fn: sõltuvuse asendamine ja väljakutsete kontroll', () => {
        const fn = jest.fn()
        fn.mockReturnValue('John Doe')
        expect(greet(fn, 'John', 'Doe')).toBe('Hello, John Doe!');
        expect(fn).toHaveBeenCalledTimes(1)
        expect(fn).toHaveBeenCalledWith('John','Doe')
    });
});