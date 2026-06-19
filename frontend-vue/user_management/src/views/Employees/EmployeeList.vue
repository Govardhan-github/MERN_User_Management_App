<template lang="html">
    <div>
        <v-data-table height="600px" :items="items" :headers="headers" item-value="id" show-select>
            <template v-slot:top>
                <v-toolbar flat>
                    <v-toolbar-title>
                        <v-icon color="medium-emphasis" icon="mdi-account-group-outline" size="x-small" start></v-icon>
                        Employees
                    </v-toolbar-title>

                    <v-btn class="me-2" prepend-icon="mdi-plus" rounded="lg" text="Add Employee" border
                        @click="add"></v-btn>
                </v-toolbar>
            </template>
            <template v-slot:item.status="{ value }">
                <v-chip :text="value" size="small" :border="`${getColor(value)} thin opacity-25`"
                    :color="getColor(value)" label="">
                </v-chip>
            </template>
            <template v-slot:item.profileIcon="{ value }">
                <v-avatar size="36">
                    <v-img :src="value" cover />
                </v-avatar>

            </template>
            <template v-slot:item.edit="{ value }">
                <div class="actions sticky-actions">
                    <v-btn class="editbtn" text="edit">
                        Edit
                    </v-btn>
                    <v-btn class="deletebtn" text="edit">
                        Delte
                    </v-btn>

                </div>

            </template>



        </v-data-table>
        <add-employee ref="addemployee
        
        " />


    </div>
</template>
<script setup>
import { ref } from 'vue';
import { EmployeesList } from '../../utils/employeedata';
import { useRouter } from 'vue-router';
import AddEmployee from './AddEmployee.vue';

const addemployee = ref(null);

const router = useRouter()

const items = EmployeesList


const headers = ref([
    { title: 'Profile', key: 'profileIcon', align: 'start' },
    { title: 'Emp Name', key: 'name', align: 'start', width: 200 },
    { title: 'Emp Code', key: 'employeeCode', align: 'start' },
    { title: 'Gender', key: 'gender', align: 'start' },
    { title: 'Age', key: 'age', align: 'start' },
    { title: 'Phone Number', key: 'mobile', align: 'start' },
    { title: 'Email', key: 'email', align: 'start' },
    { title: 'Status', key: 'status', align: 'start' },
    { title: 'Team Name', key: 'teamName', align: 'start' },
    { title: 'Designation', key: 'designation', align: 'start' },
    {
        title: 'Actions', key: 'edit', align: 'start', width: 200, cellProps: {
            class: 'sticky-actions'
        }
    },




])

function getColor(val) {
    console.log(val)
    let color;
    if (val === 'Active') {
        color = 'green'
    } else if (val === 'Inactive') {
        color = 'grey'
    } else {
        color = "red"
    }
    return color;

}

function add(){
    addemployee.value?.open()
}

</script>
<style lang="css">
.actions {
    display: flex;
    gap: 8px;
    flex-wrap: nowrap;
}

.editbtn {
    background-color: rgb(88, 131, 168);
    color: white;
}

.deletebtn {
    background-color: rgb(218, 109, 109);
    color: white;
}

.v-data-table td:last-child,
.v-data-table th:last-child {
    position: sticky;
    right: 0;
    background: white;
    z-index: 2;
    min-width: 180px;
}

.v-data-table th:last-child {
    z-index: 3;
}
</style>




//08045771313
//08045775666

//custnoeervare@havells.comments


