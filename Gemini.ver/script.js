const slider = document.getElementById('newsSlider');

slider.addEventListener('wheel', (evt) => {
    // Prevent the default vertical page scroll
    evt.preventDefault();
    
    // Smoothly scroll horizontally based on vertical wheel movement
    slider.scrollBy({
        left: evt.deltaY * 2.5, // Multiply for scrolling speed adjustment
        behavior: 'smooth'
    });
});