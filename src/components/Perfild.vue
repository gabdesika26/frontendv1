<template>
  <div class="Perfild">
  <hr>
    <h1><i>{{ msg }}</i></h1>
  </div>
  <div>
   <h2><i>{{ mensaje }}</i></h2>
  </div>
   <input class="busqueda" type="text" v-model="busqueda" placeholder="Buscar...">
   <br>

  <div class="controles-orden" v-if="pacientes.length > 0">
    <button 
      class="btn-orden" 
      :class="{ 'activo': ordenActual === 'antiguedad' }" 
      @click="ordenActual = 'antiguedad'">
      Por Antigüedad
    </button>
    <button 
      class="btn-orden" 
      :class="{ 'activo': ordenActual === 'numero' }" 
      @click="ordenActual = 'numero'">
      Por Número
    </button>
  </div>

  <div v-if="pacientes.length ===0" class="lista">
    <p>Aun no hay pacientes.</p>
  </div> 

  <ul class="lista-pacientes" v-else>
     <li
      v-for="paciente in pacientesFiltrados"
      :key="paciente._id"
      class="cajoncito">

     <div class="info-paciente" @click="iralpaciente(paciente._id)">  
     <strong>{{ paciente.tipo_identificacion }}{{ paciente.tipo_identificacion}}{{ paciente.numero_identificacion }}<small>({{ paciente.nombre }})</small></strong>
     </div>
     <button class="btn-eliminar" @click.stop="eliminarPaciente(paciente._id)">
         Eliminar
       </button>
    </li>
  </ul>
 
<router-link to="regisinterview"><button class="boton2">Registrar pacientes</button></router-link>       
<br>    
<router-link to="/"><button class="boton3">Home</button></router-link>
</template>

<script>
import axios from 'axios';

export default {
  name: 'Perfild',
  props: {
    msg: String
  },
  data(){
    return {
      mensaje :"Busque sus pacientes:",
      cambio : false,
      nivel : 0,
      pacientes:[],
      busqueda:'',
      ordenActual: 'antiguedad'
    }
  },

  computed: {
    pacientesFiltrados() {

      let resultado = this.pacientes;
     
      if (this.busqueda.trim() !== '') {
        const terminoBusqueda = this.busqueda.trim().toLowerCase();
        resultado = resultado.filter(paciente => {
          return String(paciente.numero_identificacion).includes(terminoBusqueda);
        });
       }

       resultado = [...resultado];
      
       if (this.ordenActual === 'numero') {

        resultado.sort((a, b) => Number(a.numero_identificacion) - Number(b.numero_identificacion));
      } else if (this.ordenActual === 'antiguedad') {}
      
      resultado = resultado.slice(0, 5);

      return resultado;
    }
  },

  async mounted(){
      await this.cargarpacientes();
  },
   methods:{
    async cargarpacientes(){
      const token = localStorage.getItem('token');

     try{
      const respuesta = await axios.get('http://10.187.253.225:3000/mispacientes',{
        headers:{
          'Authorization': token
        }
       });

       this.pacientes = respuesta.data;

    }catch (error){
      if(error.respuesta && error.response.status === 401){
        alert("Tu sesion expiro");
        this.$router.push('/');
      } else {
        console.error("error al cargar pacientes", error);
      }
    }
  },

  async eliminarPaciente(id_del_paciente) {
    const confirmacion = confirm("¿Estás seguro de que deseas eliminar a este paciente?");
    if (!confirmacion) return;

    const token = localStorage.getItem('token');

    try {
    await axios.delete('http://10.187.253.225:3000/eliminar/' + id_del_paciente, {
      headers: {
       'Authorization': token
       }
});

      this.pacientes = this.pacientes.filter(paciente => paciente._id !== id_del_paciente);
      
      alert("Paciente eliminado exitosamente.");

    } catch (error) {
      console.error("Error al eliminar paciente", error);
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
.busqueda {
  float: center;
  display: block;
  width: 100%;
  max-width: 600px;
  margin: 0 auto 20px auto; /* Centrado igual que la lista */
  padding: 15px 20px;
  font-size: 18px; 
  font-family: 'Times New Roman', Times, serif;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px; /* Bordes redondeados como el cajoncito */
  box-shadow: 0 2px 4px rgba(0,0,0,0.1); /* Sombra igual al cajoncito */
  box-sizing: border-box;
  transition: box-shadow 0.2s;
}

.busqueda:focus {
  outline: none;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2); /* Sombra más fuerte al hacer clic */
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

/* Clase dinámica para cuando el botón está seleccionado */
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
.lista-pacientes {
  font-family: 'Times New Roman', Times, serif;
  list-style-type: none; 
  max-width: 600px; 
  margin: 20px auto;
}
.cajoncito {
  display: flex; /* Para poner la info a la izquierda y el botón a la derecha */
  justify-content: space-between;
  align-items: center;
  
  
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px; /* Bordes redondeados */
  margin-bottom: 10px;
  padding: 15px 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.cajoncito:hover {
  transform: translateY(-2px); /* Se levanta un poquito al pasar el mouse */
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

.info-paciente {
  flex-grow: 1; /* Ocupa todo el espacio izquierdo posible */
  cursor: pointer; /* Cambia el mouse a una manito */
  text-align: left;
  font-size: 18px;
  color: #333;
}

.info-paciente small {
  color: #666;
  font-size: 14px;
}

.btn-eliminar {
  font-family: 'Times New Roman', Times, serif;
  background-color: #3cd9e7; /* Rojo de peligro */
  color: white;
  border: none;
  border-radius: 5px;
  padding: 8px 12px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-eliminar:hover {
  background-color: #165783; /* Rojo más oscuro al pasar el mouse */
}

</style>
