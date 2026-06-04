<template>
  <div class="regisinter">
  <hr>
    <h1><i>{{ msg }}</i></h1>
  </div>
  <div>
   <h2><i>{{ mensaje }}</i></h2>
  </div>

<form class="Registrar" @submit.prevent="registrarinter"> 
  
  <div v-if="rolCreador === 'hospital'">
     <label>¿Qué tipo de usuario vas a registrar?</label><br>
     <br/>
     <select class="selector" v-model="formulario.rol" required>
     <option value="paciente">Paciente</option>
     <option value="doctor">Doctor</option>
    
     </select>
    </div><br/>

    <div v-if="formulario.rol === 'doctor'">
      <label>Cargo o Especialidad</label><br>
      <input class="cajon" type="text" v-model="formulario.cargo" placeholder="Ej: Cardiólogo" required/>
    </div>
    <label>Identificacion</label><br>
    <select class="selector" v-model="formulario.tipo_identificacion" required>
     <option value="CC">CC</option>
     <option v-if="formulario.rol === 'paciente'" value="TI">TI</option>
    </select>
    <input class="cajon" type="number" v-model="formulario.numero_identificacion" required/>
    <br/>
    <label>Nombres</label><br>
    <input class="cajon" type="text" v-model="formulario.nombre" required/>
    <br/>
    <label>Apellidos</label><br>
    <input class="cajon" type="text" v-model="formulario.apellido" required/>
    <br/>
    <label>Edad</label><br>
    <input class="cajon" type="text" v-model="formulario.edad" required/>
    <br/>
    <label>Numero de celular</label><br>
    <input class="cajon" type="number" v-model="formulario.celular" required/>
    <br/>
    <label>Correo</label><br>
    <input class="cajon" type="email" v-model="formulario.correo" required/>
    <br/>
    <label>Contraseña</label><br>
    <input class="cajon" type="password" v-model="formulario.contraseña" required/>
    <br/>
    <label>Repita la contraseña</label><br>
    <input class="cajon" type="password" v-model="formulario.confirmar_contraseña" required/>
    <br/>
    <label>Codigo de registro</label><br>
    <input class="cajon" type="text" v-model="formulario.codigo" required/>
    <br/>
    <select class="selector" v-model="formulario.sexo" required>
    <option value="masculino">Masculino</option>
    <option value="femenino">Femenino</option>
    </select>
    <br/>
    <input class="boton2" type="submit" value="Enviar"/>
</form>

<br>
    <h3>Mira a tus pacientes y doctores registrados</h3>
    <router-link to="perfilhosview"><button class="boton1">Ver registrados</button></router-link>
<br>    
    <router-link to="/"><button class="boton3">Home</button></router-link>

</template>

<script>
import axios from 'axios';

export default {
  name: 'Regisinter',
  props: {
    msg: String
  },
  data(){
    return {
      mensaje :"Diligencia los datos:",
      rolCreador: '',
      cambio : false,
      nivel : 0,
      formulario: {
        tipo_identificacion:'',
        numero_identificacion:'',
        nombre: '',
        apellido:'',
        edad:'',
        celular:'',
        correo:'',
        contraseña:'',
        confirmar_contraseña:'',
        codigo:'',
        sexo:'',
        rol:'',
        cargo:'',
      }
    }
  },

mounted() {
    this.rolCreador = localStorage.getItem('rolUsuario');


    if (this.rolCreador === 'doctor') {
      this.formulario.rol = 'paciente';
    } 

    else if (this.rolCreador === 'hospital') {
      this.formulario.rol = 'paciente';
    }
  },

  watch: {
    'formulario.rol': function(nuevoRolElegido) {

      if (nuevoRolElegido === 'doctor' && this.formulario.tipo_identificacion === 'TI') {
        this.formulario.tipo_identificacion = 'CC';
      }
    }
  },


  methods:{
    async registrarinter(){
      const token = localStorage.getItem('token');
      if (this.formulario.contraseña !== this.formulario.confirmar_contraseña){
        alert ("Las contraseñas no coinciden");
        return;
      }
     try{
      const respuesta = await axios.post('http://10.187.253.225:3000/crearinterno',{
       tipo_identificacion: this.formulario.tipo_identificacion,
       numero_identificacion: this.formulario.numero_identificacion,
       nombre: this.formulario.nombre,
       apellido: this.formulario.apellido,
       edad: this.formulario.edad,
       celular: this.formulario.celular,
       correo: this.formulario.correo,
       contraseña: this.formulario.contraseña,
       codigo: this.formulario.codigo,
       sexo: this.formulario.sexo,
       rol: this.formulario.rol,
       rol_a_crear: "paciente" ,
       cargo: this.formulario.rol === 'doctor' ? this.formulario.cargo : null
      }, {
        headers: {
         'Authorization':token
        }
      });
      alert(respuesta.data.mensaje);

      this.formulario={tipo_identificacion:'', numero_identificacion:'', nombre:'', apellido:'', edad:'', celular:'', correo: '', contraseña:'', confirmar_contraseña:'', codigo:'', sexo:'', rol:''};
     } 
     catch (error){
      console.log(error)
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

.Registrar{
  text-align: center;
  color: black;
  font-family: 'Times New Roman', Times, serif;
  font-size: 22px;
  float: center;
  padding: 10px;
}
.selector{
  font-size: 18px;
  font-family:Arial, Helvetica, sans-serif;
  text-align: center;
  color: rgba(30, 29, 29, 0.937);
  padding: 1px 3px;
}
.cajon{
  font-size: 18px;
  font-family:'Times New Roman', Times, serif;
  text-align: center;
  color: rgba(30, 29, 29, 0.937);
  padding: 2px 15px;
}

.boton1{
  font-family: 'Times New Roman', Times, serif;
  font-size: 150%;
  color: whitesmoke;
  width : 12%;
  height : 30%;
  margin : 0px;
  background-color: black;    
}

.boton2{
  font-family: 'Times New Roman', Times, serif;
  font-size: 150%;
  color: whitesmoke;
  width : 8%;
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
