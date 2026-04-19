// 配列定義の定義
// as const を使うことで、配列が読み取り専用になり、string[] ではなくリテラル型が推論されるようになります。
// これにより、RECORDTYPES 配列の要素が "todo", "done", "memo" のいずれかであることが型システムによって保証されます。
export const RECORDTYPES = ["todo", "done", "memo"] as const;

// RecordType という型を定義することで、コード全体で RecordType 型を使用して、許可されたレコードタイプのみを扱うことができます。
// RecordType 型は、RECORDTYPES 配列の要素のいずれかであることを保証します。
// typeof は、RECORDTYPES 配列の型を取得するために使用されます。具体的には、typeof RECORDTYPES は、RECORDTYPES 配列の型を表す型になります。
// 例えば、RECORDTYPES 配列が ["todo", "done", "memo"] であれば、typeof RECORDTYPES は readonly ["todo", "done", "memo"] という型になります。
// これにより、RecordType 型は、RECORDTYPES 配列の要素のいずれかであることが保証されます。
// [number] は、配列の要素の型を取得するために使用されます。具体的には、typeof RECORDTYPES[number] は、RECORDTYPES 配列の要素の型を表す型になります。
// 例えば、RECORDTYPES 配列が ["todo", "done", "memo"] であれば、typeof RECORDTYPES[number] は "todo" | "done" | "memo" という型になります。
// これにより、RecordType 型は、RECORDTYPES 配列の要素のいずれかであることが保証されます。
export type RecordType = typeof RECORDTYPES[number];

// Type guard: narrows `string` to `RecordType` after validation.
// isRecordType 関数は、与えられた文字列が RecordType 型のいずれかであるかどうかをチェックするための型ガード関数です。
// この関数は、引数 value が RecordType 型のいずれかである場合に true を返し、そうでない場合は false を返します。
// これにより、コード内で isRecordType 関数を使用して、文字列が有効なレコードタイプであることを確認し、その後のコードで RecordType 型として扱うことができます。
// --
// value is RecordType という構文は、TypeScript の型ガード関数のシグネチャを示しています。
// これは、関数が特定の型を返すことを示すために使用されます。
// 具体的には、この関数が true を返す場合、引数 value は RecordType 型であると TypeScript に伝えることができます。
// これにより、コード内で value を RecordType 型として安全に扱うことができます。
export function isRecordType(value: string): value is RecordType {
    // RECORDTYPES 配列に value が含まれているかどうかをチェックします。
    // includes メソッドは、配列に特定の要素が含まれているかどうかを判断するために使用されます。
    // ここでは、RECORDTYPES 配列が readonly string[] であるため、includes メソッドを使用して value が RECORDTYPES 配列の要素のいずれかであるかどうかをチェックしています。$
    return (RECORDTYPES as readonly string[]).includes(value);
}

// Utility function to convert a string to a RecordType, throwing an error if it's invalid.
export function toRecordType(value: string): RecordType {
    if (isRecordType(value)) {
        return value;
    }
    throw new Error(`Invalid record type: ${value}. Must be one of: ${RECORDTYPES.join(", ")}`);
}
