// Orden exacto de todas las secciones/columnas del reporte de Mr Sushi
const DEFAULT_SECTION_ORDER = [
  'frescos',
  'bebidas',
  'otros',
  'preparados',
  'preparar',
  'resumen'
];

const SECTION_TITLES = {
  frescos: '🥦 INSUMOS FRESCOS',
  bebidas: '🥤 AGUAS Y REFRESCOS',
  otros: '📦 OTROS INSUMOS',
  preparados: '🍽️ PREPARADOS',
  preparar: '❓ ¿QUÉ SE VA A PREPARAR?',
  resumen: '🚨 RESUMEN DE FALTANTES Y POR TERMINARSE'
};

// Todos los insumos en el orden exacto del inventario diario de Mr Sushi
const DEFAULT_ITEMS = [
  // 1. INSUMOS FRESCOS (25 insumos)
  { id: 'serrano', cat: 'frescos', name: 'Serrano', qty: 2, unit: 'kilos', min: 1.5 },
  { id: 'brocoli', cat: 'frescos', name: 'Brócoli', qty: 4, unit: 'pzas', min: 3 },
  { id: 'zanahoria', cat: 'frescos', name: 'Zanahoria', qty: 1, unit: 'kilo', min: 2 },
  { id: 'pepinos', cat: 'frescos', name: 'Pepinos', qty: 0, unit: 'pzas', min: 4 },
  { id: 'aguacate', cat: 'frescos', name: 'Aguacate', qty: 1, unit: 'caja', min: 0.5 },
  { id: 'mango', cat: 'frescos', name: 'Mango', qty: 0, unit: 'pzas', min: 3 },
  { id: 'naranjas', cat: 'frescos', name: 'Naranjas', qty: 10, unit: 'pzas (Suficiente)', min: 4 },
  { id: 'cebolla_blanca', cat: 'frescos', name: 'Cebolla blanca', qty: 0, unit: 'kilos', min: 2 },
  { id: 'cebolla_morada', cat: 'frescos', name: 'Cebolla morada', qty: 2, unit: 'pzas', min: 2 },
  { id: 'fresas', cat: 'frescos', name: 'Fresas', qty: 0.4, unit: 'caja', min: 0.5 },
  { id: 'lechuga', cat: 'frescos', name: 'Lechuga', qty: 2, unit: 'pzas', min: 2 },
  { id: 'lechuga_morada', cat: 'frescos', name: 'Lechuga morada', qty: 1, unit: 'pza', min: 2 },
  { id: 'platano_macho', cat: 'frescos', name: 'Plátano macho', qty: 1, unit: 'pza', min: 3 },
  { id: 'perejil_chino', cat: 'frescos', name: 'Perejil chino', qty: 1, unit: 'manojos', min: 1 },
  { id: 'cilantro', cat: 'frescos', name: 'Cilantro', qty: 0, unit: 'manojo', min: 1 },
  { id: 'pimiento_verde', cat: 'frescos', name: 'Pimiento verde', qty: 1.5, unit: 'pzas', min: 2 },
  { id: 'pimiento_rojo', cat: 'frescos', name: 'Pimiento rojo', qty: 1.5, unit: 'pzas', min: 2 },
  { id: 'pimiento_amarillo', cat: 'frescos', name: 'Pimiento amarillo', qty: 1.5, unit: 'pzas', min: 2 },
  { id: 'pimiento_naranja', cat: 'frescos', name: 'Pimiento naranja', qty: 1.5, unit: 'pzas', min: 2 },
  { id: 'espinaca_baby', cat: 'frescos', name: 'Espinaca baby', qty: 2, unit: 'bolsa', min: 1 },
  { id: 'germinados_soya', cat: 'frescos', name: 'Germinados de soya', qty: 0, unit: 'bolsa', min: 1 },
  { id: 'cebollin', cat: 'frescos', name: 'Cebollín', qty: 1, unit: 'manojo', min: 1 },
  { id: 'champinones', cat: 'frescos', name: 'Champiñones', qty: 1, unit: 'canastilla', min: 1 },
  { id: 'jengibre', cat: 'frescos', name: 'Jengibre fresco', qty: 1, unit: 'suficiente', min: 0.5 },
  { id: 'ajos', cat: 'frescos', name: 'Ajos', qty: 1, unit: 'cabeza', min: 1 },

  // 2. AGUAS Y REFRESCOS (8 insumos)
  { id: 'agua_epura', cat: 'bebidas', name: 'Agua Epura', qty: 0, unit: 'pzas', min: 6 },
  { id: 'agua_ciel', cat: 'bebidas', name: 'Agua Ciel', qty: 0, unit: 'pzas', min: 6 },
  { id: 'coca_regular', cat: 'bebidas', name: 'Coca-Cola regular', qty: 6, unit: 'pzas', min: 6 },
  { id: 'coca_zero', cat: 'bebidas', name: 'Coca-Cola Zero', qty: 1, unit: 'pzas', min: 4 },
  { id: 'pepsi', cat: 'bebidas', name: 'Pepsi', qty: 0, unit: 'pzas', min: 4 },
  { id: 'penafiel', cat: 'bebidas', name: 'Peñafiel', qty: 0, unit: 'pzas', min: 4 },
  { id: 'coca_light', cat: 'bebidas', name: 'Coca-Cola Light', qty: 3, unit: 'pzas', min: 4 },
  { id: 'topo_chico', cat: 'bebidas', name: 'Topo Chico', qty: 0, unit: 'pzas', min: 6 },

  // 3. OTROS INSUMOS (12 insumos)
  { id: 'bolsa_vegetales', cat: 'otros', name: 'Bolsa con vegetales', qty: 0, unit: 'bolsas', min: 2 },
  { id: 'sal', cat: 'otros', name: 'Sal', qty: 1, unit: 'en cocina', min: 1 },
  { id: 'huevos', cat: 'otros', name: 'Huevos', qty: 0, unit: 'cartera/pzas', min: 10 },
  { id: 'gas', cat: 'otros', name: 'Gas', qty: 0, unit: '% / carga', min: 20 },
  { id: 'fecula_maiz', cat: 'otros', name: 'Fécula de maíz', qty: 1, unit: 'bulto', min: 0.5 },
  { id: 'aceite', cat: 'otros', name: 'Aceite', qty: 3.5, unit: 'litros', min: 5 },
  { id: 'tocineta', cat: 'otros', name: 'Tocineta', qty: 0.72, unit: 'kilos', min: 1 },
  { id: 'pechugas_cruda', cat: 'otros', name: 'Pechugas cruda', qty: 4.5, unit: 'kilos', min: 3 },
  { id: 'camaron_crudo', cat: 'otros', name: 'Camarón crudo', qty: 0, unit: 'kilos', min: 2 },
  { id: 'carne_cruda', cat: 'otros', name: 'Carne cruda', qty: 5, unit: 'kilos', min: 3 },
  { id: 'harinas', cat: 'otros', name: 'Harinas', qty: 4, unit: 'kilos', min: 5 },
  { id: 'arroz', cat: 'otros', name: 'Arroz', qty: 15, unit: 'kilos', min: 5 },

  // 4. PREPARADOS (7 insumos)
  { id: 'pollo_cocido', cat: 'preparados', name: 'Pollo cocido', qty: 1, unit: 'kg', min: 1.5 },
  { id: 'camaron_cocido', cat: 'preparados', name: 'Camarón cocido pelado', qty: 3, unit: 'bolsas', min: 3 },
  { id: 'arroz_cocido', cat: 'preparados', name: 'Arroz cocido', qty: 1, unit: 'cubeta', min: 0.5 },
  { id: 'carne_cocida', cat: 'preparados', name: 'Carne cocida', qty: 0, unit: 'kg', min: 1.5 },
  { id: 'chiles_vasitos', cat: 'preparados', name: 'Chiles en vasitos', qty: 0.5, unit: 'bolsa vasos', min: 0.5 },
  { id: 'brocoli_picado', cat: 'preparados', name: 'Brócoli picado', qty: 0.5, unit: 'bote blanco', min: 0.5 },
  { id: 'zanahoria_picada', cat: 'preparados', name: 'Zanahoria picada', qty: 0.5, unit: 'bote blanco', min: 0.5 }
];

