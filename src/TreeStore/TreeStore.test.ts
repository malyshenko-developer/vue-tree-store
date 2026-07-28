import { describe, it, expect, beforeEach } from 'vitest'

import { TreeStore } from './TreeStore'
import { testItems } from './TreeStore.fixtures'

describe('TreeStore read methods', () => {
    let store: TreeStore<{ label: string }>

    beforeEach(() => {
        store = new TreeStore<{ label: string }>(testItems)
    })

    describe('getAll', () => {
        it('возвращает все элементы в исходном порядке', () => {
            expect(store.getAll()).toEqual(testItems)
        })

        it('возвращает новый массив, а не внутреннюю ссылку', () => {
            const result = store.getAll()
            result.push({ id: 999, parent: null, label: 'fake' })
            expect(store.getAll()).toHaveLength(testItems.length)
        })
    })

    describe('getItem', () => {
        it('находит элемент по числовому id', () => {
            expect(store.getItem(1)?.label).toBe('Root A')
        })

        it('находит элемент по строковому id', () => {
            expect(store.getItem('a1')?.label).toBe('A1')
        })

        it('возвращает undefined для несуществующего id', () => {
            expect(store.getItem('nope')).toBeUndefined()
        })
    })

    describe('getChildren', () => {
        it('возвращает прямых детей', () => {
            const children = store.getChildren('a1')
            expect(children.map((i) => i.id)).toEqual(['b1', 3])
        })

        it('возвращает пустой массив для листа', () => {
            expect(store.getChildren(4)).toEqual([])
        })

        it('возвращает пустой массив для несуществующего id', () => {
            expect(store.getChildren('nope')).toEqual([])
        })
    })

    describe('getAllChildren', () => {
        it('возвращает всё поддерево', () => {
            const ids = store.getAllChildren(1).map((i) => i.id)
            expect(ids).toEqual(expect.arrayContaining(['a1', 2, 'b1', 3, 4, 5]))
            expect(ids).toHaveLength(6)
        })

        it('сохраняет порядок', () => {
            const ids = store.getAllChildren('b1').map((i) => i.id)
            expect(ids).toEqual([4, 5])
        })

        it('возвращает пустой массив для листа', () => {
            expect(store.getAllChildren(5)).toEqual([])
        })
    })

    describe('getAllParents', () => {
        it('возвращает цепочку от элемента к корню в правильном порядке', () => {
            const ids = store.getAllParents(4).map((i) => i.id)
            expect(ids).toEqual([4, 'b1', 'a1', 1])
        })

        it('для корня возвращает массив из одного элемента', () => {
            expect(store.getAllParents(1).map((i) => i.id)).toEqual([1])
        })

        it('возвращает пустой массив для несуществующего id', () => {
            expect(store.getAllParents('nope')).toEqual([])
        })
    })
})

describe('TreeStore mutation methods', () => {
    let store: TreeStore<{ label: string }>

    beforeEach(() => {
        store = new TreeStore<{ label: string }>(testItems)
    })

    describe('addItem', () => {
        it('добавляет новый элемент, доступный через getItem', () => {
            store.addItem({ id: 999, parent: 1, label: 'New' })
            expect(store.getItem(999)?.label).toBe('New')
        })

        it('регистрирует новый элемент как ребёнка через getChildren', () => {
            store.addItem({ id: 999, parent: 'a1', label: 'New' })
            const childrenIds = store.getChildren('a1').map((i) => i.id)
            expect(childrenIds).toContain(999)
        })

        it('увеличивает общее количество элементов в getAll', () => {
            const before = store.getAll().length
            store.addItem({ id: 999, parent: 1, label: 'New' })
            expect(store.getAll()).toHaveLength(before + 1)
        })

        it('добавленный элемент виден в getAllParents его будущих детей', () => {
            store.addItem({ id: 999, parent: 4, label: 'New child of leaf' })
            const parentIds = store.getAllParents(999).map((i) => i.id)
            expect(parentIds).toEqual([999, 4, 'b1', 'a1', 1])
        })
    })

    describe('removeItem', () => {
        it('удаляет сам элемент', () => {
            store.removeItem('a1')
            expect(store.getItem('a1')).toBeUndefined()
        })

        it('каскадно удаляет всё поддерево', () => {
            store.removeItem('a1')
            expect(store.getItem('b1')).toBeUndefined()
            expect(store.getItem(3)).toBeUndefined()
            expect(store.getItem(4)).toBeUndefined()
            expect(store.getItem(5)).toBeUndefined()
        })

        it('не затрагивает элементы вне удаляемого поддерева', () => {
            store.removeItem('a1')
            expect(store.getItem(1)).toBeDefined()
            expect(store.getItem(100)).toBeDefined()
            expect(store.getItem('c1')).toBeDefined()
        })

        it('убирает элемент из списка детей его родителя', () => {
            store.removeItem('a1')
            const childrenOfRoot = store.getChildren(1).map((i) => i.id)
            expect(childrenOfRoot).not.toContain('a1')
        })

        it('уменьшает общее количество элементов в getAll ровно на размер поддерева', () => {
            const before = store.getAll().length
            store.removeItem('a1') // a1 + b1 + 3 + 4 + 5 = 5 элементов
            expect(store.getAll()).toHaveLength(before - 5)
        })

        it('ничего не делает при удалении несуществующего id', () => {
            const before = store.getAll().length
            store.removeItem('nope')
            expect(store.getAll()).toHaveLength(before)
        })
    })

    describe('updateItem', () => {
        it('обновляет поля элемента без смены родителя', () => {
            store.updateItem({ id: 3, parent: 'a1', label: 'Updated' })
            expect(store.getItem(3)?.label).toBe('Updated')
        })

        it('обновлённая версия видна через getChildren родителя', () => {
            store.updateItem({ id: 3, parent: 'a1', label: 'Updated' })
            const child = store.getChildren('a1').find((i) => i.id === 3)
            expect(child?.label).toBe('Updated')
        })

        it('переносит элемент к новому родителю', () => {
            store.updateItem({ id: 4, parent: 1, label: 'B1-child-1' })
            expect(store.getChildren('b1').map((i) => i.id)).not.toContain(4)
            expect(store.getChildren(1).map((i) => i.id)).toContain(4)
        })

        it('обновляет цепочку getAllParents после смены родителя', () => {
            store.updateItem({ id: 4, parent: 1, label: 'B1-child-1' })
            expect(store.getAllParents(4).map((i) => i.id)).toEqual([4, 1])
        })

        it('ничего не делает при обновлении несуществующего id', () => {
            const before = store.getAll().length
            store.updateItem({ id: 'nope', parent: 1, label: 'Ghost' })
            expect(store.getAll()).toHaveLength(before)
            expect(store.getItem('nope')).toBeUndefined()
        })
    })
})