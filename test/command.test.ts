// this is for testing the command module, which is responsible for parsing user input and executing the corresponding actions.
// the actual logic for interacting with the database and formatting items is tested in their respective modules.

import { describe, it, expect } from 'bun:test';
import type { Command } from '../types/command.ts';
import { isCommand } from '../types/command.ts';

describe('types/command.ts', () => {
    describe('isCommand', () => {
        it('should return true for valid commands', () => {
            const validCommands: Command[] = ["add", "done", "drop", "list"];
            validCommands.forEach(cmd => {
                expect(isCommand(cmd)).toBe(true);
            });
        });

        it('should return false for invalid commands', () => {
            const invalidCommands = ["update", "delete", "create", "", undefined, null];
            invalidCommands.forEach(cmd => {
                expect(isCommand(cmd)).toBe(false);
            });
        });
    });
});