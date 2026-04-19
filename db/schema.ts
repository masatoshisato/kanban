import type { RecordType } from "../types/recordtype";

// DB row DTO - mirrors the SQLite items table columns exactly (snake_case).
export interface ItemRow {
    id: number;
    record_type: RecordType;
    content: string;
}