// 5. ¿QUÉ SE VA A PREPARAR?
const DEFAULT_PREP = [
  { id: 'prep_serranos', label: 'Chiles Serranos a cocer', value: '' },
  { id: 'prep_pechugas', label: 'Pechugas a cocer', value: '' },
  { id: 'prep_arroz', label: 'Arroz - kilos a cocer', value: '' },
  { id: 'prep_carne', label: 'Carne - Arrachera a cocer', value: '' }
];

// Estado global de la aplicación
let state = {
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  items: [],
  prep: [],
  greeting: '¡Buenos días! ☀️'
};

let undoStack = [];
let historyRecords = [];
let draggedSectionKey = null;
let draggedItemId = null;

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  updateDateHeader();
  renderAll();
  setupEvents();
  setupVoiceRecognition();
});

function getFormattedDate(dateObj = new Date()) {
  const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  return `${dias[dateObj.getDay()]} ${dateObj.getDate()} De ${meses[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

function updateDateHeader() {
  document.getElementById('current-date-label').textContent = getFormattedDate();
}

function loadState() {
  const saved = localStorage.getItem('mr_sushi_state_v2');
  const savedHistory = localStorage.getItem('mr_sushi_history_v2');
  if (saved) {
    state = JSON.parse(saved);
    if (!state.sectionOrder || state.sectionOrder.length === 0) {
      state.sectionOrder = [...DEFAULT_SECTION_ORDER];
    }
  } else {
    state.sectionOrder = [...DEFAULT_SECTION_ORDER];
    state.items = JSON.parse(JSON.stringify(DEFAULT_ITEMS));
    state.prep = JSON.parse(JSON.stringify(DEFAULT_PREP));
  }
  if (savedHistory) {
    historyRecords = JSON.parse(savedHistory);
  }
}

function saveState(pushUndo = true) {
  if (pushUndo) {
    undoStack.push(JSON.stringify(state));
    if (undoStack.length > 35) undoStack.shift();
    document.getElementById('btn-undo').disabled = undoStack.length <= 1;
  }
  localStorage.setItem('mr_sushi_state_v2', JSON.stringify(state));
  renderWhatsAppText();
}

function undoLastAction() {
  if (undoStack.length > 1) {
    undoStack.pop();
    const prev = undoStack[undoStack.length - 1];
    state = JSON.parse(prev);
    localStorage.setItem('mr_sushi_state_v2', JSON.stringify(state));
    document.getElementById('btn-undo').disabled = undoStack.length <= 1;
    renderAll();
    showToast('↩️ Se volvió al estado anterior');
  }
}

function renderAll() {
  renderSections();
  document.getElementById('greeting-input').value = state.greeting;
  renderWhatsAppText();
  renderDeleteList();
  renderHistoryList();
  renderConsumptionSelect();
  if (undoStack.length === 0) {
    undoStack.push(JSON.stringify(state));
  }
}

// Reordenar secciones/columnas completas
function moveSection(index, direction) {
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= state.sectionOrder.length) return;
  const temp = state.sectionOrder[index];
  state.sectionOrder[index] = state.sectionOrder[newIndex];
  state.sectionOrder[newIndex] = temp;
  saveState(true);
  renderSections();
  showToast('↕️ Orden de sección actualizado');
}

// Reordenar insumos dentro de una categoría
function moveItem(id, direction) {
  const idx = state.items.findIndex(i => i.id === id);
  if (idx === -1) return;
  const cat = state.items[idx].cat;
  // Buscar el anterior o siguiente de la misma categoría
  let targetIdx = idx + direction;
  while (targetIdx >= 0 && targetIdx < state.items.length && state.items[targetIdx].cat !== cat) {
    targetIdx += direction;
  }
  if (targetIdx < 0 || targetIdx >= state.items.length) return;
  const temp = state.items[idx];
  state.items[idx] = state.items[targetIdx];
  state.items[targetIdx] = temp;
  saveState(true);
  renderSections();
}

// Reordenar ítems de ¿Qué se va a preparar?
function movePrep(index, direction) {
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= state.prep.length) return;
  const temp = state.prep[index];
  state.prep[index] = state.prep[newIndex];
  state.prep[newIndex] = temp;
  saveState(true);
  renderSections();
}

function getStockStatus() {
  const agotados = [];
  const porTerminarse = [];
  state.sectionOrder.forEach(secKey => {
    if (['frescos', 'bebidas', 'otros', 'preparados'].includes(secKey)) {
      state.items.filter(i => i.cat === secKey).forEach(item => {
        if (item.qty <= 0) {
          agotados.push(item.name);
        } else if (item.qty <= item.min) {
          porTerminarse.push(`${item.name} (${item.qty} ${item.unit})`);
        }
      });
    }
  });
  return { agotados, porTerminarse };
}

// Renderizar TODAS las secciones en el orden configurado por el usuario
function renderSections() {
  const container = document.getElementById('sections-container');
  const filter = document.getElementById('search-input').value.toLowerCase().trim();
  container.innerHTML = '';

  state.sectionOrder.forEach((secKey, secIdx) => {
    const isFirst = secIdx === 0;
    const isLast = secIdx === state.sectionOrder.length - 1;

    const block = document.createElement('div');
    block.className = 'category-block';
    block.draggable = true;
    block.dataset.secKey = secKey;

    // Eventos Drag & Drop para mover secciones completas
    block.addEventListener('dragstart', (e) => {
      if (e.target.classList.contains('item-row')) return;
      draggedSectionKey = secKey;
      block.classList.add('dragging');
    });
    block.addEventListener('dragend', () => {
      draggedSectionKey = null;
      block.classList.remove('dragging');
    });
    block.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
    block.addEventListener('drop', (e) => {
      e.preventDefault();
      if (!draggedSectionKey || draggedSectionKey === secKey) return;
      const fromIdx = state.sectionOrder.indexOf(draggedSectionKey);
      const toIdx = state.sectionOrder.indexOf(secKey);
      if (fromIdx !== -1 && toIdx !== -1) {
        const [moved] = state.sectionOrder.splice(fromIdx, 1);
        state.sectionOrder.splice(toIdx, 0, moved);
        saveState(true);
        renderSections();
        showToast('↕️ Sección movida');
      }
    });

    // Encabezado con controles de posición
    const header = document.createElement('div');
    header.className = 'category-header-bar';
    header.innerHTML = `
      <div class="category-title-wrap">
        <span class="drag-handle" title="Arrastrar sección">☰</span>
        <span class="category-title">${SECTION_TITLES[secKey]}</span>
      </div>
      <div class="order-controls">
        <button class="move-btn" title="Subir sección" ${isFirst ? 'disabled' : ''} onclick="moveSection(${secIdx}, -1)">▲</button>
        <button class="move-btn" title="Bajar sección" ${isLast ? 'disabled' : ''} onclick="moveSection(${secIdx}, 1)">▼</button>
      </div>
    `;
    block.appendChild(header);

    // Contenido según tipo de sección
    if (['frescos', 'bebidas', 'otros', 'preparados'].includes(secKey)) {
      const catItems = state.items.filter(
        it => it.cat === secKey && it.name.toLowerCase().includes(filter)
      );
      if (catItems.length === 0 && filter) return;

      catItems.forEach((item, itemIdx) => {
        const row = document.createElement('div');
        row.className = 'item-row';
        row.draggable = true;

        row.addEventListener('dragstart', (e) => {
          e.stopPropagation();
          draggedItemId = item.id;
          row.classList.add('dragging-item');
        });
        row.addEventListener('dragend', () => {
          draggedItemId = null;
          row.classList.remove('dragging-item');
        });
        row.addEventListener('dragover', (e) => e.preventDefault());
        row.addEventListener('drop', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!draggedItemId || draggedItemId === item.id) return;
          const fromIdx = state.items.findIndex(x => x.id === draggedItemId);
          const toIdx = state.items.findIndex(x => x.id === item.id);
          if (fromIdx !== -1 && toIdx !== -1) {
            const [movedItem] = state.items.splice(fromIdx, 1);
            movedItem.cat = secKey; // Permite incluso mover insumo de una categoría a otra
            state.items.splice(toIdx, 0, movedItem);
            saveState(true);
            renderSections();
            showToast(`↕️ ${movedItem.name} reubicado`);
          }
        });

        let badge = '';
        if (item.qty <= 0) {
          badge = `<span class="badge-zero">❌ Agotado</span>`;
        } else if (item.qty <= item.min) {
          badge = `<span class="badge-low">⚠️ Poco</span>`;
        }

        row.innerHTML = `
          <div class="item-left">
            <div class="item-order-btns">
              <button class="mini-move-btn" title="Subir insumo" ${itemIdx === 0 ? 'disabled' : ''} onclick="moveItem('${item.id}', -1)">▲</button>
              <button class="mini-move-btn" title="Bajar insumo" ${itemIdx === catItems.length - 1 ? 'disabled' : ''} onclick="moveItem('${item.id}', 1)">▼</button>
            </div>
            <div class="item-info">
              <div class="item-name">${item.name} ${badge}</div>
              <div class="item-meta">Unidad: ${item.unit} | Mínimo alerta: ${item.min}</div>
            </div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
            <input type="number" step="0.1" class="qty-input" value="${item.qty}" onchange="setQty('${item.id}', this.value)" />
            <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
          </div>
        `;
        block.appendChild(row);
      });
    } else if (secKey === 'preparar') {
      const grid = document.createElement('div');
      grid.className = 'prep-grid';
      state.prep.forEach((p, idx) => {
        const div = document.createElement('div');
        div.className = 'prep-item';
        div.innerHTML = `
          <div class="prep-item-top">
            <label>${p.label}:</label>
            <div style="display:flex;gap:3px;">
              <button class="mini-move-btn" ${idx === 0 ? 'disabled' : ''} onclick="movePrep(${idx}, -1)">▲</button>
              <button class="mini-move-btn" ${idx === state.prep.length - 1 ? 'disabled' : ''} onclick="movePrep(${idx}, 1)">▼</button>
            </div>
          </div>
          <input type="text" value="${p.value}" placeholder="Ej. 2 kilos" oninput="updatePrep(${idx}, this.value)" />
        `;
        grid.appendChild(div);
      });
      block.appendChild(grid);
    } else if (secKey === 'resumen') {
      const { agotados, porTerminarse } = getStockStatus();
      const box = document.createElement('div');
      box.className = 'summary-box';
      box.innerHTML = `
        <div>❌ <strong>Falta (Agotado):</strong> ${agotados.length > 0 ? agotados.join(', ') + '.' : 'Nada agotado.'}</div>
        <div>⚠️ <strong>Por terminarse:</strong> ${porTerminarse.length > 0 ? porTerminarse.join(', ') + '.' : 'Todo con buen stock.'}</div>
      `;
      block.appendChild(box);
    }

    container.appendChild(block);
  });
}

function changeQty(id, delta) {
  const item = state.items.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(0, Math.round((Number(item.qty) + delta) * 100) / 100);
  saveState(true);
  renderSections();
}

function setQty(id, val) {
  const item = state.items.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(0, parseFloat(val) || 0);
  saveState(true);
  renderSections();
}

function updatePrep(idx, val) {
  state.prep[idx].value = val;
  saveState(true);
}

// Generador de texto para WhatsApp respetando el orden personalizado de secciones e insumos
function renderWhatsAppText() {
  const fecha = getFormattedDate();
  let lines = [];
  lines.push(`📋 *INVENTARIO DIARIO — ${fecha}*`);
  lines.push(`*Mr Sushi*`);
  lines.push('');

  const { agotados, porTerminarse } = getStockStatus();

  state.sectionOrder.forEach(secKey => {
    if (['frescos', 'bebidas', 'otros', 'preparados'].includes(secKey)) {
      lines.push(`*${SECTION_TITLES[secKey]}*`);
      const items = state.items.filter(i => i.cat === secKey);
      items.forEach(item => {
        let statusIcon = '';
        if (item.qty <= 0) {
          statusIcon = ' ❌';
        } else if (item.qty <= item.min) {
          statusIcon = ' ⚠️';
        }
        lines.push(`- ${item.name}: ${item.qty} ${item.unit}${statusIcon}`);
      });
      lines.push('');
    } else if (secKey === 'preparar') {
      lines.push(`*${SECTION_TITLES[secKey]}*`);
      state.prep.forEach(p => {
        lines.push(`- ${p.label}: ${p.value ? p.value : '_____'}`);
      });
      lines.push('');
    } else if (secKey === 'resumen') {
      lines.push(`*${SECTION_TITLES[secKey]}*`);
      lines.push(`❌ *Falta (Agotado):* ${agotados.length > 0 ? agotados.join(', ') + '.' : 'Nada agotado.'}`);
      lines.push(`⚠️ *Por terminarse:* ${porTerminarse.length > 0 ? porTerminarse.join(', ') + '.' : 'Todo con buen stock.'}`);
      lines.push('');
    }
  });

  lines.push(`${state.greeting || '¡Buenos días! ☀️'}`);
  document.getElementById('whatsapp-text-output').textContent = lines.join('
');
}

function setupEvents() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
      if (btn.dataset.tab === 'consumption') renderConsumptionResults();
    });
  });

  document.getElementById('search-input').addEventListener('input', renderSections);

  document.getElementById('greeting-input').addEventListener('input', (e) => {
    state.greeting = e.target.value;
    saveState(true);
  });

  document.getElementById('btn-undo').addEventListener('click', undoLastAction);

  document.getElementById('btn-copy-wa').addEventListener('click', () => {
    const text = document.getElementById('whatsapp-text-output').textContent;
    navigator.clipboard.writeText(text).then(() => {
      showToast('📋 ¡Inventario copiado para WhatsApp!');
    });
  });

  document.getElementById('btn-screenshot').addEventListener('click', async () => {
    const target = document.getElementById('capture-area');
    showToast('📸 Generando captura completa...');
    try {
      const canvas = await html2canvas(target, {
        backgroundColor: '#0b141a',
        scale: 2
      });
      const link = document.createElement('a');
      link.download = `Inventario_MrSushi_${new Date().toISOString().slice(0, 10)}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('✅ Captura descargada');
    } catch (err) {
      alert('No se pudo generar la captura: ' + err.message);
    }
  });

  document.getElementById('btn-settings').addEventListener('click', () => {
    document.getElementById('modal-manage').classList.remove('hidden');
  });
  document.getElementById('btn-open-add').addEventListener('click', () => {
    document.getElementById('modal-manage').classList.remove('hidden');
  });
  document.getElementById('btn-history').addEventListener('click', () => {
    renderHistoryList();
    document.getElementById('modal-history').classList.remove('hidden');
  });

  document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).classList.add('hidden');
    });
  });

  document.getElementById('btn-reset-order').addEventListener('click', () => {
    state.sectionOrder = [...DEFAULT_SECTION_ORDER];
    saveState(true);
    renderSections();
    showToast('🔄 Orden original restaurado');
  });

  document.getElementById('add-item-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = document.getElementById('new-item-cat').value;
    const name = document.getElementById('new-item-name').value.trim();
    const qty = parseFloat(document.getElementById('new-item-qty').value) || 0;
    const unit = document.getElementById('new-item-unit').value.trim() || 'pzas';
    const min = parseFloat(document.getElementById('new-item-min').value) || 1;

    if (!name) return;
    const id = 'item_' + Date.now();
    state.items.push({ id, cat, name, qty, unit, min });
    saveState(true);
    renderAll();
    e.target.reset();
    showToast(`✅ "${name}" agregado`);
  });

  document.getElementById('btn-save-snapshot').addEventListener('click', () => {
    saveSnapshotToHistory();
    showToast('💾 Guardado en el historial');
  });

  document.getElementById('btn-new-day').addEventListener('click', () => {
    if (confirm('¿Guardar el inventario actual en el historial y actualizar la fecha para el nuevo día?')) {
      saveSnapshotToHistory();
      state.prep.forEach(p => p.value = '');
      updateDateHeader();
      saveState(true);
      renderAll();
      showToast('📅 Nuevo día iniciado y respaldo guardado');
    }
  });

  document.getElementById('compare-select').addEventListener('change', renderConsumptionResults);
  document.getElementById('btn-copy-consumption').addEventListener('click', () => {
    const lines = ['📊 *CONSUMO / LO QUE SE USÓ — Mr Sushi*', ''];
    document.querySelectorAll('#consumption-results .list-entry').forEach(el => {
      lines.push(`- ${el.dataset.text}`);
    });
    navigator.clipboard.writeText(lines.join('
')).then(() => {
      showToast('📋 Reporte de consumo copiado');
    });
  });
}

