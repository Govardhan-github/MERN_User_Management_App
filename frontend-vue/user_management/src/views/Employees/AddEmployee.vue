<template>
    <v-dialog v-model="dialog" max-width="500">
        <v-card>
            <v-card-title>
                Add Employee
            </v-card-title>

            <v-card-text>
                Employee Form Here
            </v-card-text>

            <v-card-actions>
                <v-spacer />

                <v-btn color="grey" @click="close">
                    Cancel
                </v-btn>

                <v-btn color="primary">
                    Save
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<script setup>
import { ref } from 'vue';

const dialog = ref(false);

function open() {
    dialog.value = true;
}
function close() {
    dialog.value = false;
}

defineExpose({
    open, close
})

</script>
<style lang="">

</style>