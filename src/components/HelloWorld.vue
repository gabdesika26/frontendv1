<template>
  <div class="hello">
  <hr>
    <h1><i>{{ msg }}</i></h1>
  </div>
  <div>
   <h2><i>{{ mensaje }}</i></h2>
  </div>
  <div>
    <img v-if=cambio class="imagen" alt="Vue logo" src="../assets/pcb1.jpeg">
    <img v-else=cambio class="imagen" alt="Vue logo" src="../assets/pcb2.jpeg">
    <img v-if=cambio class="imagen" alt="Vue logo" src="../assets/pcb3.jpeg">
    <img v-else=cambio class="imagen" alt="Vue logo" src="../assets/pcb4.jpeg">
    <img v-if=cambio class="imagen" alt="Vue logo" src="../assets/pcb5.jpeg">
    <img v-else=cambio class="imagen" alt="Vue logo" src="../assets/pcb6.jpeg">
  </div>
  <div>
    <button class="boton1" @click="cambiarimagen()"><i>Diseño del proyecto</i></button>
  </div>
  <!--<div>
      <input type="range" min="0" max="100" v-model="nivel">
      <p>{{ nivel }}%</p>
    </div>
    <div>
       <img class="bateria" alt="Vue logo" :src="imagenActual">
    </div> -->
</template>

<script>
export default {
  name: 'HelloWorld',
  props: {
    msg: String
  },
  data(){
    return {
      mensaje :"Somos una empresa colombiana que desarrolla ECG portátiles inteligentes para el monitoreo cardíaco continuo en la vida cotidiana. Nuestro dispositivo permite registrar la actividad del corazón 24/7 mientras te mueves, con transmisión en tiempo real por 4G y detección automática de alteraciones, todo con un diseño pequeño, cómodo y accesible para la clase media. ",
      cambio : false,
      nivel : 0
    }
  },
  methods: {
    cambiarimagen(){
      this.cambio = !this.cambio
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->

<style scoped>
h1{
  font-size: 85px;
  color: black;
}
h2{
  font-family:'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
  text-align:center;
  font-size: 22px;
  padding-right: 100px;
  padding-left: 100px;
  color: rgba(11, 11, 11, 0.774);
}

h3 {
  margin: 40px 0 0;
}

.imagen{
  width : 25%
}

.boton1{
  font-family: 'Times New Roman', Times, serif;
  font-size: 150%;
  color: whitesmoke;
  width : 18%;
  height : 30%;
  margin : 0px;
  background-color: black;

}

.bateria{

  margin : 10px;

}
</style>
