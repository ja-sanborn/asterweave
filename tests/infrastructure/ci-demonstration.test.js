/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

/**
 * @fileoverview Demonstrates controlled CI failure propagation.
 * @module tests/infrastructure/ci-demonstration.test
 */

import test from 'node:test';
import assert from 'node:assert/strict';

test('CI-DEMO-01 — Reports a controlled assertion failure', () => {
    assert.fail('Intentional ARCH-00069 verification failure');
});
