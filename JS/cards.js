const libros = document.querySelectorAll('.libro');

 
libros.forEach(libro => {

  if (libro.querySelector('.ver-mas'));
  const boton = document.createElement('button');
  boton.textContent = 'Ver más';
  boton.className = 'ver-mas';
  libro.appendChild(boton);

});

libros.forEach((libro, cards) =>  {
  libro.addEventListener('click', () => {
    window.open(window.links[cards],'_blank');
  });
});

 
 