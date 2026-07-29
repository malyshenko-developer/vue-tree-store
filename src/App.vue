<script setup lang="ts">
import TreeGrid from './components/TreeGrid.vue'
import { TreeStore } from './TreeStore/TreeStore'
import { testItems } from './TreeStore/TreeStore.fixtures'

const store = new TreeStore<{ label: string }>(testItems)
</script>

<template>
  <main>
    <h1>Tree Store</h1>
    <TreeGrid :store="store" />
  </main>
</template>