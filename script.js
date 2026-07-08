// ================================================================
// 1. SECURITY & DOMAIN LOCK (UNTOUCHED - ANTI-THEFT)
// ================================================================
(function () {
    const _0xValidHost = "anshkumargupta24052010-ship-it.github.io";
    const _0xFinalHost = "";
    const currentHost = window.location.hostname;

    if (currentHost !== _0xValidHost && currentHost !== _0xFinalHost && currentHost !== "localhost" && currentHost !== "127.0.0.1") {
        triggerTrap("UNAUTHORIZED_DOMAIN_THEFT");
    }

    function triggerTrap(reason) {
        console.clear();
        for (let i = 0; i < 100; i++) { console.error("🚨 BAAP BAAP HOTA HAI! 🚨 STOP STEALING MY CODE."); }
        document.documentElement.innerHTML = `
            <div style="background:#FDFBF7; color:#ff3333; height:100vh; display:flex; flex-direction:column; justify-content:center; align-items:center; font-family:monospace; text-align:center; padding:20px;">
                <h1 style="font-size:3rem; margin-bottom:10px; color:#1A2B32;">⚠️ CORE CORRUPTION ERROR [${reason}]</h1>
                <p style="color:#5A656B; font-size:1.2rem;">Kernel execution halted. Security handshake failed.</p>
                <p style="color:#C5A059; margin-top:30px; font-size:0.8rem;">Developed by Ansh Kumar Gupta. Access Denied.</p>
            </div>
        `;
        while (true) { debugger; }
    }
})();

// Shortcuts & Right Click Block
document.addEventListener('contextmenu', event => event.preventDefault());
document.onkeydown = function (e) {
    if (e.keyCode == 123) return false;
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false;
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false;
};

// ================================================================
// 2. LUCIDE ICONS
// ================================================================
function initLucide() {
    if (typeof lucide !== 'undefined') { lucide.createIcons(); }
}
initLucide();

// ================================================================
// 3. DATA (ROOM_GALLERY_DATABASE & REFRESHMENT)
// ================================================================
const MEAL_PLAN_LABELS = {
    EP: "Room Only",
    CP: "+ Breakfast",
    MAP: "+ Breakfast & Dinner",
    AP: "+ All Meals"
};

