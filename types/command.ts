const COMMANDS = ["add", "done", "drop", "list"] as const;
export type Command = typeof COMMANDS[number];

export function isCommand(value: string | undefined | null ): value is Command {
    if (value === undefined || value === null) {
        return false;
    }
    return (COMMANDS as readonly string[]).includes(value);
}