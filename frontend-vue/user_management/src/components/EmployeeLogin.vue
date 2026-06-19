<template lang="html">
    <div class="login-container">
        <div class="login-form">
            <h2>Employee Login</h2>

            <div class="form">
                <v-form ref="form">
                    <div class="my-4">
                        <v-text-field v-model="email" :rules="emailRules" label="Email" required></v-text-field>
                    </div>
                    <div class="my-4">
                        <v-text-field v-model="password" :rules="passwordRules" label="Password" type="password"
                            required></v-text-field>

                    </div>

                    <div class="btns">
                        <v-btn class="mt-4"  :elevation="1" :hover-elevation="5" color="primary" block @click="validate">
                            Login
                        </v-btn>

                        <v-btn class="mt-4 "  :elevation="1" :hover-elevation="5" color="error" block @click="reset">
                            Reset
                        </v-btn>

                        <div class="my-4">
                            Don't have an account? <router-link class="text-decoration-none" to="/register">Register</router-link>
                        </div>

                    </div>
                </v-form>

            </div>

        </div>

    </div>


</template>
<script setup>

import { ref } from 'vue'
import { useRouter } from 'vue-router';
const router = useRouter()

const form = ref();
const email = ref('');
const password = ref('');


const emailRules = ref([
    v => !!v || 'Email is required',
    v => /.+@.+\..+/.test(v) || 'Email must be valid',
])

const passwordRules = ref([
    v => !!v || 'Password is required',
    v => (v && v.length >= 6) || 'Password must be at least 6 characters',
])



async function validate() {
    router.push('/dashboard')

    
    const { valid } = await form.value.validate()

    if (valid) alert('Form is valid')
}
function reset() {
    form.value.reset()
}



</script>
<style lang="css">
.login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

.login-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: 5e6e6c;
    width: 400px;
    padding: 20px;
    border: 1px solid #ccc;
    border-radius: 10px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.form{
    width: 100%;
}
</style>