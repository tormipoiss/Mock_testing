const { delayHello } = require('../src/delay');

describe('delayHello', () => {
    test('Võlts-taimerid: kontrolli setTimeout', async () => {
        jest.useFakeTimers()
        const p = delayHello(500)
        let done = false;
        p.then(() => done = true)
        expect(done).toBe(false)
        jest.advanceTimersByTime(500)
        await p;
        expect(done).toBe(true)
        jest.useRealTimers()
    });
});