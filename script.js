// IBM Carbon Design System Color Palette - Organized by color family
const ibmColors = {
    blue: [
        { name: 'Blue 10', hex: '#edf5ff' },
        { name: 'Blue 20', hex: '#d0e2ff' },
        { name: 'Blue 30', hex: '#a6c8ff' },
        { name: 'Blue 40', hex: '#78a9ff' },
        { name: 'Blue 50', hex: '#4589ff' },
        { name: 'Blue 60', hex: '#0f62fe' },
        { name: 'Blue 70', hex: '#0353e9' },
        { name: 'Blue 80', hex: '#002d9c' },
        { name: 'Blue 90', hex: '#001d6c' },
        { name: 'Blue 100', hex: '#001141' }
    ],
    gray: [
        { name: 'Gray 10', hex: '#f4f4f4' },
        { name: 'Gray 20', hex: '#e0e0e0' },
        { name: 'Gray 30', hex: '#c6c6c6' },
        { name: 'Gray 40', hex: '#a8a8a8' },
        { name: 'Gray 50', hex: '#8d8d8d' },
        { name: 'Gray 60', hex: '#6f6f6f' },
        { name: 'Gray 70', hex: '#525252' },
        { name: 'Gray 80', hex: '#393939' },
        { name: 'Gray 90', hex: '#262626' },
        { name: 'Gray 100', hex: '#161616' }
    ],
    red: [
        { name: 'Red 10', hex: '#fff1f1' },
        { name: 'Red 20', hex: '#ffd7d9' },
        { name: 'Red 30', hex: '#ffb3b8' },
        { name: 'Red 40', hex: '#ff8389' },
        { name: 'Red 50', hex: '#fa4d56' },
        { name: 'Red 60', hex: '#da1e28' },
        { name: 'Red 70', hex: '#a2191f' },
        { name: 'Red 80', hex: '#750e13' },
        { name: 'Red 90', hex: '#520408' },
        { name: 'Red 100', hex: '#2d0709' }
    ],
    orange: [
        { name: 'Orange 10', hex: '#fff2e8' },
        { name: 'Orange 20', hex: '#ffd9be' },
        { name: 'Orange 30', hex: '#ffb784' },
        { name: 'Orange 40', hex: '#ff832b' },
        { name: 'Orange 50', hex: '#eb6200' },
        { name: 'Orange 60', hex: '#ba4e00' },
        { name: 'Orange 70', hex: '#8a3800' },
        { name: 'Orange 80', hex: '#5e2900' },
        { name: 'Orange 90', hex: '#3e1a00' },
        { name: 'Orange 100', hex: '#231000' }
    ],
    yellow: [
        { name: 'Yellow 10', hex: '#fcf4d6' },
        { name: 'Yellow 20', hex: '#fddc69' },
        { name: 'Yellow 30', hex: '#f1c21b' },
        { name: 'Yellow 40', hex: '#d2a106' },
        { name: 'Yellow 50', hex: '#b28600' },
        { name: 'Yellow 60', hex: '#8e6a00' },
        { name: 'Yellow 70', hex: '#684e00' },
        { name: 'Yellow 80', hex: '#483700' },
        { name: 'Yellow 90', hex: '#302400' },
        { name: 'Yellow 100', hex: '#1c1500' }
    ],
    magenta: [
        { name: 'Magenta 10', hex: '#fff0f7' },
        { name: 'Magenta 20', hex: '#ffd6e8' },
        { name: 'Magenta 30', hex: '#ffafd2' },
        { name: 'Magenta 40', hex: '#ff7eb6' },
        { name: 'Magenta 50', hex: '#ee5396' },
        { name: 'Magenta 60', hex: '#d12771' },
        { name: 'Magenta 70', hex: '#9f1853' },
        { name: 'Magenta 80', hex: '#740937' },
        { name: 'Magenta 90', hex: '#510224' },
        { name: 'Magenta 100', hex: '#2a0a18' }
    ],
    purple: [
        { name: 'Purple 10', hex: '#f6f2ff' },
        { name: 'Purple 20', hex: '#e8daff' },
        { name: 'Purple 30', hex: '#d4bbff' },
        { name: 'Purple 40', hex: '#be95ff' },
        { name: 'Purple 50', hex: '#a56eff' },
        { name: 'Purple 60', hex: '#8a3ffc' },
        { name: 'Purple 70', hex: '#6929c4' },
        { name: 'Purple 80', hex: '#491d8b' },
        { name: 'Purple 90', hex: '#31135e' },
        { name: 'Purple 100', hex: '#1c0f30' }
    ],
    cyan: [
        { name: 'Cyan 10', hex: '#e5f6ff' },
        { name: 'Cyan 20', hex: '#bae6ff' },
        { name: 'Cyan 30', hex: '#82cfff' },
        { name: 'Cyan 40', hex: '#33b1ff' },
        { name: 'Cyan 50', hex: '#1192e8' },
        { name: 'Cyan 60', hex: '#0072c3' },
        { name: 'Cyan 70', hex: '#00539a' },
        { name: 'Cyan 80', hex: '#003a6d' },
        { name: 'Cyan 90', hex: '#012749' },
        { name: 'Cyan 100', hex: '#061727' }
    ],
    teal: [
        { name: 'Teal 10', hex: '#d9fbfb' },
        { name: 'Teal 20', hex: '#9ef0f0' },
        { name: 'Teal 30', hex: '#3ddbd9' },
        { name: 'Teal 40', hex: '#08bdba' },
        { name: 'Teal 50', hex: '#009d9a' },
        { name: 'Teal 60', hex: '#007d79' },
        { name: 'Teal 70', hex: '#005d5d' },
        { name: 'Teal 80', hex: '#004144' },
        { name: 'Teal 90', hex: '#022b30' },
        { name: 'Teal 100', hex: '#081a1c' }
    ],
    green: [
        { name: 'Green 10', hex: '#defbe6' },
        { name: 'Green 20', hex: '#a7f0ba' },
        { name: 'Green 30', hex: '#6fdc8c' },
        { name: 'Green 40', hex: '#42be65' },
        { name: 'Green 50', hex: '#24a148' },
        { name: 'Green 60', hex: '#198038' },
        { name: 'Green 70', hex: '#0e6027' },
        { name: 'Green 80', hex: '#044317' },
        { name: 'Green 90', hex: '#022d0d' },
        { name: 'Green 100', hex: '#071908' }
    ],
    coolGray: [
        { name: 'Cool Gray 10', hex: '#f2f4f8' },
        { name: 'Cool Gray 20', hex: '#dde1e6' },
        { name: 'Cool Gray 30', hex: '#c1c7cd' },
        { name: 'Cool Gray 40', hex: '#a2a9b0' },
        { name: 'Cool Gray 50', hex: '#878d96' },
        { name: 'Cool Gray 60', hex: '#697077' },
        { name: 'Cool Gray 70', hex: '#4d5358' },
        { name: 'Cool Gray 80', hex: '#343a3f' },
        { name: 'Cool Gray 90', hex: '#21272a' },
        { name: 'Cool Gray 100', hex: '#121619' }
    ],
    warmGray: [
        { name: 'Warm Gray 10', hex: '#f7f3f2' },
        { name: 'Warm Gray 20', hex: '#e5e0df' },
        { name: 'Warm Gray 30', hex: '#cac5c4' },
        { name: 'Warm Gray 40', hex: '#ada8a8' },
        { name: 'Warm Gray 50', hex: '#8f8b8b' },
        { name: 'Warm Gray 60', hex: '#726e6e' },
        { name: 'Warm Gray 70', hex: '#565151' },
        { name: 'Warm Gray 80', hex: '#3c3838' },
        { name: 'Warm Gray 90', hex: '#272525' },
        { name: 'Warm Gray 100', hex: '#171414' }
    ]
};

