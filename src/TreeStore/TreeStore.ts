import type { TreeItem, TreeItemId } from './TreeStore.types'

export class TreeStore<TExtra extends object = Record<string, unknown>> {
    private readonly itemsMap: Map<TreeItemId, TreeItem<TExtra>>
    private readonly childrenMap: Map<TreeItemId | null, TreeItem<TExtra>[]>

    constructor(items: TreeItem<TExtra>[]) {
        this.itemsMap = new Map()
        this.childrenMap = new Map()
    }
}