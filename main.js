// قائمة المشاريع (تبقى كما هي)
const projects = [
    { id: 1, name: "Blue Bay Asia", location: "العين السخنة", description: "مشروع فاخر يتميز بموقعه الفريد", lat: 29.190698315436173, lng: 32.63373445529469 },
    { id: 2, name: "Kai", location: "العين السخنة", description: "شاليهات بتصميم حديث ومرافق متكاملة", lat: 29.20881515330957, lng: 32.62494103249786 },
    { id: 3, name: "G Bay", location: "العين السخنة", description: "إطلالات بانورامية على البحر", lat: 29.217056747599532, lng: 32.62243327592793 },
    { id: 4, name: "Makani", location: "العين السخنة", description: "مشروع متكامل الخدمات والمرافق", lat: 29.246088926158812, lng: 32.6199099277053 },
    { id: 5, name: "Blue Blue", location: "العين السخنة", description: "أجواء استوائية وشاطئ مميز", lat: 29.235386722122918, lng: 32.62488842989581 },
    { id: 6, name: "Malibu", location: "العين السخنة", description: "تصميمات عصرية ووحدات واسعة", lat: 29.240620893193565, lng: 32.62386149179969 },
    { id: 7, name: "La Luna", location: "العين السخنة", description: "موقع هادئ وإطلالات مباشرة", lat: 29.271075376762187, lng: 32.61010285369376 },
    { id: 8, name: "Romance", location: "العين السخنة", description: "وجهة مثالية للاسترخاء", lat: 29.287792854272748, lng: 32.60378159016871 },
    { id: 9, name: "Boho", location: "العين السخنة", description: "أجواء فنية ومساحات خضراء", lat: 29.308832119829226, lng: 32.59978613174589 },
    { id: 10, name: "Stella Sea View", location: "العين السخنة", description: "إطلالات لا مثيل لها وخدمات متكاملة", lat: 29.324903146658205, lng: 32.594883097106816 },
    { id: 11, name: "La Vista Gardens", location: "العين السخنة", description: "شاليهات بحدائق خاصة ومناظر طبيعية", lat: 29.340842360048335, lng: 32.582199145237425 },
    { id: 12, name: "Porto South Beach", location: "العين السخنة", description: "منتجع سياحي على الشاطئ الجنوبي", lat: 29.347300171388277, lng: 32.58037693174491 },
    { id: 13, name: "Areej", location: "العين السخنة", description: "وحدات فاخرة بتصميم معماري مميز", lat: 29.34860167081516, lng: 32.576560305877294 },
    { id: 14, name: "La Vista Topaz", location: "العين السخنة", description: "أحد مشاريع لافيستا المتميزة", lat: 29.383972683480753, lng: 32.562258846244326 },
    { id: 15, name: "La Vista 6", location: "العين السخنة", description: "المرحلة السادسة من سلسلة لافيستا", lat: 29.383618869736686, lng: 32.54823036057998 },
    { id: 16, name: "Telal", location: "العين السخنة", description: "إطلالات مرتفعة وخدمات متكاملة", lat: 29.392676854379683, lng: 32.54421781929882 },
    { id: 17, name: "Marina Hills", location: "العين السخنة", description: "قرب المارينا وأنشطة بحرية", lat: 29.441916034779716, lng: 32.48397142195397 },
    { id: 18, name: "Porto Sokhna", location: "العين السخنة", description: "أول مشروع بورتو في العين السخنة", lat: 29.44321360270415, lng: 32.483362645234855 },
    { id: 19, name: "Jebal", location: "العين السخنة", description: "تصميم عصري يمزج بين الجبل والبحر", lat: 29.466167046987643, lng: 32.4620690351803 },
    { id: 20, name: "Majada", location: "العين السخنة", description: "مشروع مميز على جبل الجلالة", lat: 29.467487934731956, lng: 32.45541355362876 },
    { id: 21, name: "Bella East", location: "العين السخنة", description: "شاليهات فاخرة في موقع استراتيجي", lat: 29.472589966680268, lng: 32.44990255607244 },
    { id: 22, name: "Jura", location: "العين السخنة", description: "مشروع سياحي متكامل الخدمات", lat: 29.46999067066869, lng: 32.455641105480204 },
    { id: 23, name: "Viva", location: "العين السخنة", description: "وحدات بإطلالات مفتوحة", lat: 29.46951496813577, lng: 32.45427015078927 },
    { id: 24, name: "Majesty", location: "العين السخنة", description: "أناقة وفخامة في التصميم", lat: 29.471731094573745, lng: 32.4518241951008 },
    { id: 25, name: "Bellavento", location: "العين السخنة", description: "مشروع جديد يطل على البحر", lat: 29.473958230724126, lng: 32.45057520547959 },
    { id: 26, name: "Carnellia", location: "العين السخنة", description: "تصميمات معمارية حديثة", lat: 29.473262023969955, lng: 32.44621489259076 },
    { id: 27, name: "Galala Resort", location: "العين السخنة", description: "جزء من منتجع الجلالة السياحي", lat: 29.471815627257033, lng: 32.45187212888188 },
    { id: 28, name: "Galala City", location: "العين السخنة", description: "مدينة متكاملة أعلى الجبل", lat: 29.422871717213663, lng: 32.41423215210939 },
    { id: 29, name: "Baymount", location: "العين السخنة", description: "مشروع على هضبة الجلالة", lat: 29.4925321119221, lng: 32.4295897468945 },
    { id: 30, name: "The Groove", location: "العين السخنة", description: "وحدات فاخرة على الشاطئ", lat: 29.496048952451364, lng: 32.423878059521186 },
    { id: 31, name: "Il Monte Galala", location: "العين السخنة", description: "أكبر مشروع على جبل الجلالة", lat: 29.504038093380814, lng: 32.41056056752641 },
    { id: 32, name: "Hegaz (Sokhna Hills)", location: "العين السخنة", description: "إطلالات بانورامية من التلال", lat: 29.52467223873864, lng: 32.37749443237471 },
    { id: 33, name: "Mövenpick", location: "العين السخنة", description: "فندق ومنتجع عالمي المستوى", lat: 29.5446796674181, lng: 32.36686200441247 },
    { id: 34, name: "Loly Beach", location: "العين السخنة", description: "وجهة شاطئية للعائلات", lat: 29.542056441163094, lng: 32.36850178941231 },
    { id: 35, name: "Lugano Galala", location: "العين السخنة", description: "تصميم مستوحى من الطبيعة", lat: 29.555885644201865, lng: 32.36088254523199 },
    { id: 36, name: "Murano", location: "العين السخنة", description: "تصميمات إيطالية على خليج السويس", lat: 29.592824473585853, lng: 32.34104440578589 },
    { id: 37, name: "Sumid", location: "العين السخنة", description: "قرب محطة سوميد والخدمات", lat: 29.606490672473665, lng: 32.32403817732145 },
    { id: 38, name: "Sokhna Port", location: "العين السخنة", description: "منطقة قريبة من الميناء والخدمات اللوجستية", lat: 29.64829338250977, lng: 32.35588057584904 },
    { id: 39, name: "Stella Di Mare 1", location: "العين السخنة", description: "أول مشروع لـ ستيلا دي ماري", lat: 29.671607916820335, lng: 32.35761845302228 },
    { id: 40, name: "Stella Di Mare 2", location: "العين السخنة", description: "المرحلة الثانية من ستيلا دي ماري", lat: 29.677088481789916, lng: 32.338651447771234 },
    { id: 41, name: "Azha", location: "العين السخنة", description: "مشروع متكامل الخدمات والترفيه", lat: 29.720344958327278, lng: 32.37191801892764 },
    { id: 42, name: "Marina Wadi Degla", location: "العين السخنة", description: "شاليهات ومرافق رياضية", lat: 29.717564226232493, lng: 32.38447147129225 },
    { id: 43, name: "Jaz Little Venice", location: "العين السخنة", description: "أجواء البندقية الإيطالية وخدمات فندقية", lat: 29.727014308887057, lng: 32.374632318243776 },
    { id: 44, name: "Ain Bay", location: "العين السخنة", description: "منطقة هادئة وقرب من القاهرة", lat: 29.730921125487374, lng: 32.377057002899775 },
    { id: 45, name: "Aroma", location: "العين السخنة", description: "شاطئ رملي ناعم وتصميمات مميزة", lat: 29.73257337508722, lng: 32.396173445227795 },
    { id: 46, name: "Palm Beach", location: "العين السخنة", description: "إطلالة مميزة وخدمات ترفيهية", lat: 29.742532056683917, lng: 32.39805497726469 },
    { id: 47, name: "Blumar El Sokhna", location: "العين السخنة", description: "موقع مميز وقرب من طريق السويس", lat: 29.73973437508365, lng: 32.39749281639181 },
    { id: 48, name: "La Serena Mini Egypt", location: "العين السخنة", description: "تصميم مستوحى من معالم مصر", lat: 29.75294356058835, lng: 32.39474181639156 },
];