function renderDeleteList() {
  const container = document.getElementById('delete-items-list');
  container.innerHTML = '';
  state.items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'list-entry';
    div.innerHTML = `
      <span>${item.name} <small style="color:#94a3b8">(${SECTION_TITLES[item.cat]})</small></span>
      <button class="btn" style="background:#ef4444;padding:4px 8px;" onclick="deleteItem('${item.id}')">Quitar</button>
    `;
    container.appendChild(div);
  });
}

function deleteItem(id) {
  state.items = state.items.filter(i => i.id !== id);
  saveState(true);
  renderAll();
  showToast('🗑️ Insumo eliminado');
}

function saveSnapshotToHistory() {
  const entry = {
    id: Date.now(),
    dateLabel: `${getFormattedDate()} (${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})})`,
    snapshot: JSON.parse(JSON.stringify(state))
  };
  historyRecords.unshift(entry);
  if (historyRecords.length > 30) historyRecords.pop();
  localStorage.setItem('mr_sushi_history_v2', JSON.stringify(historyRecords));
  renderHistoryList();
  renderConsumptionSelect();
}

function renderHistoryList() {
  const container = document.getElementById('history-list');
  container.innerHTML = '';
  if (historyRecords.length === 0) {
    container.innerHTML = '<p class="help-text">Aún no hay registros guardados en el historial.</p>';
    return;
  }
  historyRecords.forEach(rec => {
    const div = document.createElement('div');
    div.className = 'list-entry';
    div.innerHTML = `
      <div>
        <strong>${rec.dateLabel}</strong>
        <div style="font-size:0.78rem;color:#94a3b8">${rec.snapshot.items.length} insumos</div>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="btn primary-btn" style="padding:5px 8px;font-size:0.8rem;" onclick="restoreSnapshot(${rec.id})">Restaurar</button>
      </div>
    `;
    container.appendChild(div);
  });
}

