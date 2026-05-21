const themeToggle =
document.getElementById('themeToggle');

const rootElement =
document.documentElement;

const themeMap = {

  light:'Dark',
  dark:'Light'
};

function setTheme(theme){

  rootElement.setAttribute(
    'data-theme',
    theme
  );

  themeToggle.textContent =
    themeMap[theme];

  localStorage.setItem(
    'portfolio-theme',
    theme
  );
}

const savedTheme =
localStorage.getItem(
  'portfolio-theme'
);

const prefersDark =
window.matchMedia(
  '(prefers-color-scheme: dark)'
).matches;

if(savedTheme){

  setTheme(savedTheme);

}else{

  setTheme(
    prefersDark ? 'dark' : 'light'
  );
}

/* THEME TOGGLE */

themeToggle.addEventListener(
  'click',
  () => {

    const currentTheme =
    rootElement.getAttribute(
      'data-theme'
    );

    const nextTheme =
    currentTheme === 'dark'
    ? 'light'
    : 'dark';

    setTheme(nextTheme);
  }
);

/* SCROLL REVEAL */

const sections =
document.querySelectorAll('section');

window.addEventListener(
  'scroll',
  () => {

    sections.forEach(section => {

      const top =
      section.getBoundingClientRect().top;

      if(top < window.innerHeight - 100){

        section.classList.add('show');
      }
    });
  }
);

/* SHOW ON LOAD */

sections.forEach(section => {

  section.classList.add('show');
});