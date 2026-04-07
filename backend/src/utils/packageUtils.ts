// Package.json export utility for backend
import fs from 'fs';
import path from 'path';

export const loadPackageJson = (dir: string) => {
  const packagePath = path.join(dir, 'package.json');
  const rawData = fs.readFileSync(packagePath, 'utf-8');
  return JSON.parse(rawData);
};

export const getPackageVersion = () => {
  const packageJson = loadPackageJson('.');
  return packageJson.version;
};
