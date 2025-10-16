const store = new Map();

module.exports = {
  __setFile(path, content) {
    store.set(path, content);
  },
  readFileSync(path, encoding) {
    if (encoding !== 'utf8') throw new Error('encoding');
    if (!store.has(path)) throw new Error('ENOENT');
    return store.get(path);
  }
};