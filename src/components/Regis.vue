<template>
  <div class="regis">
  <hr>
    <h1><i>{{ msg }}</i></h1>
  </div>
  <div>
   <h2><i>{{ mensaje }}</i></h2>
  </div>
    <div>    
<form class="Registro"><b> 
    <label>Identificacion</label><br>
    <select class="selector">
    <option value="CC">CC</option>
    <option value="TI">TI</option>
    </select>
    <input class="cajon" type="text"/>
    <br/>
    <label>Nombres</label><br>
    <input class="cajon" type="text"/>
    <br/>
    <label>Apellidos</label><br>
    <input class="cajon" type="text"/>
    <br/>
    <label>Edad</label><br>
    <input class="cajon" type="text"/>
    <br/>
    <label>Numero de celular</label><br>
    <input class="cajon" type="number"/>
    <br/>
    <label>Correo</label><br>
    <input class="cajon" type="email"/>
    <br/>
    <label>Contraseña</label><br>
    <input class="cajon" type="password"/>
    <br/>
    <label>Repita la contraseña</label><br>
    <input class="cajon" type="password"/>
    <br/>
    <label>Codigo de registro</label><br>
    <input class="cajon" type="text"/>
    <br/>
    <select class="selector">
    <option value="masculinp">Masculino</option>
    <option value="femenino">Femenino</option>
    </select>
    <br/>
    <select class="selector">
    <option value="pasciente">Pasciente</option>
    <option value="doctor">Doctor</option>
     <option value="hospital">Hospital</option>
    </select></b>
</form>
    <input class="boton2" type="submit" value="Enviar"/>
<br>
    <h3>¿Ya te registraste?</h3>
    <router-link to="/aboutview"><button class="boton1">Iniciar Sesion</button></router-link>
<br>    
    <router-link to="/"><button class="boton3">Home</button></router-link>

</div>
</template>

<script>
export default {
  name: 'Regis',
  props: {
    msg: String
  },
  data(){
    return {
      mensaje :"Diligencia tus datos:",
      cambio : false,
      nivel : 0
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

.Registro{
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
