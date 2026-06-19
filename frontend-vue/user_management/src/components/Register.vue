<template lang="html">
    <div class="container">
        <HomeImg />

        <div class="right-side-container">

            <div class="login-form">
                <h2 class="text-align-center"> Registration</h2>
                <div class="form">
                    <v-form ref="form">

                        <div class="d-flex flex-row row-gap-5">
                            <div class="my-2 flex-fill me-2">
                                <v-text-field v-model="firstName" :rules="firstNameRules" label="First Name" required></v-text-field>
                            </div>
                            <div class="my-2 flex-fill ">
                                <v-text-field v-model="lastName" :rules="lastNameRules" label="Last Name" required></v-text-field>
                            </div>
                        </div>

                        <div class="my-0 ">
                            <v-text-field class="" v-model="email" :rules="emailRules" label="Email" required></v-text-field>
                        </div>
                        <div class="my-2">
                            <v-text-field v-model="mobilenumber" :rules="mobilenumberRules" label="Mobile Number" required></v-text-field>
                        </div>


                        <div class="my-3">
                            <v-text-field v-model="password" :rules="passwordRules" label="Password" type="password" required></v-text-field>
                        </div>
                        <div class="my-3">
                            <v-text-field v-model="confirmpassword" :rules="confirmpasswordRules" label="Confirm Password" type="password"
                                required></v-text-field>
                        </div>



                        <div class="d-flex mt-4 gap-2">
                            <v-btn class="me-2" width="48%" color="primary"  @click="validate">
                                Register
                            </v-btn>

                            <v-btn class="" width="48%" color="error"  @click="reset">
                                Reset
                            </v-btn>

                        </div>

                        <div class="my-4">
                            Already have an account? <router-link class="text-decoration-none" to="/">Login</router-link>
                        </div>
                    </v-form>

                </div>
            </div>


        </div>
    </div>
</template>
<script setup>
import HomeImg from './HomeImg.vue';

import { ref } from 'vue'
const form = ref();
const firstName = ref('');
const lastName = ref('');
const email = ref('');
const mobilenumber = ref('');
const password = ref('');
const confirmpassword = ref('');

const firstNameRules = ref([
    v => !!v || 'First Name is required',
])

const lastNameRules = ref([
    v => !!v || 'Last Name is required',
])

const emailRules = ref([
    v => !!v || 'Email is required',
    v => /.+@.+\..+/.test(v) || 'Email must be valid',
])

const mobilenumberRules = ref([
    v => !!v || 'Mobile Number is required',
    v => /^\d{10}$/.test(v) || 'Mobile Number must be 10 digits',
])

const passwordRules = ref([
    v => !!v || 'Password is required',
    v => (v && v.length >= 6) || 'Password must be at least 6 characters',
])

const confirmpasswordRules = ref([
    v => !!v || 'Confirm Password is required',
    v => v === password.value || 'Passwords must match',
])

async function validate() {
    const { valid } = await form.value.validate()

    if (valid) alert('Form is valid')
}

function reset() {
    form.value.reset()
}

</script>
<style lang="css">
.right-side-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-color: #5e6e6c;
}

.login-form {
    display: flex;
    flex-direction: column;
    /* align-items: center; */
    background-color: 5e6e6c;
    width: 450px;
    padding: 20px;
    border: 1px solid #ccc;
    border-radius: 10px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.login-form h2{
    text-align: center;
    margin-bottom: 20px;
}
</style>
