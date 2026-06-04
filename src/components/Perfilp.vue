<template>
  <div class="Perfilp">
  <hr>
    <h1><i>{{ msg }}</i></h1>
  </div>


<div class="tarjeta-info" v-if="paciente">
      <h2>Datos Personales</h2>
      <p><strong>Paciente:</strong> {{ paciente.nombre }} {{ paciente.apellido }}</p>
      <p><strong>Identificación:</strong> {{ paciente.tipo_identificacion }} {{ paciente.numero_identificacion }}</p>
      <p><strong>Edad:</strong> {{ paciente.edad }} años | <strong>Género:</strong> {{ paciente.sexo }}</p>
    </div>
    <h2><i>{{ mensaje }}</i></h2>

    <div class="contenedor-grafica">
      <h2>Electrocardiograma (Voltaje vs Tiempo)</h2>
      <Line v-if="chartData.labels.length > 0" :data="chartData" :options="chartOptions" :key="componentKey" />
      <p v-else>Esperando datos  del ECG...</p>
    </div>
<br>    
  <router-link to="/"><button class="boton3">Home</button></router-link>
</template>

<script>
import axios from 'axios';
import { Line } from 'vue-chartjs';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default { 
  name: 'Perfilp',
  components: { Line },
  props: {
    msg: String
  },
  
  data(){ 
    return { 
      paciente: null,
      mensaje :"Mire su grafica:",
      cambio : false,
      nivel : 0,
      miintervalo: null,
      componentKey: 0,
      chartData: {
        labels: [], 
        datasets: [
          {
            label: 'Voltaje (V)',
            backgroundColor: '#e74c3c', 
            borderColor: '#e74c3c',    
            data: [],
            tension: 0.2,
            pointRadius:0,
            pointHoverRadius:0,
            borderWidth: 1.5
          }
        ]
      }, 

      chartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        elements:{
          line:{
            boderCapStyle: 'round'
          }
        },
        scales: {
            x: { title: { display: true, text: 'Tiempo' },
            ticks:{maxTicksLimit:10}
          },
            
            y: { title: { display: true, text: 'Voltios (V)' } }
        }
      }
      
    };
  }, 

  async mounted() {
    await this.cargarDatosPaciente();
    await this.cargarGraficaECG();
     this.miintervalo=setInterval(async()=>{
       await this.cargarGraficaECG();
     }, 100);
  },
    beforeUnmount(){
      if (this.miintervalo){
        clearInterval(this.miintervalo);
      }
    },
     
  methods: {
    async cargarDatosPaciente() {
      try {
        const token = localStorage.getItem('token');
        const idEnUrl = this.$route.params.id; 

        const url = idEnUrl 
          ? 'http://10.187.253.225:3000/paciente/'+idEnUrl
          : 'http://10.187.253.225:3000/mi-perfil/';

        const respuesta = await axios.get(url, { headers: { 'Authorization': token } });
        this.paciente = respuesta.data;

      } catch (error) {
        console.error("Error al cargar paciente:", error);
      }
    },

    async cargarGraficaECG() {
       try {
        const token = localStorage.getItem('token');
        const idEnUrl = this.$route.params.id;

        const url = idEnUrl 
          ? 'http://10.187.253.225:3000/grafica/'+idEnUrl
          : 'http://10.187.253.225:3000/mi-grafica/';

        const respuesta = await axios.get(url, { headers: { 'Authorization': token } });

        this.chartData.labels = respuesta.data.tiempos;
        this.chartData.datasets[0].data = respuesta.data.voltajes;

        this.componentKey++;

      } catch (error) {
        console.error("Error al cargar la gráfica:", error);
      }
    }
  }
 } ;

</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->

<style scoped>


h1{
  font-size: 40px;
  color: rgb(0, 0, 0);
}

h2{
  font-family:'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
  text-align:center;
  font-size: 22px;
  color: rgba(0, 0, 0, 0.774);
}
h3{
  font-family:'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
  text-align:center;
  font-size: 20px;
  color: rgba(0, 0, 0, 0.814);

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
  color: rgb(0, 0, 0);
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

.boton2:hover,
.boton3:hover{
  background-color: #2c3e50;
  transition: 0.3s;
}

.tarjeta-info{
  width: 90%;
  max-width: 850px;
  margin: 25px auto;
  padding: 25px;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.12);
  border: 1px solid #e0e0e0;
  text-align: left;
  font-family: 'Times New Roman', Times, serif;
  color: black;
}
.tarjeta-info h2{
  text-align: center;
  color: #2c3e50;
  margin-bottom: 20px;
}

.tarjeta-info p{
  font-size: 17px;
  margin: 10px 0;
  line-height: 1.6;
}

.contenedor-grafica{
  width: 90%;
  max-width: 1000px;
  margin: 25px auto;
  padding: 25px;
  background-color: #f8fafc;
  border-radius: 12px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.12);
  border: 1px solid #e0e0e0;
}

.contenedor-grafica h2{
  text-align: center;
  color: #2c3e50;
  margin-bottom: 20px;
}

.contenedor-grafica p{
  text-align: center;
  color: #555;
  font-size: 16px;
}


.contenedor-grafica canvas{
  width: 100% !important;
  height: 450px !important;
}
</style>
