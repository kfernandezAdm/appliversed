(function () {
    console.log('Running index.js');
    const img_banner = document.querySelector('.img_banner');
    
    if (img_banner && window.screen.width < 720) {
        img_banner.style.display = 'none';
    }
})()
        