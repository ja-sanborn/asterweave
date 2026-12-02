/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

/**
 * @fileoverview Provides a synthetic native module for infrastructure verification.
 * @module tests/infrastructure/joinWords
 */

/**
 * Joins two words with one space for the synthetic module exercise.
 *
 * @param {string} first - The first word.
 * @param {string} second - The second word.
 * @returns {string} The combined words.
 */
export function joinWords(first, second) {
    return first + ' ' + second;
}