const ROOM_GALLERY_DATABASE = {
    "The Maharaja Suite": {
        images: ["assets/maharaja suit.jpg", "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"],
        area: "📐 Area: 850 Sq Ft", capacity: "👥 Max Guests: 3 Adults",
        desc: "The absolute pinnacle of high palace living. Features high-canopy royal architecture bedding layout, automated ambient gold lights, and an expansive private view deck.",
        amenities: ["👑 Private Jacuzzi System", "👔 24/7 Royal Butler Support", "🍷 Gold Leaf Welcome Kit", "📶 High-Speed Enterprise WiFi", "❄️ Climatized Thermal AC"],
        rates: { EP: 6000, CP: 6500, MAP: 7500, AP: 8500 }
    },
    "The Maharani Suite": {
        images: ["assets/maharani.JPG", "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&q=80"],
        area: "📐 Area: 750 Sq Ft", capacity: "👥 Max Guests: 3 Adults",
        desc: "Impeccably tailored layout embodying pure aesthetic sophistication. Adorned with delicate vintage structures and custom velvet seating.",
        amenities: ["🌹 Fresh Flower Dressing", "🛏️ King Size Canopy Bed", "☕ Premium Espresso Station", "🧖 Complimentary Spa Coupons"],
        rates: { EP: 5500, CP: 6000, MAP: 7000, AP: 8000 }
    },
    "Executive Suite": {
        images: ["assets/executive suit.JPG", "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80"],
        area: "📐 Area: 600 Sq Ft", capacity: "👥 Max Guests: 2 Adults",
        desc: "Where classic palatial aesthetics perfectly match contemporary corporate performance needs.",
        amenities: ["💼 Ergonomic Workspace Grid", "📶 Ultra-Fast 500Mbps WiFi", "🛋️ Premium Silk Sofa Lounge", "📺 55 inch Smart Entertainment Hub"],
        rates: { EP: 4500, CP: 5000, MAP: 5800, AP: 6500 }
    },
    "Interconnecting Rooms": {
        images: ["assets/interconnecting rooms .jpeg", "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=600&q=80"],
        area: "📐 Area: 1100 Sq Ft", capacity: "👥 Max Guests: 6 Family Members",
        desc: "Perfect structural design choice for families travelling together. Connected interior safety doors maintain closeness.",
        amenities: ["🚪 Dual Privacy Interlock", "👨‍👩‍👧 Family Lounge Zones", "📺 Multiple Smart Screen Blocks", "🍼 Kids Care Setup Kits On Request"],
        rates: { EP: 7000, CP: 7500, MAP: 8500, AP: 9500 }
    },
    "Cottages": {
        images: ["assets/cottage.avif", "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=600&q=80"],
        area: "📐 Area: 700 Sq Ft", capacity: "👥 Max Guests: 2 Adults",
        desc: "Detached private architectural luxury villas bounded by deep botanical garden lanes.",
        amenities: ["🌳 Individual Green Courtyard", "☕ Outdoor Sit-Out Verandah", "🌅 Early Sunrise Panorama view", "🪵 Real Wood Accent Interiors"],
        rates: { EP: 5000, CP: 5500, MAP: 6300, AP: 7000 }
    },
    "Premium Deluxe": {
        images: ["assets/premium deluxe.JPG"], area: "📐 Area: 520 Sq Ft", capacity: "👥 Max Guests: 3 Adults",
        desc: "Finely balanced combinations of luxury marble works and functional premium fittings.",
        amenities: ["🛏️ Spaced Layout Concept", "🚿 Rain Jet Overhead Showers", "🔒 Digital Electronic Safety Vault", "🍇 Seasoned Fruit Platters Daily"],
        rates: { EP: 4000, CP: 4500, MAP: 5200, AP: 5800 }
    },
    "Deluxe Rooms": {
        images: ["assets/deuluxe .JPG"], area: "📐 Area: 450 Sq Ft", capacity: "👥 Max Guests: 2 Adults",
        desc: "Cozy spaces providing absolute peace and standard royal architecture comfort.",
        amenities: ["🛏️ Queen Size Comfort Bedding", "📶 Free High-Tier WiFi Link", "☕ Mini Bar & Refreshment Deck", "👔 Integrated Laundry Services"],
        rates: { EP: 3000, CP: 3500, MAP: 4200, AP: 4800 }
    },
    "Executive": {
        images: ["assets/heritage executive.jpeg"], area: "📐 Area: 580 Sq Ft", capacity: "👥 Max Guests: 2 Adults",
        desc: "A highly distinct heritage ambience designed carefully to preserve historical spatial geometry.",
        amenities: ["🛋️ Royal Hand-Woven Carpets", "❄️ Individual Climate Controls", "🍍 Assorted Welcome Treats", "👔 Pressed Suit Valet Delivery"],
        rates: { EP: 3500, CP: 4000, MAP: 4700, AP: 5300 }
    },
    "Wedika Hall": {
        images: ["assets/vedika.jpg", "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80"],
        area: "📐 Capacity: 400+ Guests", capacity: "🎪 Indoor Air-Conditioned Hall",
        desc: "Fitted beautifully with towering crystal chandeliers and hand-carved panels.",
        amenities: ["💡 Custom Dimming Ambiance Lights", "❄️ Central High-Tonnage HVAC", "🎵 High-Fidelity Sound Grid", "🍽️ Master Chef Catering Wings"]
    },
    "Emerald Hall": {
        images: ["assets/emerald.png"], area: "📐 Capacity: 250+ Guests", capacity: "🎪 Premium Banquet Floor",
        desc: "Sleek imperial finishing ideal for exquisite corporate conferences and receptions.",
        amenities: ["✨ Emerald Accent Architecture", "🎤 Professional Cordless Audio Gear", "❄️ Full Air Condition Security", "🍽️ Multi-Cuisine Dining Formats"]
    },
    "Sapphire Hall": {
        images: ["assets/sapphire.png"], area: "📐 Capacity: 150+ Guests", capacity: "🎪 Mid Size Luxury Hall",
        desc: "Charming space designed for intimate pre-wedding functions and business strategy operations.",
        amenities: ["🎵 Dynamic DJ Audio System Layout", "🎤 Stage Microphones & Podium", "📸 Custom Photo Op Installations", "🍽️ Gourmet Food Catering Support"]
    },
    "Royale Front Lawn": {
        images: ["assets/royale-lawn.png", "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=600&q=80"],
        area: "📐 Capacity: 1200+ Guests", capacity: "🌳 Open Air Outdoor Ground",
        desc: "Massive lush green royal lawns for multi-thousand gathering mega weddings.",
        amenities: ["🚗 Expansive Valet Parking Zones", "🎪 Custom Mega Truss Setup Space", "📸 Cinematic Backdrop Sceneries", "🔌 High-Load Power Backup Line"]
    },
    "Helipad Lawn": {
        images: ["assets/helipad-lawn.png"], area: "📐 Capacity: 2000+ Guests", capacity: "🚁 Premium VIP Ground Area",
        desc: "The largest VIP hosting ground area, directly supporting helicopter arrivals.",
        amenities: ["🚁 Active Legal Helicopter Landing Zone", "🎪 Limitless Custom Setup Margins", "🌅 Sweeping Scenic Mountain Vistas", "📸 High-Budget Production Ready Grid"]
    },
    "Go Karting": {
        images: ["assets/go-kart.jpg", "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80"],
        area: "🏁 Track: Professional Curved Link", capacity: "🏎️ Fleet: High CC Karts",
        desc: "Satisfy your pure speed rush on an ultra-engineered high-traction racing circuit.",
        amenities: ["🏎️ Specialized Aero Racing Karts", "🪖 FIA Approved Helmet & Gear Kits", "🏁 Electronic Laser Speed Timers", "👥 Organized Crew Track Supervisors"]
    },
    "Pool": {
        images: ["https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=600&q=80"],
        area: "🏊 Type: Ozone Purified Crystal Pool", capacity: "🌴 Access: Daily Guest Slots",
        desc: "Relax in temperature-regulated pristine azure waters or lounge under exotic umbrellas.",
        amenities: ["🏊 Advanced Multi-Layer Water Filters", "🌴 Sunbeds & Wooden Towel Decks", "🍹 Fresh Mocktail Bar Counter Nearby", "👨‍👩‍👧 Dedicated Secure Kids Pool Tank"]
    },
    "Game Zone": {
        images: ["assets/GAME ZONE.jpeg"], area: "🎮 Tech: Next Gen VR Hub", capacity: "🕹️ Stations: 20+ Active Cabinets",
        desc: "Ultimate electronic indoor playground with massive multi-player arcade networks.",
        amenities: ["🎮 Immersive VR Headset Stations", "🕹️ Vintage Mechanical Arcade Cabinets", "🎯 Professional Pool & Dart Boards", "🏆 Fun Prize Exchange Systems"]
    },
    "Rain Dance": {
        images: ["assets/rain-dance.jpg"], area: "💦 Setup: High-Pressure Mist Array", capacity: "🎵 Track: Live DJ Audio Link",
        desc: "Groove under artificial rain with massive sound systems and dynamic laser displays.",
        amenities: ["💦 Pure High-Pressure Treated Water Jets", "🎵 Powerful Bass Subwoofer Audio Layout", "🌈 Sync Laser Strobe Lighting Effects", "🕺 Slip-Resistant Safety Floor Matrix"]
    }
};

