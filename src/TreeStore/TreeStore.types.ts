export type TreeItemId = string | number

export type TreeItem<TExtra extends object = Record<string, unknown>> = {
    id: TreeItemId
    parent: TreeItemId | null
} & TExtra