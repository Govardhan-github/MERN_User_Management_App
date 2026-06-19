<template lang="html">
    <div class="image-container">
        <div class="image">
            <img src="../assets/vue.svg" class="img" alt="Home Image" ">

        </div>
    </div>
</template>
<script>
export default {
    name: 'HomeImg'

}
</script>
<style lang="css">
.image-container {
    display: flex;
    flex: 1;
    padding: 20px;
    justify-content: center;
    align-items: center;
}

.image {
    width: 400px;
    border: 2px solid #546E7A;
    border-radius: 50%;
    padding: 15px;
    box-shadow: 0 4px 15px rgba(9, 7, 7, 0.2);
    transition: box-shadow 0.4s ease;


}

.image:hover {
    box-shadow: 0 30px 35px rgba(9, 7, 7, 0.2);
    transition: box-shadow 0.4s ease;
}

.img {

    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: contain;
}

</style>