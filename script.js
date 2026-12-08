// your JS code here. If required.
document.addEventListener("DOMContentLoaded", () => {
    // 1. Page Load par cookies check karein aur apply karein
    const savedFontSize = getCookie("fontSize");
    const savedFontColor = getCookie("fontColor");
    const root = document.documentElement;

    if (savedFontSize) {
        root.style.setProperty('--font-size', savedFontSize + 'px'); // px add kiya
        document.getElementById('fontsize').value = savedFontSize;
    }
    if (savedFontColor) {
        root.style.setProperty('--font-color', savedFontColor);
        document.getElementById('fontcolor').value = savedFontColor;
    }

    // 2. Button click event handle karein
    document.getElementById("set-preference").addEventListener("click", () => {
        const selectedSize = document.getElementById("fontsize").value;
        const selectedColor = document.getElementById("fontcolor").value;

        // Cookies mein save karein (30 days ke liye)
        setCookie("fontSize", selectedSize, 30);
        setCookie("fontColor", selectedColor, 30);

        // Turant apply karein
        root.style.setProperty('--font-size', selectedSize + 'px'); // px add kiya
        root.style.setProperty('--font-color', selectedColor);
    });
});

// Helper function: Cookie set karne ke liye
function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

// Helper function: Cookie get karne ke liye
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