<template>
    <div style="display: flex; align-items: flex-start; gap: 1rem">
        <i v-if="iconCls" :class="iconCls" style="font-size: 1.75rem"/>

        <div style="flex: 1; white-space: pre-line">
            {{ message }}
        </div>
    </div>

    <div style="display: flex; justify-content: flex-end; margin-top: 1.5rem">
        <Button autofocus :label="okText" @click="dialogRef.close()"/>
    </div>
</template>

<script setup>
import Button from "primevue/button";
import { inject } from "vue";

const dialogRef = inject( "dialogRef" ),
    { message, iconCls, okText } = dialogRef.value.data;
</script>
