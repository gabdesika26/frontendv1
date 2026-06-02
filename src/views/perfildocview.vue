<template>
  <div class="perfildocview">
    <Perfild msg="Bienvenido Doctor"/>
  </div>
</template>

<script>
// @ is an alias to /src
import Perfild from '@/components/Perfild.vue';
export default {
  name: 'Perfildoc',
  components: {
    Perfild
  }
}
</script>