// 1. تهيئة الخريطة (مركز الخريطة تم تعديله ليناسب العين السخنة)
const map = L.map('map').setView([29.4, 32.5], 10); 

// 2. تعريف طبقات الأساس (Base Layers) المختلفة
const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
});

const positronLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
});

const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    maxZoom: 18
});

// إضافة طبقة CartoDB Positron كطبقة أساسية افتراضية
positronLayer.addTo(map);


// 3. تعريف أيقونة مخصصة للمشاريع (Custom Marker)
const customProjectIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png', 
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: 'https://unpkg.com/leaflet/dist/images/marker-shadow.png',
    shadowSize: [41, 41]
});


// لتخزين الـ Markers بحيث يمكننا الوصول إليها لاحقاً
const projectMarkers = {};

// عناصر الـ DOM للوحة التفاصيل
const projectsListDiv = document.getElementById('projects-list');
const detailPanel = document.getElementById('project-detail-panel');
const panelTitle = document.getElementById('panel-title');
const panelLocation = document.getElementById('panel-location');
const panelDescription = document.getElementById('panel-description');

// 4. دالة إضافة المشاريع إلى الـ Side Bar وإلى الخريطة
function renderProjects() {
    projects.forEach(project => {
        // إنشاء عنصر المشروع في الـ Side Bar
        const projectItem = document.createElement('div');
        projectItem.classList.add('project-item');
        projectItem.setAttribute('data-id', project.id);
        projectItem.innerHTML = `
            <h3>${project.name}</h3>
            <p>${project.location}</p>
        `;
        projectItem.addEventListener('click', () => flyToProject(project.id));
        projectsListDiv.appendChild(projectItem);

        // إنشاء Marker على الخريطة باستخدام الأيقونة المخصصة
        const marker = L.marker([project.lat, project.lng], { icon: customProjectIcon })
            .addTo(map)
            .bindPopup(`<b>${project.name}</b><br>${project.location}`);

        marker.on('click', () => {
            flyToProject(project.id);
        });

        projectMarkers[project.id] = marker;
    });

    // 5. إضافة عنصر التحكم في الطبقات هنا (Layer Control)
    // طبقات الأساس المتاحة
    const baseLayers = {
        "تصميم نظيف (Carto)": positronLayer,
        "خريطة الشوارع (OSM)": osmLayer,
        "صور الأقمار الصناعية (Esri)": satelliteLayer
    };

    // مجموعة Markers الخاصة بالمشاريع كـ Overlays
    const overlayLayers = {
        "عرض المشاريع": L.layerGroup(Object.values(projectMarkers)) // جمع كل Markers في طبقة واحدة
    };
    
    // إضافة أداة التحكم في الطبقات إلى الخريطة
    L.control.layers(baseLayers, overlayLayers).addTo(map);
}