function restoreSnapshot(id) {
  const rec = historyRecords.find(r => r.id === id);
  if (!rec) return;
  state = JSON.parse(JSON.stringify(rec.snapshot));
  if (!state.sectionOrder) state.sectionOrder = [...DEFAULT_SECTION_ORDER];
  saveState(true);
  renderAll();
  document.getElementById('modal-history').classList.add('hidden');
  showToast('⏪ Inventario restaurado desde historial');
}

function renderConsumptionSelect() {
  const sel = document.getElementById('compare-select');
  sel.innerHTML = '';
  if (historyRecords.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'Guarda primero un inventario en Historial (📜)';
    sel.appendChild(opt);
    return;
  }
  historyRecords.forEach(rec => {
    const opt = document.createElement('option');
    opt.value = rec.id;
    opt.textContent = rec.dateLabel;
    sel.appendChild(opt);
  });
  renderConsumptionResults();
}

function renderConsumptionResults() {
  const container = document.getElementById('consumption-results');
  container.innerHTML = '';
  const selId = Number(document.getElementById('compare-select').value);
  const rec = historyRecords.find(r => r.id === selId);

  if (!rec) {
    container.innerHTML = '<p class="help-text">No hay registro previo seleccionado. Usa el botón 📜 arriba para guardar el inventario inicial del turno y luego compáralo al cierre.</p>';
    return;
  }

  let hasUsage = false;
  state.items.forEach(curr => {
    const prev = rec.snapshot.items.find(p => p.id === curr.id || p.name.toLowerCase() === curr.name.toLowerCase());
    if (prev) {
      const diff = Math.round((prev.qty - curr.qty) * 100) / 100;
      if (diff !== 0) {
        hasUsage = true;
        const div = document.createElement('div');
        div.className = 'list-entry';
        const label = diff > 0
          ? `Se usaron <strong>${diff} ${curr.unit}</strong> de ${curr.name} (Antes: ${prev.qty} → Hoy: ${curr.qty})`
          : `Se surtieron <strong>+${Math.abs(diff)} ${curr.unit}</strong> de ${curr.name} (Antes: ${prev.qty} → Hoy: ${curr.qty})`;
        div.dataset.text = diff > 0
          ? `${curr.name}: se usaron ${diff} ${curr.unit} (Antes ${prev.qty}, ahora ${curr.qty})`
          : `${curr.name}: entraron +${Math.abs(diff)} ${curr.unit}`;
        div.innerHTML = `<span>${label}</span>`;
        container.appendChild(div);
      }
    }
  });

  if (!hasUsage) {
    container.innerHTML = '<p class="help-text">No hay diferencias entre el registro seleccionado y el inventario actual.</p>';
  }
}

