// login
document.addEventListener('DOMContentLoaded', function () {
  console.log('DOM completamente cargado y analizado');
  const botonLogin = document.getElementById('btnLogin');
  botonLogin.addEventListener('click', function (event) {
    console.log('Botón de inicio de sesión presionado');

    event.preventDefault();

    // Validar campos
    const usuario = document.getElementById('username').value;
    const contrasena = document.getElementById('password').value;

    if (usuario === '' || contrasena === '') {
      alert('Por favor, complete todos los campos.');
      return;
    }

    // Simular un inicio de sesión exitoso
    alert('Inicio de sesión exitoso');

  });
});