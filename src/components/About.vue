<template>
  <div class="about">
  <hr>
    <h1><i>{{ msg }}</i></h1>
  </div>
  <div>
   <h2><i>{{ mensaje }}</i></h2>
  </div>
  <div>      
<form class="inicio"  @submit.prevent="ingresar"> 
    <label><b>Correo</b></label><br>
    <input class="cajon" type="text" v-model="formulario.correo" required/>
    <br/>
    <label><b>Contraseña</b></label><br>
    <input class="cajon" type="password" v-model="formulario.contraseña" required/>
    <br/>
    <input class="boton2" type="submit" value="Ingresar"/>
</form> 

<br>
    <h3>¿No te has registrado?</h3>
    <router-link to="/regisview"><button class="boton1">Registrarse</button></router-link>
<br>    
    <router-link to="/"><button class="boton3">Home</button></router-link>

</div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'About',
  props: {
    msg: String
  },
  data(){
    return {
      mensaje :"Ingresa tus credenciales para continuar:",
      cambio : false,
      nivel : 0,
      formulario: {
        correo:'',
        contraseña:'',
      }
    }
  },
  methods:{
    async ingresar(){
     try{
      const respuesta = await axios.post('http://10.187.253.225:3000/login',{
       correo: this.formulario.correo,
       contraseña: this.formulario.contraseña,
      });
      console.log("token es:", respuesta.data.token);

      localStorage.setItem("token",respuesta.data.token);
      localStorage.setItem('rolUsuario', respuesta.data.usuario.rol);
      
      const autenticacion=respuesta.data.usuario.rol
      if (autenticacion=="doctor"){

      this.$router.push('/perfildocview')

      } else if (autenticacion=="paciente"){

      this.$router.push('/perfilpacview') 

      } else if (autenticacion=="hospital"){

      this.$router.push('/perfilhosview')

      } else {
        alert("error");
        return;
      }
      
      alert(respuesta.data.mensaje);

      this.formulario={correo:'', contraseña:'', };
     } 
     catch (error){
      if(error.respuesta){
        alert(error.respuesta.data.mensaje)
      } else {
        alert("Error de conexion con el servidor "+error);
      }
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
  text-align:center;
  font-size: 22px;
  color: rgba(11, 11, 11, 0.774);
}
h3{
  font-family:'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
  text-align:center;
  font-size: 20px;
  color: rgba(11, 11, 11, 0.774);

}


.inicio{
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

.boton1{
  font-family: 'Times New Roman', Times, serif;
  font-size: 150%;
  color: whitesmoke;
  width : 10%;
  height : 30%;
  margin : 0px;
  background-color: black;    
}

.boton2{
  font-family: 'Times New Roman', Times, serif;
  font-size: 25px;
  color: whitesmoke;
  width : 10%;
  height : 30%;
  margin : 5px;
  background-color: black;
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
