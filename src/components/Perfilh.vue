<template>
  <div class="Perfilh">
  <hr>
    <h1><i>{{ msg }}</i></h1>
  </div>
  <div>
   <h2><i>{{ mensaje }}</i></h2>
  </div>
  <div class="seccion-lista">
    <h3>Tus Doctores Registrados</h3>

   <input class="busqueda" type="text" v-model="busquedadoctores" placeholder="Buscar doctor...">
   <br>

  <div class="controles-orden" v-if="doctores.length > 0">
    <button 
      class="btn-orden" 
      :class="{ 'activo': ordenactual === 'antiguedad' }" 
      @click="ordenactual = 'antiguedad'">
      Por Antigüedad
    </button>
    <button 
      class="btn-orden" 
      :class="{ 'activo': ordenactual === 'numero' }" 
      @click="ordenactual = 'numero'">
      Por Número
    </button>
  </div>

  <div v-if="doctores.length ===0" class="lista">
    <p>Aun no hay doctores registrados.</p>
  </div> 

  <ul class="lista-items" v-else>
     <li
      v-for="doctor in doctoresfiltrados"
      :key="doctor._id"
      class="cajoncito">

    <div class="cajoncito-cabecera">
         <div class="info-usuario" @click="toggleDoctor(doctor._id)">
           <strong>{{ doctor.tipo_identificacion }}{{ doctor.numero_identificacion }} </strong>
           <p class="ver-mas">{{ doctorExpandido === doctor._id ? 'Ocultar detalles' : 'Ver detalles' }}</p>
         </div>
     
     <button class="btn-eliminar" @click.stop="eliminardoctores(doctor._id)">
         Eliminar
       </button>
      </div>
   
       <div class="detalles-desplegables" v-if="doctorExpandido === doctor._id">
        <p><strong>Nombre:</strong>{{ doctor.nombre }} {{ doctor.apellido }} </p>
        <p><strong>Correo:</strong> {{ doctor.correo }}</p>
        <p><strong>Celular:</strong> {{doctor.celular }}</p>
        <p><strong>Cargo:</strong> {{doctor.cargo}}</p>
       </div>
       </li>
  </ul>
</div>

<hr class="separador">

  <div class="seccion-lista">
    <h3> Tus Pacientes Registrados</h3>

    <input class="busqueda" type="text" v-model="busquedapacientes" placeholder="Buscar paciente por número...">
    <br>

    <div class="controles-orden" v-if="pacientes.length > 0">
      <button class="btn-orden" :class="{ 'activo': ordenactualpacientes === 'antiguedad' }" @click="ordenactualpacientes = 'antiguedad'">Por Antigüedad</button>
      <button class="btn-orden" :class="{ 'activo': ordenactualpacientes === 'numero' }" @click="ordenactualpacientes = 'numero'">Por Número</button>
    </div>

    <div v-if="pacientes.length === 0" class="lista">
      <p>Aún no hay pacientes registrados.</p>
    </div> 

    <ul class="lista-items" v-else>
       <li v-for="paciente in pacientesfiltrados" 
       :key="paciente._id" 
       class="cajoncito">

       <div class="info-usuario" @click="iralpaciente(paciente._id)">
         <strong>{{ paciente.tipo_identificacion }} {{ paciente.numero_identificacion }} <small>({{ paciente.nombre }})</small></strong>
       </div>
       <button class="btn-eliminar" @click.stop="eliminarpaciente(paciente._id)">Eliminar</button>
      </li>
    </ul>
  </div>
 
<router-link to="regisinterview"><button class="boton2">Registrar</button></router-link>       
<br>    
<router-link to="/"><button class="boton3">Home</button></router-link>
</template>

<script>
import axios from 'axios';

