import { bench, describe } from 'vitest'

import { TreeStore } from '../src/TreeStore/TreeStore'
import { generateTreeItems, pickDeepId, pickMidId } from '../src/TreeStore/TreeStore.testDataGenerator'

const SIZES = [10_000, 100_000] as const

for (const size of SIZES) {
    describe(`TreeStore ${size.toLocaleString()} items`, () => {
        const items = generateTreeItems(size)
        const deepId = pickDeepId(items)
        const midId = pickMidId(items)
        const store = new TreeStore<{ label: string }>(items)

        bench('constructor (build indexes)', () => {
            new TreeStore<{ label: string }>(items)
        })

        bench('getItem', () => {
            store.getItem(midId)
        })

        bench('getChildren', () => {
            store.getChildren(midId)
        })

        bench('getAllChildren', () => {
            store.getAllChildren(midId)
        })

        bench('getAllParents', () => {
            store.getAllParents(deepId)
        })

        bench('addItem', () => {
            store.addItem({ id: `bench-${Math.random()}`, parent: midId, label: 'bench' })
        })

        bench('updateItem', () => {
            store.updateItem({ id: midId, parent: store.getItem(midId)!.parent, label: 'updated' })
        })
    })
}