const REFRESHMENT_ITEMS = {
    'Velvet Lounge & Bar': {
        images: ['assets/bar.JPG'],
        desc: 'Step into an aura of liquid luxury with our mixology brews.',
        amenities: ['💎 Premium Cigar Lounge Access', '🎧 International Resident DJ Sets', '🍷 Rare Vintage Wine Cellar', '🍢 Gourmet Gold-Plated Finger Food']
    },
    'Palace Saloon & Spa': {
        images: ['https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80'],
        desc: 'Rejuvenate your body with certified Ayurvedic therapies.',
        amenities: ['🧖 Heated Organic Steam Rooms', '🍵 Post-Therapy Herbal Jasmine Tea', '🎵 Ambient Healing Soundscapes', '🌿 100% Certified Organic Oils']
    }
};

// ================================================================
// 4. STRICT VIEW SWITCHING (HIDE ALL, SHOW TARGET)
// ================================================================
let currentView = 'home';

window.switchView = function(viewId) {
    if (viewId === currentView) return;

    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
        view.style.display = 'none';
    });

    // Show target
    const target = document.getElementById('view-' + viewId);
    if (target) {
        target.classList.add('active');
        target.style.display = 'block';
    }

    // Update active nav links
    document.querySelectorAll('#desktop-nav a, #mobile-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('onclick') && link.getAttribute('onclick').includes("'" + viewId + "'")) {
            link.classList.add('active');
        }
    });

    currentView = viewId;

    // If switching to home, re-init scroll animations
    if (viewId === 'home') {
        setTimeout(() => {
            initRevealObserver();
        }, 100);
    }
};

window.closeMobileMenu = function() {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
        menu.classList.remove('open');
        menu.style.display = 'none';
    }
};

// ================================================================
// 5. DYNAMIC ALTERNATING Z-PATTERN ENGINE (exact flex classes)
// ================================================================

function createZCard(itemKey, data, type, index) {
    const isEven = index % 2 === 0;
    const img = data.images[0] || '';
    const desc = data.desc || '';
    const area = data.area || '';
    const capacity = data.capacity || '';
    const price = data.rates ? '₹' + Object.values(data.rates)[0].toLocaleString('en-IN') + ' / night' : '';
    const priceHTML = price ? `<div class="price-tag">${price}</div>` : '';

    // Base class: always flex-col on mobile, flex-row on md+, plus conditional reverse for odd
    const baseClass = 'flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full my-12';
    // For odd index, add the reverse class
    const rowReverse = index % 2 === 1 ? ' md:flex-row-reverse' : '';
    const wrapperClass = baseClass + rowReverse;

    const imageBlock = `
        <div class="w-full md:w-1/2">
            <div class="relative overflow-hidden aspect-[4/3] bg-[#DED5C0] rounded">
                <img src="${img}" alt="${itemKey}" class="w-full h-full object-cover" onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
            </div>
        </div>
    `;

    const textBlock = `
        <div class="w-full md:w-1/2">
            <h3 class="text-2xl font-semibold mb-1 font-display">${itemKey}</h3>
            ${area ? `<div class="text-sm text-[#5A5348] mb-2">${area} | ${capacity}</div>` : ''}
            <div class="w-10 h-0.5 bg-[#B4863E] opacity-50 my-3"></div>
            <p class="text-[#4A4038] text-sm leading-relaxed font-light">${desc}</p>
            ${priceHTML}
            <span class="inline-block mt-4 px-4 py-2 border border-[#B4863E] text-xs uppercase tracking-wider text-[#2A2420] cursor-pointer hover:bg-[#B4863E] hover:text-[#FBF8F2] transition-all duration-300" onclick="openSplitShowcase('${type}','${itemKey}')">View Details</span>
        </div>
    `;

    return `<div class="${wrapperClass}">${imageBlock}${textBlock}</div>`;
}

function populateView(viewId, contentHTML) {
    const container = document.getElementById('view-' + viewId);
    if (!container) return;
    container.innerHTML = contentHTML;
}

// ----- Builders for each view -----
function buildRoomsContent() {
    const keys = Object.keys(ROOM_GALLERY_DATABASE).filter(key =>
        !['Wedika Hall','Emerald Hall','Sapphire Hall','Royale Front Lawn','Helipad Lawn',
          'Go Karting','Pool','Game Zone','Rain Dance'].includes(key)
    );
    const cards = keys.map((key, idx) => createZCard(key, ROOM_GALLERY_DATABASE[key], 'room', idx)).join('');
    return `
        <div class="p-side py-12">
            <div class="page-header text-center mb-10">
                <span class="tracked gold-text text-[12px] font-medium tracking-[0.25em]">Accommodation</span>
                <h2 class="display text-4xl font-medium tracking-[-0.01em]">Luxury Suites & Rooms</h2>
                <div class="gold-line mx-auto mt-4"></div>
            </div>
            <div class="max-w-5xl mx-auto">${cards}</div>
        </div>
    `;
}

