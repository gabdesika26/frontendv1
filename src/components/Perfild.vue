<template>
  <div class="Perfild">
  <hr>
    <h1><i>{{ msg }}</i></h1>
  </div>
  <div>
   <h2><i>{{ mensaje }}</i></h2>
  </div>

<router-link to="regisinterview"><button class="boton2">Registrar pacientes</button></router-link>       
 <input class="busqueda" type="text" id="busquedaInput" placeholder="Buscar..." @submit.prevent="Buscar">
<br>    
<router-link to="/"><button class="boton3">Home</button></router-link>
</template>

<script>
export default {
  name: 'Perfild',
  props: {
    msg: String
  },
  data(){
    return {
      mensaje :"Busque sus pacientes:",
      cambio : false,
      nivel : 0
    }
  },
   methods:{
    async cargarpacientes(){
      const token = localStorage.getItem('token');

     try{
      const respuesta = await axios.post('http://10.71.214.225:3000/crearinterno',{
        headers:{
          'Authorization': token
        }
       });
       console.log("Mis pacientes son:", respuesta.data);
    }catch (error){
      alert("Tu sesion expiro. Vuelve a iniciar sesion");
    }
  }
}
}

</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->

<style scoped>
h1{
  font-size: 40px;
  color: black;
}
h2{
  font-family:'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
  text-align:left;
  font-size: 22px;
  color: rgba(11, 11, 11, 0.774);
}
h3{
  font-family:'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
  text-align:center;
  font-size: 20px;
  color: rgba(11, 11, 11, 0.774);

}
.busqueda{
  float: left;
  font-size: 25px; 
  font-family: 'Times New Roman', Times, serif;}

.Perfil{
  text-align: center;
  color: black;
  font-family: 'Times New Roman', Times, serif;
  font-size: 30px;
  float: center;
  padding: 20px;
}
.cajon{
  font-size: 15px;
  font-family:Arial, Helvetica, sans-serif;
  text-align: center;
  color: rgba(30, 29, 29, 0.937);
  padding: 8px 40px;
}
.boton2{
  font-family: 'Times New Roman', Times, serif;
  font-size: 150%;
  color: whitesmoke;
  width : 18%;
  height : 30%;
  margin : 5px;
  background-color: black;
  float: center;
}

.boton3{
  font-family: 'Times New Roman', Times, serif;
  font-size: 150%;
  color: whitesmoke;
  width : 8%;
  height : 30%;
  margin : 5px;
  background-color: black;
}

</style>
