import { expect, test } from 'bun:test';
import { formatItem } from '../util/format.ts';
import type { ItemRow } from '../db/schema.ts';

// for formatItem() test
const itemTodo = {
    id: 1,
    record_type: "todo",
    content: "線形代数学"
} satisfies ItemRow;

const itemMemo= {
    id: 1,
    record_type: "memo",
    content: "線形代数学"
} satisfies ItemRow;

const itemDone = {
    id: 2,
    record_type: "done",
    content: "物理学"
} satisfies ItemRow;

test('formatItem() should return the formatted string', () => {
    expect(formatItem(itemTodo)).toBe('- 線形代数学');
    expect(formatItem(itemMemo)).toBe('@ 線形代数学');
    expect(formatItem(itemDone)).toBe('x 物理学');
});

// symbolizeKind() is tested indirectly through formatItem(), so no separate test is needed for it.