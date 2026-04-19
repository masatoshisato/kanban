// bun run index.ts memo 8時起床
// bun run index.ts todo ゴミ出し
// bun run index.ts todo メーメチェック
// bun run index.ts done メールチェック
// run run index.ts
import { db } from "./db/db.ts";
import { toRecordType } from "./types/recordtype.ts";
import type { RecordType } from "./types/recordtype.ts";
import type { ItemRow } from "./db/schema.ts";
import { isCommand, type Command } from "./types/command.ts";
import { formatItem } from "./util/format.ts";

// Get the command-line arguments passed to the script.
const [starter, program, command, ...args] = Bun.argv;

// console.log(`starter: ${starter}`);
// console.log(`program: ${program}`);
// console.log(`command: ${command}`);
// console.log(`args: ${args.join(', ')}`);

if (!isCommand(command)) {
    console.error(`Invalid command: "${command}". Must be one of: add, done, drop, list.`);
    process.exit(1);
}

try {
    // Create the database table if it doesn't already exist.
    db.createTable();

    switch (command) {

        case "add": {
            const recordType: RecordType = toRecordType(args[0] ?? '');
            if (!recordType) {
                throw new Error("Record type must be provided for the 'add' command.");
            }
            const content: string = args[1] ?? '';
            if (!content) {
                throw new Error("Content must be provided for the 'add' command.");
            }
            db.insertItem(recordType, content);
            printItem();
            break;
        }

        case "done": {
            const content: string = args[0] ?? '';
            if (!content) {
                throw new Error("Content must be provided for the 'done' command.");
            }
            db.update(content);
            printItem();
            break;
        }

        case "list": {
            printItem();
            break;
        }

        case "drop": {
            const content: string = args[0] ?? '';
            if (!content) {
                throw new Error("Content must be provided for the 'drop' command.");
            }
            db.drop(content);
            printItem();
            break;
        }

        default:
            console.error(`Unknown command: "${command}". This should never happen due to the earlier validation.`);
            process.exit(1);
    }
} catch (error) {
    console.error(`Error: ${error instanceof Error ? error.message : String(error)}`);
} finally {
    // Ensure that the database connection is closed when the script finishes, even if an error occurs.
    db.closeDB();
}

function printItem() {
    const items: ItemRow[] = db.getItems();

    if (items.length === 0) {
        console.log("No items found.");
        return;
    }

    items.forEach(item => {
        console.log(formatItem(item));
    });
}
