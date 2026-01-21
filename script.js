//animate progress bars
document.addEventListener("DOMContentLoaded", function()  {
    const bars = document.querySelectorAll('.progress-bar');
    bars.forEach(function (bar)  {
        const width = bar.getAttribute('data-width');
        bar.style.width = width;
       // setTimeout(() => {bar.computedStyleMap.width;},500);
    });
});

