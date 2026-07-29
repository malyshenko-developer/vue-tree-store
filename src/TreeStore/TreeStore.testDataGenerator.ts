import type { TreeItem } from './TreeStore.types'

type GeneratedItem = TreeItem<{ label: string }>

export function generateTreeItems(size: number, maxChildrenPerNode = 4): GeneratedItem[] {
    const items: GeneratedItem[] = []
    const createdIds: GeneratedItem['id'][] = []

    for (let i = 0; i < size; i++) {
        const id: GeneratedItem['id'] = i % 3 === 0 ? `n${i}` : i

        let parent: GeneratedItem['id'] | null = null
        if (createdIds.length > 0) {
            const windowStart = Math.max(0, createdIds.length - maxChildrenPerNode * 50)
            const randomIndex = windowStart + Math.floor(Math.random() * (createdIds.length - windowStart))
            parent = createdIds[randomIndex]
        }

        items.push({ id, parent, label: `Item ${i}` })
        createdIds.push(id)
    }

    return shuffle(items)
}

function shuffle<T>(arr: T[]): T[] {
    const result = [...arr]
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[result[i], result[j]] = [result[j], result[i]]
    }
    return result
}

export function pickDeepId(items: GeneratedItem[]): GeneratedItem['id'] {
    const nonRootItems = items.filter((i) => i.parent !== null)
    return nonRootItems[Math.floor(nonRootItems.length * 0.9)].id
}

export function pickMidId(items: GeneratedItem[]): GeneratedItem['id'] {
    const nonRootItems = items.filter((i) => i.parent !== null)
    return nonRootItems[Math.floor(nonRootItems.length * 0.3)].id
}