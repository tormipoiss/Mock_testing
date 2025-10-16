const { debounce } = require('../src/debounce');

describe('debounce', () => {
    beforeEach(() => {
        jest.useFakeTimers()
    });

    afterEach(() => {
        jest.useRealTimers()
    });

    test('Taimerid: debounce', async () => {
        const fn = jest.fn();
        const debouncedFn = debounce(fn, 200);

        debouncedFn();             // käivitame debounced funktsiooni
        jest.advanceTimersByTime(199);
        expect(fn).toHaveBeenCalledTimes(0); // veel ei ole kutsutud

        jest.advanceTimersByTime(1);
        expect(fn).toHaveBeenCalledTimes(1); // nüüd kutsutud
    });
});