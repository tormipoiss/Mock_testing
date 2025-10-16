// Mockime fs enne, kui kasutame loadConfig-i
jest.mock('fs', () => {
  const store = new Map();
  return {
    __setFile: (path, content) => {
      store.set(path, content);
    },
    readFileSync: (path, encoding) => {
      if (encoding !== 'utf8') throw new Error('encoding');
      if (!store.has(path)) throw new Error('ENOENT');
      return store.get(path);
    }
  };
});
const fs = require('fs');
const { loadConfig } = require('../src/config');

describe('loadConfig', () => {
  afterEach(() => {
    // Puhastame keskkonnamuutujad ja faili mocki iga testi lõpus
    delete process.env.APP_PORT;
  });

  test('Tagastab konfiguratsiooni failist ja rakendab ENV override', () => {
    fs.__setFile('cfg.json', '{ "port": 3000 }');

    // Esmalt ilma env muutujata
    expect(loadConfig('cfg.json')).toEqual({ port: 3000 });

    // Nüüd seadistame PROCESS env ja kontrollime uuesti
    process.env.APP_PORT = '5555';
    expect(loadConfig('cfg.json')).toEqual({ port: 5555 });
  });

  test('Heidab vea, kui faili pole', () => {
    expect(() => {
      loadConfig('missing.json');
    }).toThrow('ENOENT');
  });
});