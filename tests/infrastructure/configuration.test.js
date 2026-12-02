/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

/**
 * @fileoverview Verifies approved runtime and dependency configuration.
 * @module tests/infrastructure/configuration.test
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('C01 — Uses the approved stable Node.js LTS runtime', () => {
    const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(process.versions.node);

    assert.strictEqual(process.release.name, 'node');
    assert.strictEqual(process.release.lts, 'Lithium');
    assert.ok(match, 'Expected a stable Node.js version');

    const parts = match.slice(1).map(Number);

    assert.ok(parts.every(Number.isSafeInteger));
    assert.strictEqual(parts[0], 26);
    assert.ok(parts[1] >= 13);
});

test('C02 — Preserves the approved runtime selection configuration', () => {
    const bytes = readFileSync(new URL('../../.nvmrc', import.meta.url));

    assert.deepStrictEqual([...bytes], [0x32, 0x36, 0x0A]);
});

test('C03 — Maintains the approved private project manifest', () => {
    const manifest = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));

    assert.deepStrictEqual(manifest, {
        name: 'asterweave',
        version: '0.0.0',
        private: true,
        description: 'Asterweave Interactive Fiction Engine',
        type: 'module',
        license: 'MPL-2.0',
        author: 'JA Sanborn',
        repository: {
            type: 'git',
            url: 'git+https://github.com/ja-sanborn/asterweave.git',
        },
        engines: {
            node: '>=26.13.0 <27.0.0',
            npm: '>=11.20.0 <12.0.0',
        },
        devEngines: {
            runtime: {
                name: 'node',
                version: '>=26.13.0 <27.0.0',
                onFail: 'error',
            },
            packageManager: {
                name: 'npm',
                version: '>=11.20.0 <12.0.0',
                onFail: 'error',
            },
        },
        scripts: {
            test: 'node --test --test-isolation=process --test-reporter=spec "tests/**/*.test.js"',
            'test:coverage': 'node --test --test-isolation=process --test-reporter=spec '
                + '--experimental-test-coverage --test-coverage-include="src/**/*.js" '
                + '--test-coverage-include-all "tests/**/*.test.js"',
        },
    });
});

test('C04 — Maintains a consistent dependency-free project lockfile', () => {
    const manifest = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
    const lockfile = JSON.parse(readFileSync(new URL('../../package-lock.json', import.meta.url), 'utf8'));

    assert.strictEqual(lockfile.lockfileVersion, 3);
    assert.strictEqual(lockfile.requires, true);
    assert.strictEqual(lockfile.name, manifest.name);
    assert.strictEqual(lockfile.version, manifest.version);
    assert.deepStrictEqual(Object.keys(lockfile.packages), ['']);

    const root = lockfile.packages[''];

    assert.strictEqual(root.name, manifest.name);
    assert.strictEqual(root.version, manifest.version);
    assert.strictEqual(root.license, manifest.license);
    assert.deepStrictEqual(root.engines, manifest.engines);

    for (const representation of [lockfile, root]) {
        for (const field of [
            'dependencies',
            'devDependencies',
            'optionalDependencies',
            'peerDependencies',
            'bundledDependencies',
            'bundleDependencies',
        ]) {
            assert.ok(!Object.hasOwn(representation, field), 'Unexpected dependency declaration: ' + field);
        }
    }
});