export default {
  name: 'Perfilh',
  props: {
    msg: String
  },
  data(){
    return {
      mensaje :"Busque sus usuarios:",
      cambio : false,
      nivel : 0,
      doctores:[],
      busquedadoctores:'',
      ordenactual: 'antiguedad',
      doctorExpandido: null,

      pacientes: [],
      busquedapacientes: '',
      ordenactualpacientes: 'antiguedad'
    }
  },

  computed: {

    doctoresfiltrados() {
      let resultado = this.doctores;
      if (this.busquedadoctores.trim() !== '') {
        const terminobusqueda = this.busquedadoctores.trim().toLowerCase();
        resultado = resultado.filter(doc => String(doc.numero_identificacion).includes(terminobusqueda));
       }
       resultado = [...resultado];
       if (this.ordenactualdoctores === 'numero') {
        resultado.sort((a, b) => Number(a.numero_identificacion) - Number(b.numero_identificacion));
      }
      return resultado.slice(0, 5);
    },
    pacientesfiltrados() {
      let resultado = this.pacientes;
      if (this.busquedapacientes.trim() !== '') {
        const terminobusqueda = this.busquedapacientes.trim().toLowerCase();
        resultado = resultado.filter(pac => String(pac.numero_identificacion).includes(terminobusqueda));
       }
       resultado = [...resultado];
       if (this.ordenactualpacientes === 'numero') {
        resultado.sort((a, b) => Number(a.numero_identificacion) - Number(b.numero_identificacion));
      }
      return resultado.slice(0, 5);
      }
     },

  async mounted(){
      await this.cargardoctores();
      await this.cargarpacientes();
  },
   methods:{
    async cargardoctores(){
      const token = localStorage.getItem('token');

     try{
      const respuesta = await axios.get('http://10.187.253.225:3000/misdoctores',{
        headers:{
          'Authorization': token
        }
       });

       this.doctores = respuesta.data;

    }catch (error){
      if(error.respuesta && error.response.status === 401){
        alert("Tu sesion expiro");
        this.$router.push('/');
      } else {
        console.error("error al cargar doctores", error);
      }
    }
  },

  toggleDoctor(id_del_doctor) {
      if (this.doctorExpandido === id_del_doctor) {
        this.doctorExpandido = null; // Si ya estaba abierto, lo cierra
      } else {
        this.doctorExpandido = id_del_doctor; // Abre el doctor que clickeaste
      }
    },

  async eliminardoctores(id_del_doctor) {
    const confirmacion = confirm("¿Estás seguro de que deseas eliminar a este doctor?");
    if (!confirmacion) return;

    const token = localStorage.getItem('token');

    try {
    await axios.delete('http://10.187.253.225:3000/eliminar/' + id_del_doctor, {
      headers: {
       'Authorization': token
       }
});

      this.doctores = this.doctores.filter(doctor => doctor._id !== id_del_doctor);
      
      alert("Paciente eliminado exitosamente.");

    } catch (error) {
      console.error("Error al eliminar el doctor", error);
      alert("Hubo un error al intentar eliminar el doctor.");
    }
  },
  async cargarpacientes(){
      const token = localStorage.getItem('token');
      try {
        const respuesta = await axios.get('http://10.187.253.225:3000/mispacientes',{
          headers:{ 'Authorization': token }
        });
        this.pacientes = respuesta.data;
      } catch (error) {
        console.error("Error al cargar pacientes", error);
      }
    },
    mostraraldoctor(id_del_doctor){
    this.$router.push('/detalledoctor/'+id_del_doctor);
   },

    async eliminarpaciente(id_del_paciente) {
      const confirmacion = confirm("¿Estás seguro de que deseas eliminar a este paciente?");
      if (!confirmacion) return;
      const token = localStorage.getItem('token');

      try {
        await axios.delete('http://10.187.253.225:3000/eliminar/' + id_del_paciente, {
          headers: { 'Authorization': token }
        });
        this.pacientes = this.pacientes.filter(pac => pac._id !== id_del_paciente);
        alert("Paciente eliminado exitosamente.");
      } catch (error) {
        console.error("Error al eliminar el paciente", error);
        alert("Hubo un error al intentar eliminar el paciente.");
      }
    },

       iralpaciente(id_del_paciente){
    this.$router.push('/perfilpacview/'+id_del_paciente);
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
.seccion-lista {
  margin-bottom: 40px;
}

.separador {
  border: 0;
  height: 1px;
  background-image: linear-gradient(to right, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0));
  margin: 30px 0;
}

.busqueda {
  float: center;
  display: block;
  width: 100%;
  max-width: 600px;
  margin: 0 auto 20px auto; 
  padding: 15px 20px;
  font-size: 18px; 
  font-family: 'Times New Roman', Times, serif;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  box-sizing: border-box;
  transition: box-shadow 0.2s;
}

.busqueda:focus {
  outline: none;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
  border-color: #3cd9e7;
}

.controles-orden {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 20px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.btn-orden {
  font-family: 'Times New Roman', Times, serif;
  background-color: #eee;
  color: #333;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 8px 16px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-orden:hover {
  background-color: #ddd;
}

.btn-orden.activo {
  background-color: #3cd9e7;
  color: white;
  border-color: #165783;
  font-weight: bold;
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
.lista{
  font-family: 'Times New Roman', Times, serif;
  color: black;
  font-size: 30px;
}

.lista-items { 
  font-family: 'Times New Roman', 
  Times, serif; 
  list-style-type: none; 
  max-width: 600px; 
  margin: 20px auto; 
  padding: 0; 
  color: black; 
}

.cajoncito {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  
  
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px; 
  margin-bottom: 10px;
  padding: 15px 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.2s, 
  box-shadow 0.2s;
}

.cajoncito:hover {
  transform: translateY(-2px); 
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}
.cajoncito-cabecera { 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  width: 100%; 
}

.info-usuario {
  flex-grow: 1; 
  cursor: pointer; 
  text-align: left;
  font-size: 18px;
  color: #333;
}

.subtexto { 
  margin: 2px 0 0 0; 
  font-size: 14px; 
  color: #555; 
}
.ver-mas { margin: 5px 0 0 0; 
  font-size: 12px; 
  color: #165783; 
  font-weight: bold; 
}

.detalles-desplegables { 
  margin-top: 2px; 
  padding-top: 2px; 
  border-top: 1px dashed #ccc;
  text-align: left; 
  font-size: 16px; color: #333; 
  animation: fadeIn 0.3s ease-in-out; 

}

.detalles-desplegables p { 
  margin: 8px 0; 
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

.btn-eliminar {
  font-family: 'Times New Roman', Times, serif;
  background-color: #3cd9e7; 
  color: white;
  border: none;
  border-radius: 5px;
  padding: 8px 12px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-eliminar:hover {
  background-color: #165783; 
}

</style>
