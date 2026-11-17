/* Shared completion screen. No network or external dependencies. */
(function () {
  'use strict';
  let activeScreen = null;
  window.GAME_COMMON = {
    showEndScreen: function (correct, wrong, seconds, gameId, onRestart) {
      if (activeScreen) return;
      const game = document.querySelector('.game');
      if (!game) throw new Error('Game container .game is missing');
      const count = value => Number.isFinite(Number(value)) ? Math.max(0, Math.floor(Number(value))) : 0;
      correct = count(correct); wrong = count(wrong); seconds = count(seconds);
      if (!document.getElementById('gc-styles')) {
        const style = document.createElement('style');
        style.id = 'gc-styles';
        style.textContent = `
          .gc-end { color:#1f4e79; text-align:center; padding:clamp(16px,4vw,40px); background:#fff; border-radius:20px; width:100%; max-width:800px; box-shadow:0 20px 60px #0005; }
          .gc-end h2 { font-size:clamp(28px,5vw,42px); margin:12px 0; }
          .gc-icon { font-size:64px; }
          .gc-note { color:#43576a; font-size:22px; margin:12px 0 24px; }
          .gc-stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:16px; margin:24px 0; }
          .gc-stat { background:#eef5fb; border-radius:16px; padding:20px 12px; }
          .gc-stat strong { display:block; font-size:32px; margin-bottom:8px; }
          .gc-stat span { font-size:20px; }
          .gc-restart { min-height:64px; padding:16px 30px; border:0; border-radius:14px; background:#1f4e79; color:white; font-size:26px; font-weight:bold; cursor:pointer; }
          .gc-restart:hover { background:#163b5d; }
          .gc-restart:focus-visible { outline:4px solid #ed7d31; outline-offset:5px; }
        `;
        document.head.appendChild(style);
      }
      const screen = document.createElement('section');
      screen.className = 'gc-end';
      screen.dataset.gameId = gameId;
      screen.setAttribute('aria-labelledby', 'gc-title');
      screen.innerHTML = '<div class="gc-icon" aria-hidden="true">🎉</div><h2 id="gc-title">Игра завершена!</h2><p class="gc-note"></p><div class="gc-stats"></div><button type="button" class="gc-restart">Играть снова</button>';
      screen.querySelector('.gc-note').textContent = wrong === 0 ? 'Отличная работа! Все ответы верные!' : 'Хорошая работа! Попробуй ещё раз и улучши результат.';
      const stats = screen.querySelector('.gc-stats');
      [['Правильно', correct + ' из ' + (correct + wrong)], ['Ошибки', wrong], ['Время', Math.floor(seconds / 60) + ' мин ' + String(seconds % 60).padStart(2, '0') + ' с']].forEach(([label, value]) => {
        const box = document.createElement('div'); box.className = 'gc-stat';
        const number = document.createElement('strong'); number.textContent = value;
        const name = document.createElement('span'); name.textContent = label;
        box.append(number, name); stats.appendChild(box);
      });
      const previousDisplay = game.style.display;
      const progress = game.querySelector('#progress');
      if (progress) progress.style.width = '100%';
      game.style.display = 'none';
      game.after(screen);
      activeScreen = screen;
      const restart = screen.querySelector('button');
      restart.addEventListener('click', function () {
        restart.disabled = true;
        screen.remove(); activeScreen = null;
        game.style.display = previousDisplay;
        onRestart();
        const firstControl = game.querySelector('button:not(:disabled)');
        if (firstControl) firstControl.focus();
      }, { once: true });
      restart.focus();
    }
  };
}());
