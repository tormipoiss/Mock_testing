const path = require('path');
const { execFile } = require('child_process');

describe('test', () => {
  test('CLI-skript ja stdout/stderr', async () => {
    const cliPath = path.resolve(__dirname, '../src/cli.js');

    // Edu: "hello Anton" -> kood 0 ja stdout sisaldab "Hello, Anton!"
    await new Promise((resolve, reject) => {
      const child = execFile(
        process.execPath,
        [cliPath, 'hello', 'Anton'],
        { encoding: 'utf8' },
        (error, stdout, stderr) => {
          try {
            expect(error).toBeNull();               // non-zero koodi korral tuleks error
            expect(stdout).toContain('Hello, Anton!'); // stdout sisaldab tervitust
            expect(stderr).toBe('');                // stderr tühi edul
          } catch (e) { reject(e); }
        }
      );
      child.on('close', (code) => {
        try {
          expect(code).toBe(0);                    // väljumiskood 0 edul
          resolve();
        } catch (e) { reject(e); }
      });
    });

    // Viga: ilma argumentideta -> mittenull kood ja korrektne teade stderris
    await new Promise((resolve, reject) => {
      const child = execFile(
        process.execPath,
        [cliPath],
        { encoding: 'utf8' },
        (error, stdout, stderr) => {
          try {
            expect(error).toBeTruthy();             // non-zero kood annab error
            expect(error.code).toBe(1);             // error.code = väljumiskood
            expect(stdout).toBe('');                // stdout tühi vea korral
            expect(stderr).toContain('Usage: cli.js hello <name>'); // veateade stderris
            resolve();
          } catch (e) { reject(e); }
        }
      );
      child.on('close', (code) => {
        // Valikuline kaitse, et kood on mittenull
        if (code === 0) reject(new Error('Expected non-zero exit code'));
      });
    });
  });
});