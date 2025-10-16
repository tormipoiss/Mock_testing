const { randomId } = require('../src/id');
const { createUser } = require('../src/userService');

jest.mock('../src/id', () => ({ randomId: jest.fn(() => 'fixed-42') }));

describe('createUser', () => {
    test('jest.mock moodulile: deterministlik tulemus', () => {
        expect(createUser('Ann').id).toBe('fixed-42')
        expect(randomId).toHaveBeenCalledTimes(1)
    });
});