<template>
<appl>
  <img class="logotipo" src="../src/assets/logoelec.jpeg" alt="logo">
</appl>
  <nav style="background-color: black;">
    <router-link to="/">Home</router-link>   |
    <div class="dropdown">
      <a href="#" class="dropbtn">Adquirir servicios</a>
      <div class="dropdown-content">
        <router-link to="/aboutview"><button onclick="location.href='#'">Iniciar Sesion</button></router-link>
        <router-link to="/regisview"><button onclick="location.href='#'">Registrarse</button></router-link>
      </div> 
    </div> |
    <router-link to="/contactview">contactanos</router-link>   |
    <input class="busqueda" type="text" id="busquedaInput" placeholder="Buscar...">
    <button class="botonBuscar"><img class="lupa" src="../src/assets/lupe.jpg" alt="lupa"></button>

  </nav>
  <router-view/>
</template>
<style>

#app {
  background-color: aliceblue;
  font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color:#ffffff;
}

.dropdown {
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  background-color: #f9f9f9;
  min-width: 250px;
  padding-top: 5px;
  border-color: black;
  border-style:groove;
}

.dropdown-content button {
  font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
  font-size: 18px;
  color: black;
  padding: 12px 16px;
  width: 100%;
  border: none;
  background: none;
  text-align: left;
  cursor: pointer;
}

.dropdown-content button:hover {
  background-color: #94c7dc;
  border-color: black;
  border-style: groove;
}

.dropdown:hover .dropdown-content {
  display: block;
}
.logotipo{
   height: 160px; 
   float: left; 
   padding: 12px; 
   padding-left: 50px;
}

.botonBuscar{
  background-color: rgb(0, 0, 0);
  padding-top: 5px;
  width : 50px;
  height : 40%;
  margin : 0px;

}
.busqueda{
  font-size: 25px; 
  font-family: 'Times New Roman', Times, serif;
}
.lupa{
  height: 35px;
}

nav {
  text-align: justify;
  padding-top: 70px;
  padding-left: 280px;
  padding-bottom: 70px;
  font-size: 30px;
}
nav a {
  font-weight: bold;
  color: #ffffff;
}

nav a.router-link-exact-active {
  color: #888888;
}
</style>
