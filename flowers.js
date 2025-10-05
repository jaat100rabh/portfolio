// Fade-in loader for the flowers background and remove class after delay
(function(){
  function start() {
    document.body.classList.remove('flowers-not-loaded');
    document.body.classList.add('flowers-loaded');
  }
  if (document.readyState === 'complete') {
    setTimeout(start, 600);
  } else {
    window.addEventListener('load', function(){ setTimeout(start, 600); });
  }
})();
