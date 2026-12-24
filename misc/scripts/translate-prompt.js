import { spawn } from 'node:child_process';
import * as fs from 'node:fs'
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import en from '../../i18n/locales/en.js';

const rl = readline.createInterface({ input, output });

const lang = await rl.question('target lang: ');

function copyToClipboard(text) {
  let command = '';
  let args = [];

  if (process.platform === 'darwin') {
    command = 'pbcopy';
  } else if (process.platform === 'win32') {
    // clip.exe may interpret piped UTF-8 as the active code page.
    // PowerShell reads explicitly as UTF-8 and uses the native clipboard API.
    command = 'powershell.exe';
    args = [
      '-NoProfile',
      '-NonInteractive',
      '-Command',
      '[Console]::InputEncoding = [System.Text.UTF8Encoding]::new($false); Set-Clipboard -Value ([Console]::In.ReadToEnd())'
    ];
  } else {
    // Linux (requires xclip or xsel installed)
    command = 'xclip';
    args = ['-selection', 'clipboard'];
  }

  const proc = spawn(command, args, { windowsHide: true });
  proc.stdin.setDefaultEncoding('utf8');
  proc.stdin.end(text, 'utf8');
}

const enLocale = "export default " + JSON.stringify(en, null, 2)

copyToClipboard(fs.readFileSync('./notes/translation.md').toString().replaceAll('{TARGET_LANG}', lang).replace('{ file: i18n/locales/en.js }', enLocale));

rl.close();