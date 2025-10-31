
document.addEventListener('DOMContentLoaded', () => {
    

    const mobileMenu = document.querySelector('.mobile-menu');
    const menuList = document.querySelector('.menu');

    if (mobileMenu && menuList) {
        
        mobileMenu.addEventListener('click', () => {
            
            
            const isActive = menuList.classList.toggle('active'); 

            mobileMenu.classList.toggle('open');
            
           
            menuList.querySelectorAll('li').forEach((link, index) => {
                
                if (isActive) {
                   
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index * 0.1 + 0.3}s`;
                } else {
                   
                    link.style.animation = "";
                }
            });
        });
    } else {
        console.error("Erro: Elementos '.mobile-menu' ou '.menu' não encontrados no HTML.");
    }



   
    let slideIndex = 0;
    const slidesContainer = document.querySelector('.slides');
    const dots = document.querySelectorAll('.dot');
    
    
    if (slidesContainer && dots.length > 0) {
        
        const totalSlides = document.querySelectorAll('.slide').length;

        
        function moveSlide(n) {
            slideIndex += n;
            showSlides();
        }

        
        function currentSlide(n) {
            slideIndex = n;
            showSlides();
        }

       
        function showSlides() {
         
            if (slideIndex >= totalSlides) {
                slideIndex = 0;
            } 
            if (slideIndex < 0) {
                slideIndex = totalSlides - 1;
            }
            
         
            const offset = -slideIndex * 100;
            slidesContainer.style.transform = `translateX(${offset}%)`;
            
            
            dots.forEach((dot, index) => {
                dot.classList.remove('ativo');
                if (index === slideIndex) {
                    dot.classList.add('ativo');
                }
            });
        }

        
        const nextButton = document.querySelector('.next');
        const prevButton = document.querySelector('.prev');
        
        if (nextButton && prevButton) {
            nextButton.addEventListener('click', () => {
                moveSlide(1);
            });

            prevButton.addEventListener('click', () => {
                moveSlide(-1);
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide(index);
            });
        });

        
        showSlides();
    }
    
});