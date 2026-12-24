// electron-builder afterPack hook.
//
// Without a Developer ID certificate, electron-builder skips signing, which leaves Electron's
// original signature in place but no longer matching the bundle. On Apple silicon, macOS reports
// a downloaded app in that state as "damaged" and offers no way to open it. An ad-hoc signature
// makes the bundle valid, so users can allow it in the security settings.
//
// If there is a certificate, electron-builder signs after this hook and replaces this signature.

const { execFileSync } = require('child_process');
const path = require('path');

exports.default = async function (context) {
  if (context.electronPlatformName !== 'darwin') {
    return;
  }
  const appPath = path.join(context.appOutDir, `${context.packager.appInfo.productFilename}.app`);
  execFileSync('codesign', ['--force', '--deep', '--sign', '-', appPath], { stdio: 'inherit' });
  execFileSync('codesign', ['--verify', '--deep', '--strict', appPath], { stdio: 'inherit' });
};
