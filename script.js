document.addEventListener('DOMContentLoaded', function() {
  const letterImage = document.querySelector('.letter-image');
  const letterModal = document.getElementById('letterModal');
  const closeBtn = document.querySelector('.close');
  const musicControl = document.getElementById('music-control');
  const backgroundMusic = document.getElementById('background-music');
  let isPlaying = false;

  // Corazones flotantes
  function createHearts() {
    const heartsContainer = document.querySelector('.hearts-background');
    const heartSymbols = ['❤', '💕', '💖', '💗', '💘', '💓', '💞'];
    
    for (let i = 0; i < 25; i++) {
      const heart = document.createElement('div');
      heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
      heart.style.position = 'absolute';
      heart.style.color = 'rgba(156, 70, 104, 0.2)';
      heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
      heart.style.left = (Math.random() * 100) + 'vw';
      heart.style.animation = 'fall ' + (Math.random() * 10 + 5) + 's linear infinite';
      heart.style.animationDelay = (Math.random() * 5) + 's';
      heartsContainer.appendChild(heart);
    }
  }

  // Control de música
  musicControl.addEventListener('click', function() {
    if (isPlaying) {
      backgroundMusic.pause();
      musicControl.classList.add('paused');
    } else {
      backgroundMusic.play().catch(error => {
        console.log('La reproducción automática fue prevenida:', error);
        // Si la reproducción automática falla, pedir interacción del usuario
        musicControl.classList.add('paused');
      });
      musicControl.classList.remove('paused');
    }
    isPlaying = !isPlaying;
  });

  // Abrir carta al hacer clic en la imagen
  letterImage.addEventListener('click', function() {
    letterModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Reproducir música cuando se abre la carta
    if (!isPlaying) {
      backgroundMusic.play().catch(error => {
        console.log('La reproducción automática fue prevenida:', error);
        // Si falla, cambiar el estado del botón
        musicControl.classList.add('paused');
      });
      isPlaying = true;
      musicControl.classList.remove('paused');
    }
    
    // Sonido de papel
    const paperSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-page-of-paper-flipping-2401.mp3');
    paperSound.volume = 0.3;
    paperSound.play();
  });

  // Cerrar carta
  closeBtn.addEventListener('click', function() {
    letterModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    // La música sigue reproduciéndose después de cerrar la carta
  });

  // Cerrar al hacer clic fuera
  window.addEventListener('click', function(event) {
    if (event.target == letterModal) {
      letterModal.style.display = 'none';
      document.body.style.overflow = 'auto';
      // La música sigue reproduciéndose después de cerrar la carta
    }
  });

  // Animaciones en scroll
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.2 });
  
  document.querySelectorAll('.section').forEach(function(section) {
    section.style.opacity = 0;
    section.style.transform = 'translateY(25px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });

  // Título máquina de escribir
  const title = document.querySelector('h1');
  const text = title.textContent;
  title.textContent = '';
  let i = 0;
  
  (function typeWriter() {
    if (i < text.length) {
      title.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 120);
    }
  })();

  // Inicializar corazones
  createHearts();
});

// Animación CSS dinámica
const style = document.createElement('style');
style.innerHTML = '@keyframes fall { 0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(360deg); opacity: 0; } }';
document.head.appendChild(style);