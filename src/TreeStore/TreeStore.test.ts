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