import type { RecordType } from "../types/recordtype";
import type { ItemRow } from "../db/schema";

export function formatItem(itemRow: ItemRow): string {
    const symbol = symbolizeKind(itemRow.record_type);
    return `${symbol} ${itemRow.content}`;
}

export function symbolizeKind(recordType: RecordType): string {
    switch (recordType) {
        case "todo":
            return "-";
        case "done":
            return "x"
        case "memo":
            return "@";
        default:
            return "";
    }
}