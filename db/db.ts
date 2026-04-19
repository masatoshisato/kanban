import { Database } from "bun:sqlite";
import type { RecordType } from "../types/recordtype";
import type { ItemRow } from "./schema";

// A simple wrapper around the Bun SQLite API to manage a todo list database.
let _db: Database | null = null;

// Get the database connection, initializing it if it doesn't exist.
function getDB(): Database {
    if (!_db) {
        _db = new Database("todo.db");
        // console.log("Database connection established.");
    }
    return _db;
}

export const db = {

    ////////////////////////////////////////////////////////////
    // create a new table if it doesn't exist.
    createTable() {
        const queryString = `
            CREATE TABLE IF NOT EXISTS items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                record_type TEXT NOT NULL,
                content TEXT NOT NULL
            )`;
        getDB().prepare(queryString).run();
    },

    alterTable() {
        const queryString = `
            ALTER TABLE items
            ADD COLUMN deleted boolean NOT NULL DEFAULT 0`;
        getDB().prepare(queryString).run();
    },

    ////////////////////////////////////////////////////////////
    // insert a new item into the database.
    insertItem(recordType: RecordType, content: string) {
        if (content.length === 0) {
            throw new Error("Content cannot be empty");
        }
        getDB().prepare(`INSERT INTO items (content, record_type) VALUES (?, ?)`).run(content, recordType);
    },

    ////////////////////////////////////////////////////////////
    // get all items from the database.
    getItems(): ItemRow[] {
        const prepareString = `SELECT * FROM items WHERE deleted = 0`;
        using query = getDB().prepare(prepareString);
        return query.all() as ItemRow[];
    },

    //////////////////////////////////////////////////////////// 
    // update todo to done.
    update(content: string): void {
        if (content.length === 0) {
            throw new Error("Content cannot be empty");
        }
        using selectTargetQuery = getDB().prepare(`SELECT * FROM items WHERE content = ?`);
        const targetItem = selectTargetQuery.get(content) as ItemRow | undefined;
        if (!targetItem) {
            throw new Error(`Item with content "${content}" not found`);
        }
        if (targetItem.record_type !== 'todo') {
            throw new Error(`Item with content "${content}" is not a todo item`);
        }
        using query = getDB().prepare(`UPDATE items SET record_type = 'done' WHERE id = ?`);
        query.run(targetItem.id);
    },

    drop(content: string): void {
        if (content.length === 0) {
            throw new Error("Content cannot be empty");
        }
        using selectTargetQuery = getDB().prepare(`SELECT * FROM items WHERE content = ?`);
        const targetItem = selectTargetQuery.get(content) as ItemRow | undefined;
        if (!targetItem) {
            throw new Error(`Item with content "${content}" not found`);
        }
        using query = getDB().prepare(`UPDATE items SET deleted = 1 WHERE id = ?`);
        query.run(targetItem.id);
    },

    ////////////////////////////////////////////////////////////
    // close the database connection.
    closeDB() {
        if (_db) {
            _db.close();
            _db = null;
            // console.log("Database connection closed.");
        }
    },
};

// Handle process termination signals to ensure the database connection is closed properly.
['SIGHUP', 'SIGINT', 'SIGTERM'].forEach(signal => {
    process.on(signal, () => {
        // console.log(`Received ${signal}, closing database connection...`);
        db.closeDB();
        process.exit(0);
    });
});

// Ensure the database connection is closed when the process exits.
process.on('exit', () => {
    // console.log('Process exiting, closing database connection...');
    db.closeDB();
});