function buildBanquetContent() {
    const keys = ['Wedika Hall','Emerald Hall','Sapphire Hall','Royale Front Lawn','Helipad Lawn'];
    const cards = keys.map((key, idx) => createZCard(key, ROOM_GALLERY_DATABASE[key], 'banquet', idx)).join('');
    return `
        <div class="p-side py-12">
            <div class="page-header text-center mb-10">
                <span class="tracked gold-text text-[12px] font-medium tracking-[0.25em]">Celebrations</span>
                <h2 class="display text-4xl font-medium tracking-[-0.01em]">Royal Wedding & Event Venues</h2>
                <div class="gold-line mx-auto mt-4"></div>
            </div>
            <div class="max-w-5xl mx-auto">${cards}</div>
        </div>
    `;
}

function buildActivitiesContent() {
    const keys = ['Go Karting','Pool','Game Zone','Rain Dance'];
    const cards = keys.map((key, idx) => createZCard(key, ROOM_GALLERY_DATABASE[key], 'funzone', idx)).join('');
    return `
        <div class="p-side py-12">
            <div class="page-header text-center mb-10">
                <span class="tracked gold-text text-[12px] font-medium tracking-[0.25em]">Entertainment</span>
                <h2 class="display text-4xl font-medium tracking-[-0.01em]">Palace Fun Zone</h2>
                <div class="gold-line mx-auto mt-4"></div>
            </div>
            <div class="max-w-5xl mx-auto">${cards}</div>
        </div>
    `;
}

function buildRefreshmentContent() {
    const items = REFRESHMENT_ITEMS;
    const cards = Object.keys(items).map((key, idx) => {
        const data = items[key];
        const img = data.images[0] || '';
        const isEven = idx % 2 === 0;
        const baseClass = 'flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full my-12';
        const rowReverse = isEven ? '' : ' md:flex-row-reverse';
        const wrapperClass = baseClass + rowReverse;
        const imageBlock = `
            <div class="w-full md:w-1/2">
                <div class="relative overflow-hidden aspect-[4/3] bg-[#DED5C0] rounded">
                    <img src="${img}" alt="${key}" class="w-full h-full object-cover" onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
                </div>
            </div>
        `;
        const textBlock = `
            <div class="w-full md:w-1/2">
                <h3 class="text-2xl font-semibold mb-1 font-display">${key}</h3>
                <div class="w-10 h-0.5 bg-[#B4863E] opacity-50 my-3"></div>
                <p class="text-[#4A4038] text-sm leading-relaxed font-light">${data.desc}</p>
                <span class="inline-block mt-4 px-4 py-2 border border-[#B4863E] text-xs uppercase tracking-wider text-[#2A2420] cursor-pointer hover:bg-[#B4863E] hover:text-[#FBF8F2] transition-all duration-300" onclick="openBookingModal('${key}')">Reserve</span>
            </div>
        `;
        return `<div class="${wrapperClass}">${imageBlock}${textBlock}</div>`;
    }).join('');
    return `
        <div class="p-side py-12">
            <div class="page-header text-center mb-10">
                <span class="tracked gold-text text-[12px] font-medium tracking-[0.25em]">Dine & Rejuvenate</span>
                <h2 class="display text-4xl font-medium tracking-[-0.01em]">Velvet Lounge, Bar & Luxury Spa</h2>
                <div class="gold-line mx-auto mt-4"></div>
            </div>
            <div class="max-w-5xl mx-auto">${cards}</div>
        </div>
    `;
}

function buildAboutUsContent() {
    return `
        <div class="p-side py-12">
            <div class="page-header text-center mb-10">
                <span class="tracked gold-text text-[12px] font-medium tracking-[0.25em]">Our Story</span>
                <h2 class="display text-4xl font-medium tracking-[-0.01em]">About Sargawa</h2>
                <div class="gold-line mx-auto mt-4"></div>
            </div>
            <div class="max-w-3xl mx-auto text-[#5A5348] leading-relaxed font-light">
                <p>Sargawa Palace Resort is a heritage hotel nestled in the heart of Rajasthan. Our family has preserved this estate for over three centuries, and we now invite guests to experience the royalty, tranquility, and timeless elegance of our home.</p>
                <p class="mt-4">Every stone, every carving, and every garden tells a story of the Rathore dynasty. We are committed to sustainable luxury, preserving our traditions while offering world-class hospitality.</p>
                <p class="mt-4">Our team is dedicated to making every stay memorable, from the moment you arrive at our gates to the final farewell. We look forward to welcoming you to Sargawa.</p>
            </div>
        </div>
    `;
}

