// your JS code here. If required.
document.addEventListener("DOMContentLoaded", () => {
    const savedFontSize = getCookie("fontsize"); 
    const savedFontColor = getCookie("fontColor");
    const root = document.documentElement;

    // Apply Font Size on Load
    if (savedFontSize) {
        root.style.setProperty('--font-size', savedFontSize + 'px'); 
        document.getElementById('fontsize').value = savedFontSize; 
    }
    // Apply Font Color on Load
    if (savedFontColor) {
        root.style.setProperty('--font-color', savedFontColor);
        document.getElementById('fontColor').value = savedFontColor; 
    }

    // Form Submit Event (Button click ki jagah submit event use karein)
    document.getElementById("preference-form").addEventListener("submit", (e) => {
        e.preventDefault(); // Page reload hone se rokne ke liye

        const selectedSize = document.getElementById("fontsize").value; 
        const selectedColor = document.getElementById("fontColor").value; 

        setCookie("fontsize", selectedSize, 30); 
        setCookie("fontColor", selectedColor, 30);

        root.style.setProperty('--font-size', selectedSize + 'px');
        root.style.setProperty('--font-color', selectedColor);
    });
});

// Cookie Helper Functions
function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}