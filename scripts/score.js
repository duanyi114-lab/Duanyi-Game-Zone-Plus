function openGame(name) {
  window.location.href = name + "/index.html";
}

const games = ['2048', 'snake', 'mole'];
games.forEach(g => {
  const score = localStorage.getItem('score-' + g) || 0;
  const el = document.getElementById('score-' + g);
  if (el) el.textContent = '最高分：' + score;
});