// Reconocimiento de Voz
function setupVoiceRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const btnMic = document.getElementById('btn-mic');
  const feedback = document.getElementById('voice-feedback');
  const transcriptEl = document.getElementById('voice-transcript');

  if (!SpeechRecognition) {
    btnMic.addEventListener('click', () => {
      alert('Tu navegador no soporta reconocimiento de voz. Usa Google Chrome o Edge en Android/PC.');
    });
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'es-MX';
  recognition.continuous = false;
  recognition.interimResults = false;

  let isRecording = false;

  btnMic.addEventListener('click', () => {
    if (isRecording) {
      recognition.stop();
    } else {
      recognition.start();
    }
  });

  recognition.onstart = () => {
    isRecording = true;
    btnMic.classList.add('recording');
    document.getElementById('mic-label').textContent = '🛑 Escuchando...';
    feedback.classList.remove('hidden');
  };

  recognition.onend = () => {
    isRecording = false;
    btnMic.classList.remove('recording');
    document.getElementById('mic-label').textContent = '🎙️ Dictar por Voz';
  };

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript.toLowerCase().trim();
    transcriptEl.textContent = `Dijiste: "${text}"`;
    processVoiceCommand(text);
  };

  recognition.onerror = (e) => {
    transcriptEl.textContent = `Error de micrófono: ${e.error}`;
  };
}

