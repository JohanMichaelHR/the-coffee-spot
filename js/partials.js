const btnToggle = document.querySelector('.btn-toggle');
const menuResponsive = document.querySelector('.menu-responsive');
const navLinks = document.querySelectorAll('.menu-responsive');
const icon = btnToggle ? btnToggle.querySelector('i') : null;
const header = document.querySelector('.site-header');

if (btnToggle && menuResponsive){
    btnToggle.addEventListener('click', () => {  
        menuResponsive.classList.toggle('show');

    // Toggle icon
    if(icon){
        if(menuResponsive.classList.contains('show')){
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');

            const headerHeight = header.offsetHeight;
            menuResponsive.style.top = `${headerHeight}px`; 
            menuResponsive.style.height = `calc(100dvh - ${headerHeight}px)`;
        }else{
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');

            menuResponsive.style.height = 0;
        }
      }

      //close menu when clicking a link
      navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuResponsive.classList.remove('show');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }

                menuResponsive.style.height = 0;
            });
        });
    });
}