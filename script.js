// Configuração do Tailwind via JS
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    900: '#1e3a8a',
                    950: '#0f172a'
                }
            }
        }
    }
};

// Dados de exemplo
const motosData = [
    { id: 1, nome: "Honda CG 160 Titan", marca: "Honda", tipo: "Street", uso: "urbano", preco: 18500, consumo: 40, img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400" },
    { id: 2, nome: "Yamaha NMAX 160", marca: "Yamaha", tipo: "Scooter", uso: "urbano", preco: 20990, consumo: 38, img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400" },
    { id: 3, nome: "Honda NFX NXR 160 Bros", marca: "Honda", tipo: "Trail", uso: "terra", preco: 19500, consumo: 35, img: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=400" },
    { id: 4, nome: "Kawasaki Ninja 400", marca: "Kawasaki", tipo: "Esportiva", uso: "urbano", preco: 35800, consumo: 22, img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400" },
    { id: 5, nome: "BMW R 1250 GS", marca: "BMW", tipo: "Big Trail", uso: "viagem", preco: 95000, consumo: 18, img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400" },
    { id: 6, nome: "Royal Enfield Meteor 350", marca: "Royal Enfield", tipo: "Street", uso: "viagem", preco: 24900, consumo: 30, img: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=400" }
];

let comparisonList = [];

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    applyFilters();
    runConsorcioSimulation();
});

// Funções de Navegação e Acessibilidade
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setTheme(theme) {
    const html = document.documentElement;
    if (theme === 'dark') {
        html.classList.add('dark');
        html.classList.remove('light');
    } else {
        html.classList.remove('dark');
        html.classList.add('light');
    }
}

let currentFontSize = 16;
function changeFontSize(delta) {
    currentFontSize = Math.min(Math.max(currentFontSize + delta, 12), 22);
    document.documentElement.style.fontSize = `${currentFontSize}px`;
}

function resetFontSize() {
    currentFontSize = 16;
    document.documentElement.style.fontSize = '16px';
}

// Filtros e Busca
function applyFilters() {
    const query = document.getElementById('hero-search').value.toLowerCase();
    const sort = document.getElementById('sort-select').value;
    
    const selectedUsos = Array.from(document.querySelectorAll('.filter-uso:checked')).map(cb => cb.value);
    const selectedTipos = Array.from(document.querySelectorAll('.filter-tipo:checked')).map(cb => cb.value);

    let filtered = motosData.filter(moto => {
        const matchesQuery = moto.nome.toLowerCase().includes(query) || moto.marca.toLowerCase().includes(query);
        const matchesUso = selectedUsos.length === 0 || selectedUsos.includes(moto.uso);
        const matchesTipo = selectedTipos.length === 0 || selectedTipos.includes(moto.tipo);
        return matchesQuery && matchesUso && matchesTipo;
    });

    if (sort === 'preco-asc') filtered.sort((a, b) => a.preco - b.preco);
    if (sort === 'preco-desc') filtered.sort((a, b) => b.preco - a.preco);
    if (sort === 'consumo') filtered.sort((a, b) => b.consumo - a.consumo);

    renderGrid(filtered);
}

function setSearchFilter(text) {
    document.getElementById('hero-search').value = text;
    applyFilters();
}

function filterByPreset(preset) {
    clearFilters();
    const checkbox = document.querySelector(`.filter-uso[value="${preset}"]`);
    if (checkbox) checkbox.checked = true;
    applyFilters();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
}

function clearFilters() {
    document.getElementById('hero-search').value = '';
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    applyFilters();
}

// Renderização dos Cards
function renderGrid(motos) {
    const grid = document.getElementById('motos-grid');
    const count = document.getElementById('moto-count');
    const emptyState = document.getElementById('empty-state');

    count.textContent = motos.length;
    grid.innerHTML = '';

    if (motos.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    motos.forEach(moto => {
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700 shadow-sm flex flex-col justify-between transition-theme";
        card.innerHTML = `
            <img src="${moto.img}" alt="${moto.nome}" class="w-full h-44 object-cover">
            <div class="p-5 flex-grow">
                <span class="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">${moto.marca} · ${moto.tipo}</span>
                <h3 class="font-bold text-lg text-gray-900 dark:text-white mt-1">${moto.nome}</h3>
                <div class="mt-4 space-y-1 text-xs text-gray-500 dark:text-gray-400">
                    <p><i class="fa-solid fa-gas-pump mr-1.5"></i> Consumo: <strong>${moto.consumo} km/l</strong></p>
                    <p><i class="fa-solid fa-tag mr-1.5"></i> Preço médio: <strong>R$ ${moto.preco.toLocaleString('pt-BR')}</strong></p>
                </div>
            </div>
            <div class="p-5 pt-0 flex gap-2">
                <button onclick="toggleCompare(${moto.id})" class="flex-1 py-2 text-xs font-semibold rounded-lg border border-brand-600 text-brand-600 dark:text-brand-400 dark:border-brand-400 hover:bg-brand-50 dark:hover:bg-slate-700 transition-colors">
                    <i class="fa-solid fa-scale-balanced"></i> Comparar
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Comparador
function toggleCompare(id) {
    const idx = comparisonList.indexOf(id);
    if (idx > -1) {
        comparisonList.splice(idx, 1);
    } else {
        if (comparisonList.length >= 3) {
            alert('Você pode comparar no máximo 3 motos por vez.');
            return;
        }
        comparisonList.push(id);
    }
    document.getElementById('compare-badge').textContent = comparisonList.length;
}

function openComparisonModal() {
    if (comparisonList.length === 0) {
        alert('Selecione ao menos uma moto para comparar.');
        return;
    }
    alert(`Comparando os IDs: ${comparisonList.join(', ')}`);
}

// Simulador de Consórcio
function runConsorcioSimulation() {
    const credito = parseFloat(document.getElementById('sim-credito-range').value);
    const meses = parseInt(document.getElementById('sim-meses-range').value);

    document.getElementById('sim-credito-val').textContent = `R$ ${credito.toLocaleString('pt-BR')}`;
    document.getElementById('sim-meses-val').textContent = `${meses} Meses`;

    const taxaAdm = 0.15;
    const totalComTaxa = credito * (1 + taxaAdm);
    const parcela = totalComTaxa / meses;

    document.getElementById('sim-resultado-parcela').textContent = `R$ ${parcela.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function submitConsorcioForm() {
    alert('Obrigado pelo interesse! Em breve entraremos em contato com a simulação completa.');
}