<template lang="html">

    <div class="container">
        <HomeImg />
        <div class="right-side-container">
            <employee-login v-if="role === 'employee'" />
            <admin-login v-else />
        </div>
    </div>




</template>
<script>
import HomeImg from '../../components/HomeImg.vue';
import AdminLogin from '../../components/AdminLogin.vue';
import EmployeeLogin from '../../components/EmployeeLogin.vue';
import { useRoute } from 'vue-router';

export default {
    components: {
        HomeImg,
        AdminLogin,
        EmployeeLogin
    },
    setup() {
        const route = useRoute();
        const role = route.params.role;
        return { route, role };
    }
}
</script>
<style lang="css"></style>