function buildBlogsContent() {
    return `
        <div class="p-side py-12">
            <div class="page-header text-center mb-10">
                <span class="tracked gold-text text-[12px] font-medium tracking-[0.25em]">Local Explorer Guide</span>
                <h2 class="display text-4xl font-medium tracking-[-0.01em]">Nearest Attractions From Ambikapur</h2>
                <div class="gold-line mx-auto mt-4"></div>
            </div>
            <div class="alternate-layout-container">
                <div class="alt-row">
                    <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="Mainpat Hills" class="alt-img">
                    <div class="alt-text">
                        <h3>Mainpat (The Shimla of CG)</h3>
                        <p>Experience mesmerizing viewpoints like Tiger Point and Ulta Pani. Bounded by deep green valleys, majestic waterfalls, and cold weather, Mainpat offers a serene hill-station escape unique to the region.</p>
                    </div>
                </div>
                <div class="alt-row img-right">
                    <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80" alt="Tatpani Hot Springs" class="alt-img">
                    <div class="alt-text">
                        <h3>Tatpani Hot Springs</h3>
                        <p>A natural marvel renowned for its heavy sulfur hot water channels. Visitors flock to witness this geothermal spring that continuously flows throughout the year, believed to possess rich healing medicinal values.</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function buildSustainabilityContent() {
    return `
        <div class="p-side py-12">
            <div class="page-header text-center mb-10">
                <span class="tracked gold-text text-[12px] font-medium tracking-[0.25em]">Green Sanctuary</span>
                <h2 class="display text-4xl font-medium tracking-[-0.01em]">Our Eco-Palace Commitments</h2>
                <div class="gold-line mx-auto mt-4"></div>
            </div>
            <div class="alternate-layout-container">
                <div class="alt-row">
                    <div class="icon-box">☀️</div>
                    <div class="alt-text">
                        <h3>100% Solar Energy</h3>
                        <p>The entire resort operates beautifully using green solar power fields. We minimize carbon emissions while sustaining our bright high-end palace landscape illuminations cleanly.</p>
                    </div>
                </div>
                <div class="alt-row img-right">
                    <div class="icon-box">🌧️</div>
                    <div class="alt-text">
                        <h3>Rainwater Harvesting</h3>
                        <p>Integrated channel systems effectively capture monsoon rain to nurture our wide organic royal gardens, preventing resource depletion and restoring natural aquifers gracefully.</p>
                    </div>
                </div>
                <div class="alt-row">
                    <div class="icon-box">👑</div>
                    <div class="alt-text">
                        <h3>Women Empowerment</h3>
                        <p>Actively creating sustainable growth by training local women leaders in hospitality roles. We believe true heritage care flourishes when our local community rises together.</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function buildVirtualTourContent() {
    return `
        <div class="p-side py-12">
            <div class="page-header text-center mb-10">
                <span class="tracked gold-text text-[12px] font-medium tracking-[0.25em]">Immersive 360</span>
                <h2 class="display text-4xl font-medium tracking-[-0.01em]">Interactive Palace Walkthrough</h2>
                <div class="gold-line mx-auto mt-4"></div>
            </div>
            <div class="text-center py-12 border-2 border-dashed border-[#B4863E] bg-[#FAF6ED] rounded">
                <h3 class="display text-3xl font-medium">Launch Virtual Tour Window</h3>
                <p class="text-[#5A5348] mt-4 mb-6 font-light">Step into a realistic high-definition 360° virtual system.</p>
                <button class="btn-primary" onclick="alert('Starting HD 360° Palace Virtual Stream Engine...')">Start Virtual Tour</button>
            </div>
        </div>
    `;
}

function buildReachUsContent() {
    return `
        <div class="p-side py-12">
            <div class="page-header text-center mb-10">
                <span class="tracked gold-text text-[12px] font-medium tracking-[0.25em]">Navigation Map</span>
                <h2 class="display text-4xl font-medium tracking-[-0.01em]">Locate The Palace Resort</h2>
                <div class="gold-line mx-auto mt-4"></div>
            </div>
            <div class="reach-grid max-w-6xl mx-auto">
                <div class="reach-map">
                    <iframe src="https://maps.google.com/maps?q=Sargawa,%20Ambikapur,%20Chhattisgarh&t=&z=13&ie=UTF8&iwloc=&output=embed" width="100%" height="100%" style="border:0;min-height:320px;" allowfullscreen="" loading="lazy"></iframe>
                </div>
                <div class="reach-details">
                    <div class="gold-accent">📍 Royal Address</div>
                    <h3>Sargawa Estate</h3>
                    <div class="detail-row">
                        <div class="icon">🏛️</div>
                        <div class="info">
                            <div class="label">Address</div>
                            <div class="value">Sargawa Estate, Udaipur Road, Rajasthan, India</div>
                        </div>
                    </div>
                    <div class="detail-row">
                        <div class="icon">📞</div>
                        <div class="info">
                            <div class="label">Phone</div>
                            <div class="value">+91 00000 00000</div>
                        </div>
                    </div>
                    <div class="detail-row">
                        <div class="icon">✉️</div>
                        <div class="info">
                            <div class="label">Email</div>
                            <div class="value">stay@sargawapalace.com</div>
                        </div>
                    </div>
                    <div class="detail-row">
                        <div class="icon">🕐</div>
                        <div class="info">
                            <div class="label">Reservations</div>
                            <div class="value">Available 24/7 – we reply within a day</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ================================================================
// 6. INITIALIZE ON DOM READY
// ================================================================
document.addEventListener('DOMContentLoaded', function () {
    // Populate all dynamic views
    populateView('about-us', buildAboutUsContent());
    populateView('rooms', buildRoomsContent());
    populateView('banquet', buildBanquetContent());
    populateView('activities', buildActivitiesContent());
    populateView('refreshment', buildRefreshmentContent());
    populateView('blogs', buildBlogsContent());
    populateView('sustainability', buildSustainabilityContent());
    populateView('virtualtour', buildVirtualTourContent());
    populateView('reachus', buildReachUsContent());

    // Ensure only home is visible
    document.querySelectorAll('.view:not(#view-home)').forEach(view => {
        view.classList.remove('active');
        view.style.display = 'none';
    });

    initLucide();

    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function () {
            const isOpen = mobileMenu.classList.contains('open');
            if (isOpen) {
                mobileMenu.classList.remove('open');
                mobileMenu.style.display = 'none';
            } else {
                mobileMenu.classList.add('open');
                mobileMenu.style.display = 'flex';
            }
        });
    }

    // Word-by-word heading initializer
    const headingsConfig = [
        { el: document.querySelector("#legacy .reveal-heading"), text: "Three centuries of court life, opened to guests." },
        { el: document.querySelector("#suites .reveal-heading"), text: "Three ways to sleep in a palace" },
        { el: document.querySelector("#amenities .reveal-heading"), text: "Rituals of the court, preserved" },
        { el: document.querySelector("#gallery .reveal-heading"), text: "The palace, by golden hour" }
    ];
    headingsConfig.forEach(cfg => {
        if(!cfg.el) return;
        const words = cfg.text.split(" ");
        cfg.el.innerHTML = "";
        words.forEach((w, idx) => {
            cfg.el.innerHTML += `
                <span class="word-wrapper">
                    <span class="word-inner" style="transition-delay: ${idx * 55}ms">${w}</span>
                </span>
            `;
        });
    });

    // Intersection Observer for reveal elements
    const observerOptions = { threshold: 0.15 };
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    document.querySelectorAll(".reveal-element, .reveal-heading, .walkthrough-stage").forEach(el => {
        revealObserver.observe(el);
    });

    // Render reviews
    renderReviews();

    // Start scroll engine (defined below)
    // It runs automatically via requestAnimationFrame.
});

// ================================================================
// 7. SCROLL ENGINE – handles walkthrough, hero, progress, navbar, gallery
// ================================================================
const stageBlocks = document.querySelectorAll(".walk-stage-block");
const bulletElements = document.querySelectorAll("#walk-bullets div");
const walkthroughSection = document.getElementById("walkthrough");

function syncScrollCycles() {
    const sTop = window.scrollY;

    // Progress bar
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progressBar = document.getElementById("progress-bar");
    if (progressBar) {
        progressBar.style.width = maxScroll > 0 ? `${(sTop / maxScroll) * 100}%` : "0%";
    }

    // Navbar styling
    const navbar = document.getElementById("navbar");
    if (navbar) {
        if (sTop > 40) {
            navbar.className = "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-4 bg-[rgba(250,246,237,0.92)] backdrop-blur-[10px] border-b border-[rgba(183,138,69,0.25)] transition-all duration-400";
        } else {
            navbar.className = "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-7 bg-transparent border-b border-transparent transition-all duration-400";
        }
    }

    // Hero fade
    const heroFade = Math.max(1 - sTop / 700, 0);
    const heroContent = document.getElementById("hero-content");
    if (heroContent) {
        heroContent.style.transform = `translateY(${-sTop * 0.12}px)`;
        heroContent.style.opacity = heroFade;
    }
    const scrollIndicator = document.getElementById("hero-scroll-indicator");
    if (scrollIndicator) scrollIndicator.style.opacity = heroFade;

    // Walkthrough scrubbing
    if (walkthroughSection && stageBlocks.length > 0) {
        const walkRect = walkthroughSection.getBoundingClientRect();
        const vh = window.innerHeight;
        const totalWalkDist = walkRect.height + vh;
        const passedWalkDist = vh - walkRect.top;
        const walkProgress = Math.min(Math.max(passedWalkDist / totalWalkDist, 0), 1);

        const rawIndex = walkProgress * stageBlocks.length;
        const activeIndex = Math.min(Math.floor(rawIndex), stageBlocks.length - 1);
        const localT = rawIndex - activeIndex;

        stageBlocks.forEach((block, idx) => {
            const textLayer = block.querySelector(".text-layer-walk");
            const scalerLayer = block.querySelector(".img-scaler-layer");

            if (idx === activeIndex) {
                block.style.opacity = "1";
                block.style.zIndex = "2";
                if (textLayer) textLayer.style.transform = `translate(-50%, ${(1 - Math.min(localT * 2.5, 1)) * 30}px)`;
                if (textLayer) textLayer.style.opacity = Math.min(localT * 3, 1);
                if (scalerLayer) scalerLayer.style.transform = `scale(${1.12 - localT * 0.12})`;
            } else if (idx === activeIndex - 1) {
                const prevOpacity = Math.max(1 - localT * 2.2, 0);
                block.style.opacity = prevOpacity;
                block.style.zIndex = "1";
                if (textLayer) textLayer.style.opacity = prevOpacity;
                if (scalerLayer) scalerLayer.style.transform = `scale(1)`;
            } else {
                block.style.opacity = "0";
                block.style.zIndex = "1";
            }
        });

        bulletElements.forEach((bullet, idx) => {
            if (idx === activeIndex) {
                bullet.className = "w-[6px] h-[28px] rounded-[4px] bg-[#E7B97A] transition-all duration-300";
            } else {
                bullet.className = "w-[6px] h-[6px] rounded-[4px] bg-[rgba(250,246,237,0.35)] transition-all duration-300";
            }
        });
    }

    // Gallery parallax
    document.querySelectorAll(".gallery-parallax-block").forEach((imgBlock, i) => {
        const offset = i % 2 === 0 ? sTop * -0.008 : sTop * 0.008;
        imgBlock.style.transform = `translateY(${offset}px)`;
    });

    requestAnimationFrame(syncScrollCycles);
}
requestAnimationFrame(syncScrollCycles);

// ================================================================
// 8. REVEAL OBSERVER (placeholder)
// ================================================================
function initRevealObserver() {
    // Already set up in DOMContentLoaded; placeholder for re-init.
}

// ================================================================
// 9. SPLIT SHOWCASE MODAL
// ================================================================
window.openSplitShowcase = function (category, itemKey) {
    const data = ROOM_GALLERY_DATABASE[itemKey];
    if (!data) return;
    const modal = document.getElementById('splitShowcaseModal');
    if (!modal) return;

    document.getElementById('splitLabelTag').innerText = category.toUpperCase();
    document.getElementById('splitTitle').innerText = itemKey;
    document.getElementById('splitDescription').innerText = data.desc;
    document.getElementById('splitSpecArea').innerText = data.area;
    document.getElementById('splitSpecCap').innerText = data.capacity;

    const mainImg = document.getElementById('splitMainImg');
    mainImg.src = data.images[0];

    const thumbRow = document.getElementById('splitThumbnailsRow');
    thumbRow.innerHTML = '';
    data.images.forEach((img, idx) => {
        const thumb = document.createElement('img');
        thumb.src = img;
        thumb.className = 'thumb-img' + (idx === 0 ? ' active-thumb' : '');
        thumb.onclick = function () {
            mainImg.src = img;
            document.querySelectorAll('.thumb-row img').forEach(t => t.classList.remove('active-thumb'));
            thumb.classList.add('active-thumb');
        };
        thumbRow.appendChild(thumb);
    });

    const amenGrid = document.getElementById('splitAmenitiesGrid');
    amenGrid.innerHTML = '';
    data.amenities.forEach(amen => {
        amenGrid.innerHTML += `<div class="amenity-tag">⚜️ ${amen}</div>`;
    });

    const rateBox = document.getElementById('splitRateBox');
    const mealWrapper = document.getElementById('splitMealPlanWrapper');
    const mealGrid = document.getElementById('splitMealPlansGrid');
    const rateAmount = document.getElementById('splitRateAmount');

    if (data.rates) {
        rateBox.style.display = 'flex';
        mealWrapper.style.display = 'block';
        mealGrid.innerHTML = '';
        const plans = Object.keys(data.rates);
        plans.forEach((plan, idx) => {
            const price = data.rates[plan];
            mealGrid.innerHTML += `
                <div class="plan-card${idx === 0 ? ' active-plan' : ''}" data-plan="${plan}">
                    <div class="plan-code">${plan}</div>
                    <div class="plan-price">₹${price.toLocaleString('en-IN')}</div>
                    <div style="font-size:0.65rem; color:#5A5348;">${MEAL_PLAN_LABELS[plan] || ''}</div>
                </div>
            `;
        });
        rateAmount.innerText = '₹' + data.rates[plans[0]].toLocaleString('en-IN');
        window.currentSelectedMealPlan = plans[0];

        mealGrid.querySelectorAll('.plan-card').forEach(card => {
            card.onclick = function () {
                mealGrid.querySelectorAll('.plan-card').forEach(c => c.classList.remove('active-plan'));
                card.classList.add('active-plan');
                const plan = card.dataset.plan;
                rateAmount.innerText = '₹' + data.rates[plan].toLocaleString('en-IN');
                window.currentSelectedMealPlan = plan;
            };
        });
    } else {
        rateBox.style.display = 'none';
        mealWrapper.style.display = 'none';
    }

    document.getElementById('splitActionBookBtn').onclick = function () {
        closeSplitModal();
        let bookingKey = 'Stay / Room Booking';
        if (category === 'banquet') bookingKey = 'Wedding & Event';
        if (category === 'funzone') bookingKey = 'Fun Zone';
        setTimeout(() => openActualBookingForm(bookingKey), 250);
    };

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
};

window.closeSplitModal = function () {
    const modal = document.getElementById('splitShowcaseModal');
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }
};

window.trigger360View = function () {
    alert('🌌 Activating 360° VR Spherical Gyroscope Viewer Engine...');
};

// ================================================================
// 10. BOOKING FORM & EMAILJS
// ================================================================
emailjs.init({ publicKey: "PtLwII6_nH9AYUSKE" });

window.openActualBookingForm = function (type) {
    const modal = document.getElementById('bookingModal');
    const modalTitle = document.getElementById('modalTitle');
    const bookingType = document.getElementById('bookingType');
    const dynamicLabel = document.getElementById('dynamicLabel');
    const dynamicFieldContainer = document.getElementById('dynamicFieldContainer');

    if (!modal) return;
    bookingType.value = type;
    modalTitle.innerText = type;

    const inputStyle = 'width:100%; padding:0.7rem; background:#FBF8F2; border:1px solid #E6DCC8; color:#241F1A; font-family:Jost,sans-serif; outline:none;';
    if (type === 'Stay / Room Booking') {
        dynamicLabel.innerText = 'Select Suite Type';
        const rooms = Object.keys(ROOM_GALLERY_DATABASE).filter(key =>
            !['Wedika Hall','Emerald Hall','Sapphire Hall','Royale Front Lawn','Helipad Lawn',
              'Go Karting','Pool','Game Zone','Rain Dance'].includes(key)
        );
        dynamicFieldContainer.innerHTML = `
            <select id="dynamicInput" required style="${inputStyle}">
                ${rooms.map(r => `<option value="${r}">${r}</option>`).join('')}
            </select>
            <label style="display:block; font-size:0.7rem; text-transform:uppercase; letter-spacing:0.1em; color:#4A4038; margin-top:0.8rem;">Meal Plan</label>
            <select id="dynamicMealPlanInput" style="${inputStyle}">
                <option value="EP">EP - Room Only</option>
                <option value="CP">CP - Room + Breakfast</option>
                <option value="MAP">MAP - Room + Breakfast & Dinner</option>
                <option value="AP">AP - Room + All Meals</option>
            </select>
        `;
        if (window.currentSelectedMealPlan) {
            setTimeout(() => {
                const mealSelect = document.getElementById('dynamicMealPlanInput');
                if (mealSelect) mealSelect.value = window.currentSelectedMealPlan;
            }, 10);
        }
    } else if (type === 'Wedding & Event') {
        dynamicLabel.innerText = 'Estimated Gathering Size';
        dynamicFieldContainer.innerHTML = `<input type="number" id="dynamicInput" required min="50" placeholder="e.g., 200" style="${inputStyle}">`;
    } else {
        dynamicLabel.innerText = 'Number of Guests / Slots';
        dynamicFieldContainer.innerHTML = `<input type="number" id="dynamicInput" required min="1" placeholder="e.g., 2" style="${inputStyle}">`;
    }

    modal.classList.add('open');
};

window.closeBookingModal = function () {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.classList.remove('open');
        document.getElementById('royalBookingForm').reset();
    }
};

document.getElementById('royalBookingForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const submitBtn = this.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerText = 'Sending...';

    const templateParams = {
        booking_type: document.getElementById('bookingType').value,
        guest_name: document.getElementById('guestName').value,
        mobile_number: document.getElementById('mobileNumber').value,
        booking_date: document.getElementById('bookingDate').value,
        requirement: document.getElementById('dynamicInput') ? document.getElementById('dynamicInput').value : '',
        meal_plan: document.getElementById('dynamicMealPlanInput') ? document.getElementById('dynamicMealPlanInput').value : 'N/A'
    };

    emailjs.send('service_qniwe4r', 'template_cgv7y4y', templateParams)
        .then(() => {
            alert('✅ Your Royal Booking request has been submitted successfully!');
            closeBookingModal();
            closeSplitModal();
            submitBtn.disabled = false;
            submitBtn.innerText = 'Submit Request';
        })
        .catch((error) => {
            console.error(error);
            alert('❌ Failed to send booking request. Please check your network.');
            submitBtn.disabled = false;
            submitBtn.innerText = 'Submit Request';
        });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        if (e.target.id === 'bookingModal') closeBookingModal();
        if (e.target.id === 'splitShowcaseModal') closeSplitModal();
    }
});

// ================================================================
// 11. REVIEW SYSTEM (Chronicles of Patronage)
// ================================================================
let reviews = JSON.parse(localStorage.getItem('reviews')) || [
    { name: "Rahul Sharma", rating: 5, comment: "Excellent hospitality and luxurious light royal experience." },
    { name: "Priya Verma", rating: 4, comment: "Beautiful palace resort and amazing helpful staff." }
];
let editIndex = -1;

function saveReviews() {
    localStorage.setItem('reviews', JSON.stringify(reviews));
}

function renderReviews() {
    const container = document.getElementById('reviewsContainer');
    if (!container) return;
    container.innerHTML = '';

    let total = 0;
    reviews.forEach((review, index) => {
        total += Number(review.rating);
        container.innerHTML += `
            <div class="review-item-ledger">
                <div class="review-header">
                    <span>${review.name}</span>
                    <span class="review-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}</span>
                </div>
                <div class="review-text">${review.comment}</div>
                <div class="review-actions">
                    <button onclick="editReview(${index})">Edit</button>
                    <button class="delete" onclick="deleteReview(${index})">Delete</button>
                </div>
            </div>
        `;
    });

    const avg = reviews.length ? (total / reviews.length).toFixed(1) : '0';
    const avgEl = document.getElementById('averageRating');
    const totalEl = document.getElementById('totalReviews');
    const avgStarsEl = document.getElementById('averageStars');
    if (avgEl) avgEl.innerText = avg;
    if (totalEl) totalEl.innerText = reviews.length;
    if (avgStarsEl) {
        const rounded = Math.round(avg);
        avgStarsEl.innerHTML = '★'.repeat(rounded) + '☆'.repeat(5 - rounded);
    }
}

window.editReview = function (index) {
    editIndex = index;
    document.getElementById('reviewName').value = reviews[index].name;
    document.getElementById('reviewRating').value = reviews[index].rating;
    document.getElementById('reviewComment').value = reviews[index].comment;
    document.getElementById('reviewSubmitBtn').innerText = 'Update Review';
};

window.deleteReview = function (index) {
    if (confirm('Are you sure you want to delete this review?')) {
        reviews.splice(index, 1);
        saveReviews();
        renderReviews();
    }
};

document.getElementById('reviewSubmitBtn').addEventListener('click', function () {
    const name = document.getElementById('reviewName').value.trim();
    const rating = document.getElementById('reviewRating').value;
    const comment = document.getElementById('reviewComment').value.trim();
    if (!name || !comment) {
        alert('Please fill all fields.');
        return;
    }
    if (editIndex === -1) {
        reviews.unshift({ name, rating: Number(rating), comment });
    } else {
        reviews[editIndex] = { name, rating: Number(rating), comment };
        editIndex = -1;
        this.innerText = 'Submit Review';
    }
    saveReviews();
    renderReviews();
    document.getElementById('reviewName').value = '';
    document.getElementById('reviewComment').value = '';
    document.getElementById('reviewRating').value = '5';
});

window.openBookingModal = function (type) {
    openActualBookingForm(type);
};