// State
let selectedColor = { name: 'Blue 60', hex: '#0f62fe' };

// DOM Elements
const colorPreview = document.getElementById('colorPreview');
const colorName = document.getElementById('colorName');
const colorHex = document.getElementById('colorHex');
const colorPalette = document.getElementById('colorPalette');
const notification = document.getElementById('notification');

// Initialize
function init() {
    renderColorPalette();
    updateSelectedColor(selectedColor);
    attachEventListeners();
}

// Render color palette organized by color family
function renderColorPalette() {
    const colorFamilies = Object.keys(ibmColors);
    
    colorFamilies.forEach(family => {
        const familyContainer = document.createElement('div');
        familyContainer.className = 'color-family';
        
        // Create family label
        const label = document.createElement('h4');
        label.className = 'bx--label color-family-label';
        label.textContent = formatFamilyName(family);
        familyContainer.appendChild(label);
        
        // Create row of color swatches
        const swatchRow = document.createElement('div');
        swatchRow.className = 'color-row';
        
        ibmColors[family].forEach(color => {
            const swatch = createColorSwatch(color);
            swatchRow.appendChild(swatch);
        });
        
        familyContainer.appendChild(swatchRow);
        colorPalette.appendChild(familyContainer);
    });
}

// Format family name for display
function formatFamilyName(family) {
    return family
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase())
        .trim();
}

