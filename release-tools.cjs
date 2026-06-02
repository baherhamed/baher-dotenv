const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const repo = 'baher-dotenv';

const packagePath = path.join(process.cwd(), 'dotenv/package.json');
const distPath = path.join(process.cwd(), 'dist/dotenv');

const sourcePackagePath = path.join(process.cwd(), 'dotenv/package.json');
const sourceReadmePath = path.join(process.cwd(), 'dotenv/README.md');
const sourceDocsPath = path.join(process.cwd(), 'dotenv/docs');
const sourceLicensePath = path.join(process.cwd(), 'LICENSE');

const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
const version = `v${pkg.version}`;

function prepareDistPackage() {
  if (!fs.existsSync(distPath)) {
    throw new Error(`Dist folder not found: ${distPath}`);
  }

  const packageJson = JSON.parse(fs.readFileSync(sourcePackagePath, 'utf8'));

  packageJson.name = 'baher-dotenv';
  packageJson.description =
    'A lightweight TypeScript library for type-safe Node.js environment configuration.';
  packageJson.license = 'MIT';
  packageJson.author = 'Baher Hamed';

  packageJson.main = './index.js';
  packageJson.module = './index.js';
  packageJson.types = './index.d.ts';

  packageJson.exports = {
    './package.json': './package.json',
    '.': {
      types: './index.d.ts',
      import: './index.js',
      default: './index.js',
    },
  };

  packageJson.files = [
    '**/*.js',
    '**/*.d.ts',
    '**/*.d.ts.map',
    'README.md',
    'LICENSE',
    'docs',
  ];

  packageJson.keywords = [
    'dotenv',
    'env',
    'environment',
    'environment-variables',
    'nodejs',
    'typescript',
    'type-safe',
    'configuration',
    'config',
    'process-env',
  ];

  packageJson.repository = {
    type: 'git',
    url: 'git+https://github.com/baherhamed/baher-dotenv.git',
  };

  packageJson.bugs = {
    url: 'https://github.com/baherhamed/baher-dotenv/issues',
  };

  packageJson.homepage = 'https://github.com/baherhamed/baher-dotenv#readme';

  delete packageJson.scripts;
  delete packageJson.devDependencies;
  delete packageJson.private;
  delete packageJson.publishConfig;

  fs.writeFileSync(
    path.join(distPath, 'package.json'),
    JSON.stringify(packageJson, null, 2),
    'utf8',
  );

  if (fs.existsSync(sourceReadmePath)) {
    fs.copyFileSync(sourceReadmePath, path.join(distPath, 'README.md'));
  }

  if (fs.existsSync(sourceLicensePath)) {
    fs.copyFileSync(sourceLicensePath, path.join(distPath, 'LICENSE'));
  }

  if (fs.existsSync(sourceDocsPath)) {
    fs.cpSync(sourceDocsPath, path.join(distPath, 'docs'), {
      recursive: true,
    });
  }

  // eslint-disable-next-line no-restricted-syntax
  console.log('Package files prepared successfully.');
}

function publishPackage() {
  // eslint-disable-next-line no-restricted-syntax
  console.log('Publishing package to npm...');

  execSync('npm publish', {
    cwd: distPath,
    stdio: 'inherit',
  });

  // eslint-disable-next-line no-restricted-syntax
  console.log('Package published successfully.');
}

function createGitTag() {
  try {
    try {
      execSync(`git tag -d ${version}`, { stdio: 'ignore' });
    } catch {
      // Ignore if local tag does not exist
    }

    execSync(`git tag ${version}`);
    execSync(`git push origin ${version}`);

    // eslint-disable-next-line no-restricted-syntax
    console.log(`Git tag pushed: ${version}`);
  } catch (error) {
    // eslint-disable-next-line no-restricted-syntax
    console.warn(`Git tag step skipped: ${error.message}`);
  }
}

function createRelease() {
  try {
    // eslint-disable-next-line no-restricted-syntax
    console.log(`Starting public release process for ${version}...`);

    prepareDistPackage();
    publishPackage();
    createGitTag();

    // eslint-disable-next-line no-restricted-syntax
    console.log(`Success! https://github.com/baherhamed/${repo}/releases/tag/${version}`);
  } catch (error) {
    // eslint-disable-next-line no-restricted-syntax
    console.error('Process failed:', error.message);
    process.exit(1);
  }
}

if (process.argv.includes('--prepare-only')) {
  try {
    prepareDistPackage();
  } catch (error) {
    // eslint-disable-next-line no-restricted-syntax
    console.error('Prepare failed:', error.message);
    process.exit(1);
  }

  process.exit(0);
}

createRelease();