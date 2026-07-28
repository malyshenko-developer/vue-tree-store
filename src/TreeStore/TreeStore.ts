import type { TreeItem, TreeItemId } from './TreeStore.types'

export class TreeStore<TExtra extends object = Record<string, unknown>> {
    private readonly itemsMap: Map<TreeItemId, TreeItem<TExtra>>
    private readonly childrenMap: Map<TreeItemId | null, TreeItem<TExtra>[]>

    constructor(items: TreeItem<TExtra>[]) {
        this.itemsMap = new Map()
        this.childrenMap = new Map()

        for (const item of items) {
            this.itemsMap.set(item.id, item)
            this.linkToParent(item)
        }
    }

    private linkToParent(item: TreeItem<TExtra>): void {
        const siblings = this.childrenMap.get(item.parent)
        if (siblings) {
            siblings.push(item)
        } else {
            this.childrenMap.set(item.parent, [item])
        }
    }

    private unlinkFromParent(item: TreeItem<TExtra>): void {
        const siblings = this.childrenMap.get(item.parent)
        if (!siblings) return

        const index = siblings.indexOf(item)
        if (index !== -1) siblings.splice(index, 1)
    }

    getAll(): TreeItem<TExtra>[] {
        return Array.from(this.itemsMap.values())
    }

    getItem(id: TreeItemId): TreeItem<TExtra> | undefined {
        return this.itemsMap.get(id)
    }

    getChildren(id: TreeItemId): TreeItem<TExtra>[] {
        return this.childrenMap.get(id) ?? []
    }

    getAllChildren(id: TreeItemId): TreeItem<TExtra>[] {
        const result: TreeItem<TExtra>[] = []
        const stack = [...this.getChildren(id)].reverse()

        while (stack.length > 0) {
            const node = stack.pop()!
            result.push(node)

            const nested = this.childrenMap.get(node.id)
            if (nested) {
                stack.push(...[...nested].reverse())
            }
        }

        return result
    }

    getAllParents(id: TreeItemId): TreeItem<TExtra>[] {
        const result: TreeItem<TExtra>[] = []
        let current = this.itemsMap.get(id)

        while (current) {
            result.push(current)
            current = current.parent === null ? undefined : this.itemsMap.get(current.parent)
        }

        return result
    }

    addItem(item: TreeItem<TExtra>): void {
        this.itemsMap.set(item.id, item)
        this.linkToParent(item)
    }

    removeItem(id: TreeItemId): void {
        const item = this.itemsMap.get(id)
        if (!item) return

        const subtree = this.getAllChildren(id)
        this.unlinkFromParent(item)

        for (const node of [item, ...subtree]) {
            this.itemsMap.delete(node.id)
            this.childrenMap.delete(node.id)
        }
    }

    updateItem(item: TreeItem<TExtra>): void {
        const existing = this.itemsMap.get(item.id)
        if (!existing) return

        if (existing.parent !== item.parent) {
            this.unlinkFromParent(existing)
            this.linkToParent(item)
        } else {
            const siblings = this.childrenMap.get(item.parent)
            if (siblings) {
                const index = siblings.findIndex((sibling) => sibling.id === item.id)
                if (index !== -1) siblings[index] = item
            }
        }

        this.itemsMap.set(item.id, item)
    }
}