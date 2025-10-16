const { logger, doWork } = require('../src/logger');

describe('doWork and logger', () => {
    test('jest.spyOn: jälgi meetodit ilma täieliku asenduseta', () => {
        const spy = jest.spyOn(logger, 'info')
        doWork()
        expect(spy).toHaveBeenCalledTimes(2)
        expect(spy).toHaveBeenCalledWith('started')
        expect(spy).toHaveBeenCalledWith('finished')
        spy.mockRestore()
    });
});