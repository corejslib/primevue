<template>
    <div>{{ message }}</div>

    <InputText v-model="value" autofocus fluid style="margin-top: 12px" @keydown.enter="dialogRef.close(value)"/>

    <div class="dialog-footer">
        <ButtonComponent :label="cancelText" severity="secondary" @click="dialogRef.close(null)"/>

        <ButtonComponent :label="okText" @click="dialogRef.close(value)"/>
    </div>
</template>

<script>
import ButtonComponent from "primevue/button";
import InputText from "primevue/inputtext";

export default {
    "components": { ButtonComponent, InputText },

    "inject": [ "dialogRef" ],

    data () {
        return {
            ...this.dialogRef.data,
            "value": "",
        };
    },
};
</script>

<style scoped>
.dialog-footer {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
    margin-top: 20px;
}
</style>
