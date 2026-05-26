
const API_URL = 'https://jsonplaceholder.typicode.com/users';
const btnCargar = document.getElementById('btnCargar');
const gridUsuarios = document.getElementById('gridUsuarios');
const loader = document.getElementById('loader');


async function obtenerUsuariosAPI() {
  
    loader.classList.remove('loader-hidden');
    gridUsuarios.innerHTML = '';

    try {
      
        const respuesta = await fetch(API_URL);

     
        if (!respuesta.ok) {
            throw new Error(`Error en el servidor HTTP: Estado ${respuesta.status}`);
        }

       
        const listaUsuarios = await respuesta.json();

      
        renderizarTarjetasUsuarios(listaUsuarios);

    } catch (error) {
       
        console.error("Excepción detectada al procesar fetch:", error);
        gridUsuarios.innerHTML = `
            <div class="welcome-message" style="color: #ef4444; font-weight: bold;">
                ⚠️ No se pudo sincronizar la información. Verifique su conexión de red o intente más tarde.
            </div>`;
    } finally {
      
        loader.classList.add('loader-hidden');
    }
}

/**
 * Procesa el arreglo de objetos JSON y realiza la manipulación del DOM
 * @param {Array} usuarios - Arreglo con las estructuras de datos mapeadas
 */
function renderizarTarjetasUsuarios(usuarios) {

    gridUsuarios.innerHTML = '';

   
    if (usuarios.length === 0) {
        gridUsuarios.innerHTML = '<div class="welcome-message">No se encontraron registros de usuarios disponibles.</div>';
        return;
    }

    
    usuarios.forEach(usuario => {
      
        const tarjeta = document.createElement('article');
        tarjeta.className = 'user-card';

        
        tarjeta.innerHTML = `
            <div class="user-info-header">
                <h3>${usuario.name}</h3>
                <span class="user-username">@${usuario.username}</span>
            </div>
            <div class="user-body">
                <p><strong>Correo:</strong> ${usuario.email}</p>
                <p><strong>Ciudad:</strong> ${usuario.address.city}</p>
                <p><strong>Web:</strong> <span style="color: #c5a059;">${usuario.website}</span></p>
            </div>
        `;

      
        gridUsuarios.appendChild(tarjeta);
    });
}


btnCargar.addEventListener('click', obtenerUsuariosAPI);