// 6. دالة FlyTo وعرض التفاصيل (تبقى كما هي)
function flyToProject(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (project) {
        // FlyTo التأثير السلس
        map.flyTo([project.lat, project.lng], 13, { 
            duration: 1.5
        });

        // فتح الـ PopUp على Marker
        const marker = projectMarkers[projectId];
        if (marker) {
            marker.openPopup();
        }

        // تحديث وعرض لوحة التفاصيل
        panelTitle.textContent = project.name;
        panelLocation.textContent = `الموقع: ${project.location}`;
        panelDescription.textContent = project.description;
        detailPanel.style.display = 'block';
    }
}

// 7. دالة إخفاء لوحة التفاصيل (تبقى كما هي)
window.hideDetailPanel = function() {
    detailPanel.style.display = 'none';
}

// عند تحميل محتوى الـ DOM، ابدأ بعرض المشاريع
document.addEventListener('DOMContentLoaded', renderProjects);


// ... (الكود السابق) ...

// **********************************************
// ** تحديث منطق التحكم في الشريط الجانبي **
// **********************************************

window.toggleSidebar = function() {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebar-toggle-btn');
    const icon = toggleBtn.querySelector('i');

    if (sidebar.classList.contains('open')) {
        // إغلاق الشريط الجانبي
        sidebar.classList.remove('open');
        sidebar.classList.add('closed');
        icon.classList.remove('fa-times'); // أيقونة X (للإغلاق)
        icon.classList.add('fa-bars');    // أيقونة قائمة (للفتح)
        
    } else {
        // فتح الشريط الجانبي
        sidebar.classList.remove('closed');
        sidebar.classList.add('open');
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    }
    
    // تحديث حجم الخريطة بعد حركة الفتح/الإغلاق
    setTimeout(() => {
        map.invalidateSize();
    }, 300); 
}

// ... (بقية الكود تبقى كما هي) ...

// 7. دالة إخفاء لوحة التفاصيل (تبقى كما هي)
window.hideDetailPanel = function() {
    detailPanel.style.display = 'none';
}

// عند تحميل محتوى الـ DOM، ابدأ بعرض المشاريع
document.addEventListener('DOMContentLoaded', renderProjects);