function normalizeStr(str) {
  return str.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function processVoiceCommand(rawText) {
  const text = normalizeStr(rawText)
    .replace(/cero/g, '0')
    .replace(/uno|una/g, '1')
    .replace(/dos/g, '2')
    .replace(/tres/g, '3')
    .replace(/cuatro/g, '4')
    .replace(/cinco/g, '5')
    .replace(/seis/g, '6')
    .replace(/siete/g, '7')
    .replace(/ocho/g, '8')
    .replace(/nueve/g, '9')
    .replace(/diez/g, '10')
    .replace(/medio|media/g, '0.5');

  const numMatch = text.match(/(\d+(\.\d+)?)/);
  if (!numMatch) {
    showToast('⚠️ No detecté un número en tu voz');
    return;
  }
  const amount = parseFloat(numMatch[1]);

  let mode = 'set';
  if (/(quita|quitar|resta|restar|menos|usa|usaron|gasta|gastaron|saca)/.test(text)) {
    mode = 'sub';
  } else if (/(agrega|agregar|suma|sumar|mas|pon|poner|anade|entraron|llegaron)/.test(text)) {
    mode = 'add';
  }

  let bestMatch = null;
  let longestLen = 0;

  state.items.forEach(item => {
    const itemNameNorm = normalizeStr(item.name);
    if (text.includes(itemNameNorm) && itemNameNorm.length > longestLen) {
      bestMatch = item;
      longestLen = itemNameNorm.length;
    }
  });

  if (!bestMatch) {
    state.items.forEach(item => {
      const words = normalizeStr(item.name).split(' ').filter(w => w.length > 3);
      for (const w of words) {
        if (text.includes(w) && w.length > longestLen) {
          bestMatch = item;
          longestLen = w.length;
        }
      }
    });
  }

  if (!bestMatch) {
    showToast('⚠️ No encontré ese insumo en la lista');
    return;
  }

  if (mode === 'sub') {
    bestMatch.qty = Math.max(0, Math.round((bestMatch.qty - amount) * 100) / 100);
    showToast(`➖ ${bestMatch.name}: ahora queda ${bestMatch.qty} ${bestMatch.unit}`);
  } else if (mode === 'add') {
    bestMatch.qty = Math.round((bestMatch.qty + amount) * 100) / 100;
    showToast(`➕ ${bestMatch.name}: ahora hay ${bestMatch.qty} ${bestMatch.unit}`);
  } else {
    bestMatch.qty = amount;
    showToast(`✅ ${bestMatch.name}: fijado en ${bestMatch.qty} ${bestMatch.unit}`);
  }

  saveState(true);
  renderSections();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2600);
}
