/* =====================================================
   REFERENCIAS AL DOM
   ===================================================== */
const scanBtn = document.getElementById('scanBtn');
const loading = document.getElementById('loading');
const results = document.getElementById('results');
const colorGrid = document.getElementById('colorGrid');
const fontList = document.getElementById('fontList');
const colorCount = document.getElementById('colorCount');
const fontCount = document.getElementById('fontCount');
const toast = document.getElementById('toast');

/* =====================================================
   FUNCIÓN QUE SE INYECTA EN LA PÁGINA
   (Esta función extrae los estilos - ya está completa)
   ===================================================== */
function extractStyles() {
  const colors = new Set();
  const fonts = new Set();
  const elements = document.querySelectorAll('*');
  
  elements.forEach(el => {
    const styles = window.getComputedStyle(el);
    
    ['color', 'backgroundColor', 'borderColor'].forEach(prop => {
      const value = styles[prop];
      if (value && value !== 'rgba(0, 0, 0, 0)' && value !== 'transparent') {
        colors.add(value);
      }
    });
    
    const fontFamily = styles.fontFamily;
    if (fontFamily) {
      const primaryFont = fontFamily.split(',')[0].trim().replace(/['"]/g, '');
      if (primaryFont && !primaryFont.includes('system') && !primaryFont.includes('-apple')) {
        fonts.add(primaryFont);
      }
    }
  });
  
  return {
    colors: Array.from(colors).slice(0, 16),
    fonts: Array.from(fonts).slice(0, 8)
  };
}

/* =====================================================
   TODO: FUNCIÓN PARA CONVERTIR RGB A HEX
   
   Entrada: "rgb(139, 92, 246)" o "rgba(139, 92, 246, 1)"
   Salida: "#8b5cf6"
   
   Pistas:
   - Si ya empieza con # devolverlo tal cual
   - Usar regex para extraer los números
   - Convertir cada número a hexadecimal con .toString(16)
   - Usar .padStart(2, '0') para asegurar 2 dígitos
   ===================================================== */
function rgbToHex(rgb) {
  // Tu código aquí
  
}

/* =====================================================
   TODO: FUNCIÓN PARA MOSTRAR TOAST
   
   - Agregar clase 'show' al toast
   - Después de 1.5 segundos, quitar la clase
   - Usar setTimeout
   ===================================================== */
function showToast() {
  // Tu código aquí
  
}

/* =====================================================
   TODO: FUNCIÓN PARA COPIAR AL CLIPBOARD
   
   - Usar navigator.clipboard.writeText(text)
   - Es async, usar await
   - Llamar showToast() después de copiar
   ===================================================== */
async function copyToClipboard(text) {
  // Tu código aquí
  
}

/* =====================================================
   TODO: FUNCIÓN PARA RENDERIZAR COLORES
   
   - Limpiar colorGrid (innerHTML = '')
   - Si no hay colores, mostrar mensaje vacío
   - Por cada color:
     - Crear div con clase 'color-item'
     - Dentro: div.color-swatch con background-color
     - Dentro: span.color-value con el valor hex
     - Agregar click listener que copie el hex
   - Actualizar colorCount
   ===================================================== */
function renderColors(colors) {
  colorGrid.innerHTML = '';
  
  if (!colors.length) {
    colorGrid.innerHTML = '<p class="empty">No se encontraron colores</p>';
    return;
  }
  
  // Tu código aquí: iterar colors y crear elementos
  
}

/* =====================================================
   TODO: FUNCIÓN PARA RENDERIZAR FUENTES
   
   Similar a renderColors pero para fuentes
   ===================================================== */
function renderFonts(fonts) {
  fontList.innerHTML = '';
  
  if (!fonts.length) {
    fontList.innerHTML = '<p class="empty">No se encontraron fuentes</p>';
    return;
  }
  
  // Tu código aquí: iterar fonts y crear elementos
  
}

/* =====================================================
   FUNCIÓN PRINCIPAL - ESCANEAR PÁGINA
   (Ya está completa para que funcione)
   ===================================================== */
async function scanPage() {
  scanBtn.disabled = true;
  scanBtn.textContent = 'Analizando...';
  loading.classList.add('active');
  results.classList.remove('active');
  
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: extractStyles
    });
    
    renderColors(result.result.colors);
    renderFonts(result.result.fonts);
    
    loading.classList.remove('active');
    results.classList.add('active');
    scanBtn.textContent = 'Analizar de nuevo';
  } catch (error) {
    loading.classList.remove('active');
    scanBtn.textContent = 'Error - Reintentar';
    colorGrid.innerHTML = '<p class="empty">No se pudo analizar esta página</p>';
    fontList.innerHTML = '';
    results.classList.add('active');
  }
  
  scanBtn.disabled = false;
}

/* =====================================================
   EVENT LISTENER
   ===================================================== */
scanBtn.addEventListener('click', scanPage);
