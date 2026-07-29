import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TreeGrid from './TreeGrid.vue'
import { TreeStore } from '../TreeStore/TreeStore'
import { testItems } from '../TreeStore/TreeStore.fixtures'

describe('TreeGrid', () => {
    it('render без ошибок с переданным TreeStore', async () => {
        const store = new TreeStore<{ label: string }>(testItems)
        const wrapper = mount(TreeGrid, {
            props: { store },
        })

        await wrapper.vm.$nextTick()

        expect(wrapper.exists()).toBe(true)
    })
})