// Create color swatch element
function createColorSwatch(color) {
    const swatch = document.createElement('div');
    swatch.className = 'color-swatch';
    swatch.style.backgroundColor = color.hex;
    swatch.setAttribute('data-name', color.name);
    swatch.setAttribute('data-hex', color.hex);
    swatch.setAttribute('role', 'button');
    swatch.setAttribute('tabindex', '0');
    swatch.setAttribute('aria-label', `${color.name} - ${color.hex}`);
    swatch.title = `${color.name}\n${color.hex}`;
    
    // Mark default selected color
    if (color.hex === selectedColor.hex) {
        swatch.classList.add('selected');
    }
    
    // Click event - select and copy
    swatch.addEventListener('click', () => {
        selectColor(color, swatch);
        copyToClipboard(color.hex);
    });
    
    // Keyboard support - select and copy
    swatch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectColor(color, swatch);
            copyToClipboard(color.hex);
        }
    });
    
    return swatch;
}

// Select color
function selectColor(color, swatchElement) {
    // Remove previous selection
    document.querySelectorAll('.color-swatch').forEach(s => {
        s.classList.remove('selected');
    });
    
    // Add selection to clicked swatch
    swatchElement.classList.add('selected');
    
    // Update selected color
    selectedColor = color;
    updateSelectedColor(color);
}

// Update selected color display
function updateSelectedColor(color) {
    colorPreview.style.backgroundColor = color.hex;
    colorName.textContent = color.name;
    colorHex.textContent = color.hex;
}

// Copy hex to clipboard (without # sign)
async function copyToClipboard(hexValue) {
    // Remove the # sign from the hex value
    const hexWithoutHash = hexValue.replace('#', '');
    
    try {
        await navigator.clipboard.writeText(hexWithoutHash);
        showNotification();
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = hexWithoutHash;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showNotification();
        } catch (err) {
            console.error('Failed to copy:', err);
        }
        document.body.removeChild(textArea);
    }
}

// Show notification
function showNotification() {
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

// Reset to default color
function resetSelection() {
    const defaultColor = { name: 'Blue 60', hex: '#0f62fe' };
    
    // Remove all selections
    document.querySelectorAll('.color-swatch').forEach(s => {
        s.classList.remove('selected');
        if (s.getAttribute('data-hex') === defaultColor.hex) {
            s.classList.add('selected');
        }
    });
    
    selectedColor = defaultColor;
    updateSelectedColor(defaultColor);
}

// Attach event listeners
function attachEventListeners() {
    // No button event listeners needed anymore
}

// Initialize on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Made with Bob
