import type { TreeItem } from './TreeStore.types'

export type TestItem = TreeItem<{ label: string }>

export const testItems: TestItem[] = [
    { id: 1, parent: null, label: 'Root A' },
    { id: 'a1', parent: 1, label: 'A1' },
    { id: 2, parent: 1, label: 'A2' },
    { id: 'b1', parent: 'a1', label: 'B1' },
    { id: 3, parent: 'a1', label: 'A3' },
    { id: 4, parent: 'b1', label: 'B1-child-1' },
    { id: 5, parent: 'b1', label: 'B1-child-2' },
    { id: 100, parent: null, label: 'Root B' },
    { id: 'c1', parent: 100, label: 'C1' },
]