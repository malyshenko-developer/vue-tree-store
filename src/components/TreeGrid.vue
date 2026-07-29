<script setup lang="ts" generic="TExtra extends { label: string }">
import { computed } from 'vue'
import { AgGridVue } from 'ag-grid-vue3'
import {type ColDefField, type IGroupCellRendererParams, themeQuartz} from 'ag-grid-community'
import type { ColDef, ValueGetterParams, CellClassParams } from 'ag-grid-community'
import { TreeStore } from '../TreeStore/TreeStore'
import type { TreeItem, TreeItemId } from '../TreeStore/TreeStore.types'

type Row = TreeItem<TExtra>

const props = defineProps<{
  store: TreeStore<TExtra>
}>()

const rowData = computed(() => props.store.getAll())

function getDataPath(data: Row): string[] {
  return [...props.store.getAllParents(data.id)].reverse().map((item) => String(item.id))
}

function isGroupRow(id: TreeItemId | undefined): boolean {
  return id !== undefined && props.store.getChildren(id).length > 0
}

const theme = themeQuartz.withParams({
  headerColumnBorder: true,
  columnBorder: false,
})

const defaultColDef: ColDef<Row> = {
  resizable: false,
}

const columnDefs = computed(() => {
  const defs: ColDef<Row>[] = [
    {
      headerName: '№ п/п',
      pinned: 'left',
      width: 90,
      sortable: false,
      suppressHeaderMenuButton: true,
      cellClass: 'tree-grid-bold',
      valueGetter: (params: ValueGetterParams<Row>) =>
          params.node?.rowIndex != null ? params.node.rowIndex + 1 : '',
    },
    {
      headerName: 'Наименование',
      field: 'label' as ColDefField<Row, unknown>,
      flex: 1,
      suppressHeaderMenuButton: true,
      cellClassRules: {
        'tree-grid-bold': (params: CellClassParams<Row>) => isGroupRow(params.data?.id),
      },
    },
  ]
  return defs
})

const autoGroupColumnDef = computed<ColDef<Row>>(() => ({
  headerName: 'Категория',
  width: 360,
  suppressHeaderMenuButton: true,
  cellRendererParams: {
    suppressCount: true,
    suppressPadding: true,
    innerRenderer: (params: { node: { level: number }; value: string }) =>
        `<span style="padding-left: ${params.node.level * 20}px">${params.value ?? ''}</span>`,
  } satisfies IGroupCellRendererParams<Row>,
  cellClassRules: {
    'tree-grid-bold': (params: CellClassParams<Row>) => isGroupRow(params.data?.id),
  },
  valueGetter: (params: ValueGetterParams<Row>) => {
    if (!params.data) return ''
    return isGroupRow(params.data.id) ? 'Группа' : 'Элемент'
  },
}))
</script>

<template>
  <ag-grid-vue
      style="height: 500px; width: 100%"
      :theme="theme"
      :rowData="rowData"
      :columnDefs="columnDefs"
      :defaultColDef="defaultColDef"
      :treeData="true"
      :getDataPath="getDataPath"
      :autoGroupColumnDef="autoGroupColumnDef"
      :groupDefaultExpanded="-1"
  />
</template>