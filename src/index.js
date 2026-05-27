const mainEl = document.querySelector("main");

mainEl.style.backgroundColor = "var(--main-bg)";

mainEl.innerHTML = "<h1>DOM Manipulation</h1>";

mainEl.classList.add("flex-ctr");

const topMenuEl = document.getElementById("top-menu");

topMenuEl.style.height = "100%";

topMenuEl.style.backgroundColor = "var(--top-menu-bg)";

topMenuEl.classList.add("flex-around");

const menuLinks = [
  { text: 'about', href: '/about' },
  {
    text: 'catalog', href: '#', subLinks: [
      { text: 'all', href: '/catalog/all' },
      { text: 'top selling', href: '/catalog/top' },
      { text: 'search', href: '/catalog/search' },
    ]
  },
  {
    text: 'orders', href: '#', subLinks: [
      { text: 'new', href: '/orders/new' },
      { text: 'pending', href: '/orders/pending' },
      { text: 'history', href: '/orders/history' },
    ]
  },
  {
    text: 'account', href: '#', subLinks: [
      { text: 'profile', href: '/account/profile' },
      { text: 'sign out', href: '/account/signout' },
    ]
  },
];

menuLinks.forEach(function (link) {
  const anchor = document.createElement("a");
  anchor.setAttribute("href", link.href);
  anchor.textContent = link.text;
  topMenuEl.appendChild(anchor);
});

//Part 1

const subMenuEl = document.getElementById("sub-menu");

subMenuEl.style.height = "100%";

subMenuEl.style.backgroundColor = "var(--sub-menu-bg)";

subMenuEl.classList.add("flex-around");

subMenuEl.style.position = "absolute";

subMenuEl.style.top = "0"

//Part 2

const topMenuLinks = topMenuEl.querySelectorAll('a') //makes nodelist of 'a' elements

console.log(topMenuLinks)

topMenuEl.addEventListener('click', function (e) {
  e.preventDefault();
  for (let i = 0; i <= topMenuLinks.length; i++) {
    if (e.target == topMenuLinks[i]) {
      if (topMenuLinks[i].classList != "active") {
        let classEl = document.getElementsByClassName('active')
        if (menuLinks[i].href == '#') {
          if (classEl.length == 0) {
            topMenuLinks[i].classList.add('active')
            subMenuEl.style.top = "100%"
            menuLinks[i].subLinks.forEach(function (link) {
              const anchor = document.createElement("a");
              anchor.setAttribute("href", link.href);
              anchor.textContent = link.text;
              subMenuEl.appendChild(anchor);
            });
          } else {
            while (subMenuEl.firstChild) {
              subMenuEl.removeChild(subMenuEl.lastChild);
            }
            classEl[0].classList.remove('active')
            topMenuLinks[i].classList.add('active')
            subMenuEl.style.top = "100%"
            menuLinks[i].subLinks.forEach(function (link) {
              const anchor = document.createElement("a");
              anchor.setAttribute("href", link.href);
              anchor.textContent = link.text;
              subMenuEl.appendChild(anchor);
            });
          }
        } else {
          subMenuEl.style.top = "0"
        }
      } else {
        topMenuLinks[i].classList.remove('active');
        subMenuEl.style.top = "0"
        while (subMenuEl.firstChild) {
          subMenuEl.removeChild(subMenuEl.lastChild);
        }
      }
      break;
    } else if (i == topMenuLinks.length && e.target != topMenuLinks[i]) {
      return;
    }

  }
})

