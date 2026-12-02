/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

/**
 * @fileoverview Exercises native verification facilities independently of engine behavior.
 * @module tests/infrastructure/tooling.test
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { joinWords } from './joinWords.js';

test('T01 — Imports and exercises a native ES module', () => {
    assert.strictEqual(joinWords('Stories', 'woven'), 'Stories woven');
});

test('T02 — Observes asynchronous completion and expected rejection', async () => {
    const result = await Promise.resolve('woven').then((word) => 'Stories ' + word);

    assert.strictEqual(result, 'Stories woven');
    await assert.rejects(Promise.reject(new Error('Expected rejection')), {
        name: 'Error',
        message: 'Expected rejection',
    });
});

test('T03 — Preserves independently constructed mutable verification resources', () => {
    const [first, second] = Array.from({ length: 2 }, () => ({
        state: { words: ['Stories'] },
    }));

    first.state.words.push('woven');

    assert.deepStrictEqual(first, { state: { words: ['Stories', 'woven'] } });
    assert.deepStrictEqual(second, { state: { words: ['Stories'] } });
    assert.notStrictEqual(first.state, second.state);
    assert.notStrictEqual(first.state.words, second.state.words);
});

test('T04 — Observes native mock interactions and restores substituted behavior', async (context) => {
    const collaborator = {
        /**
         * Supplies the original synthetic collaborator result.
         *
         * @returns {string} The original response.
         */
        read() {
            return 'original';
        },
    };
    const original = collaborator.read;

    await context.test('Owns the substituted behavior', (owned) => {
        const double = owned.mock.fn((value) => value * 2);
        const method = owned.mock.method(collaborator, 'read', () => 'substitute');

        assert.strictEqual(double(3), 6);
        assert.strictEqual(double.mock.callCount(), 1);
        assert.deepStrictEqual(double.mock.calls[0].arguments, [3]);
        assert.strictEqual(collaborator.read(), 'substitute');
        assert.strictEqual(method.mock.callCount(), 1);
        assert.deepStrictEqual(method.mock.calls[0].arguments, []);
    });

    assert.strictEqual(collaborator.read, original);
    assert.strictEqual(collaborator.read(), 'original');
});

test('T05 — Controls native timers and calendar time without retaining substitutions', async (context) => {
    const originalDate = Date;
    const originalTimeout = setTimeout;
    const initialTime = Date.UTC(2026, 0, 1);

    await context.test('Owns the controlled clock', (owned) => {
        owned.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: initialTime });

        let observed = false;

        setTimeout(() => {
            observed = true;
        }, 100);

        assert.strictEqual(Date.now(), initialTime);
        owned.mock.timers.tick(99);
        assert.strictEqual(observed, false);
        assert.strictEqual(Date.now(), initialTime + 99);
        owned.mock.timers.tick(1);
        assert.strictEqual(observed, true);
        assert.strictEqual(Date.now(), initialTime + 100);
    });

    assert.strictEqual(Date, originalDate);
    assert.strictEqual(setTimeout, originalTimeout);
});

test('T06 — Releases an independently owned temporary verification resource', async (context) => {
    let directory;

    await context.test('Owns a temporary directory', async (owned) => {
        directory = await mkdtemp(join(tmpdir(), 'asterweave-infrastructure-'));
        owned.after(async () => {
            await rm(directory, { recursive: true, force: true });
        });

        const file = join(directory, 'example.txt');

        await writeFile(file, 'Stories woven', 'utf8');
        assert.strictEqual(await readFile(file, 'utf8'), 'Stories woven');
    });

    assert.ok(directory, 'Expected temporary resource acquisition');
    await assert.rejects(access(directory), { code: 'ENOENT' });
});
