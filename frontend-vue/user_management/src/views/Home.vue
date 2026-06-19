<template >
    <div class="container">
        <HomeImg />
        <div class="right-side-container">
            <div class="login-con">
                <router-link to="/login/admin">Admin Login</router-link>
            </div>
            <div class="login-con"> 
                <router-link to="/login/employee">Employee Login</router-link>
            </div>

        </div>
       
    </div>
</template>
<script>
import HomeImg from '../components/HomeImg.vue';

export default {
    components: {
        HomeImg
    }
    
}
</script>
<style lang="css">

.login-con{

    border: 2px solid black;
    padding: 20px;
    border-radius: 10px;
    background-color: white;
    text-align: center;
}

.login-con a{
    text-decoration: none;
    color: black;
    font-size: 20px;
}
.login-con:hover{
    background-color: rgb(195, 237, 195);   
    transition: background-color 0.3s ease;

}
.login-con a:hover{
    color: rgb(150, 150, 218);
}
</style>