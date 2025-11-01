// AI Platform Hub - Main JavaScript File

// Platform Data
const platforms = [
    {
        id: 'lmarena',
        name: 'LM Arena',
        description: 'Community-driven platform for comparing LLMs through blind side-by-side evaluations.',
        category: 'research',
        popularity: 95,
        features: 85,
        pricing: 100,
        url: 'https://lmarena.ai/',
        logo: 'resources/lmarena-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 92,
            'Speed': 88,
            'Cost Efficiency': 100,
            'Feature Richness': 75,
            'API Availability': 60,
            'Community Support': 95
        },
        tags: ['Research', 'Community', 'Comparison', 'Free']
    },
    {
        id: 'chatz',
        name: 'Chat.Z',
        description: 'Advanced AI chat platform with multi-model support and real-time collaboration features.',
        category: 'commercial',
        popularity: 75,
        features: 90,
        pricing: 70,
        url: 'https://chat.z.ai/',
        logo: 'resources/chathub-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 88,
            'Speed': 85,
            'Cost Efficiency': 75,
            'Feature Richness': 92,
            'API Availability': 85,
            'Community Support': 70
        },
        tags: ['Commercial', 'Multi-Model', 'Collaboration', 'Advanced']
    },
    {
        id: 'kimi',
        name: 'Kimi AI',
        description: 'Moonshot AI\'s conversational assistant with 128K token context window and advanced reasoning.',
        category: 'commercial',
        popularity: 85,
        features: 88,
        pricing: 80,
        url: 'https://www.kimi.com/chat',
        logo: 'resources/kimi-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 90,
            'Speed': 82,
            'Cost Efficiency': 85,
            'Feature Richness': 85,
            'API Availability': 80,
            'Community Support': 75
        },
        tags: ['Long Context', 'Reasoning', 'Chinese', 'Advanced']
    },
    {
        id: 'chathub',
        name: 'ChatHub',
        description: 'Multi-model AI chat interface allowing simultaneous conversations with different AI systems.',
        category: 'opensource',
        popularity: 70,
        features: 80,
        pricing: 90,
        url: 'https://app.chathub.gg/',
        logo: 'resources/chathub-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 82,
            'Speed': 88,
            'Cost Efficiency': 95,
            'Feature Richness': 78,
            'API Availability': 85,
            'Community Support': 80
        },
        tags: ['Open Source', 'Multi-Model', 'Free', 'Browser Extension']
    },
    {
        id: 'cloudflare',
        name: 'Cloudflare Workers AI',
        description: 'Serverless AI inference platform running on Cloudflare\'s global edge network.',
        category: 'commercial',
        popularity: 80,
        features: 85,
        pricing: 85,
        url: 'https://developers.cloudflare.com/workers-ai/',
        logo: 'resources/cloudflare-ai-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 85,
            'Speed': 95,
            'Cost Efficiency': 90,
            'Feature Richness': 80,
            'API Availability': 95,
            'Community Support': 75
        },
        tags: ['Edge Computing', 'Serverless', 'Enterprise', 'Global']
    },
    {
        id: 'nvidia',
        name: 'NVIDIA Nemotron',
        description: 'High-performance reasoning models with hybrid Mamba-Transformer architecture.',
        category: 'opensource',
        popularity: 75,
        features: 92,
        pricing: 85,
        url: 'https://build.nvidia.com/nvidia/nemotron-nano-12b-v2-vl',
        logo: 'resources/nvidia-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 92,
            'Speed': 90,
            'Cost Efficiency': 80,
            'Feature Richness': 88,
            'API Availability': 85,
            'Community Support': 70
        },
        tags: ['High Performance', 'Reasoning', 'Open Source', 'Enterprise']
    },
    {
        id: 'modelscope',
        name: 'ModelScope',
        description: 'Open-source Model-as-a-Service platform with 1000+ models for various AI tasks.',
        category: 'opensource',
        popularity: 65,
        features: 88,
        pricing: 95,
        url: 'https://modelscope.cn/',
        logo: 'resources/chathub-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 80,
            'Speed': 75,
            'Cost Efficiency': 100,
            'Feature Richness': 90,
            'API Availability': 85,
            'Community Support': 85
        },
        tags: ['Open Source', 'Chinese', '1000+ Models', 'Research']
    },
    {
        id: 'zenmux',
        name: 'ZenMux',
        description: 'AI chat settings and configuration platform for customized AI interactions.',
        category: 'commercial',
        popularity: 60,
        features: 75,
        pricing: 75,
        url: 'https://zenmux.ai/settings/chat',
        logo: 'resources/lmarena-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 78,
            'Speed': 82,
            'Cost Efficiency': 80,
            'Feature Richness': 75,
            'API Availability': 70,
            'Community Support': 65
        },
        tags: ['Configuration', 'Customization', 'Settings', 'Management']
    },
    {
        id: 'allenai-tulu',
        name: 'AllenAI Tulu',
        description: 'Research-focused AI models from the Allen Institute for AI with emphasis on safety and alignment.',
        category: 'research',
        popularity: 70,
        features: 82,
        pricing: 100,
        url: 'https://allenai.org/tulu',
        logo: 'resources/lmarena-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 85,
            'Speed': 78,
            'Cost Efficiency': 100,
            'Feature Richness': 80,
            'API Availability': 70,
            'Community Support': 80
        },
        tags: ['Research', 'Safety', 'Open Source', 'Academic']
    },
    {
        id: 'allenai-playground',
        name: 'AllenAI Playground',
        description: 'Interactive platform for experimenting with cutting-edge AI models and research.',
        category: 'research',
        popularity: 65,
        features: 85,
        pricing: 100,
        url: 'https://playground.allenai.org/',
        logo: 'resources/lmarena-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 82,
            'Speed': 75,
            'Cost Efficiency': 100,
            'Feature Richness': 85,
            'API Availability': 75,
            'Community Support': 75
        },
        tags: ['Research', 'Experimentation', 'Open Source', 'Interactive']
    },
    {
        id: 'chatgpt',
        name: 'OpenAI ChatGPT',
        description: 'Industry-leading conversational AI with GPT-4 capabilities and extensive features.',
        category: 'commercial',
        popularity: 100,
        features: 95,
        pricing: 70,
        url: 'https://chat.openai.com/',
        logo: 'resources/chathub-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 95,
            'Speed': 90,
            'Cost Efficiency': 70,
            'Feature Richness': 95,
            'API Availability': 95,
            'Community Support': 90
        },
        tags: ['Industry Leader', 'GPT-4', 'Commercial', 'Feature Rich']
    },
    {
        id: 'claude',
        name: 'Anthropic Claude',
        description: 'Advanced AI assistant with focus on safety, ethics, and long-form document analysis.',
        category: 'commercial',
        popularity: 90,
        features: 90,
        pricing: 75,
        url: 'https://claude.ai/',
        logo: 'resources/claude-logo.png',
        screenshot: 'resources/ai-interface-mockup.png',
        capabilities: {
            'Response Quality': 92,
            'Speed': 85,
            'Cost Efficiency': 75,
            'Feature Richness': 88,
            'API Availability': 90,
            'Community Support': 85
        },
        tags: ['Safety Focused', 'Long Context', 'Ethical AI', 'Document Analysis']
    }
];

// Global variables
let currentFilter = 'all';
let currentSort = 'name';
let filteredPlatforms = [...platforms];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize hero animations
    initHeroAnimations();
    
    // Initialize particle background
    initParticleBackground();
    
    // Initialize platform grid
    renderPlatformGrid();
    
    // Initialize performance chart
    initPerformanceChart();
    
    // Initialize carousel
    initCarousel();
    
    // Initialize quick access
    initQuickAccess();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize counter animations
    initCounterAnimations();
    
    // Setup event listeners
    setupEventListeners();
}

function initHeroAnimations() {
    // Typewriter effect for hero text
    const typed = new Typed('#typed-text', {
        strings: [
            'Compare AI Platforms',
            'Discover AI Solutions',
            'Find Your Perfect AI',
            'Explore AI Universe'
        ],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

function initParticleBackground() {
    // P5.js particle system
    new p5(function(p) {
        let particles = [];
        
        p.setup = function() {
            const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particle-container');
            canvas.style('position', 'absolute');
            canvas.style('top', '0');
            canvas.style('left', '0');
            canvas.style('z-index', '1');
            
            // Create particles
            for (let i = 0; i < 50; i++) {
                particles.push(new Particle(p));
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // Update and draw particles
            particles.forEach(particle => {
                particle.update();
                particle.display();
            });
            
            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const distance = p.dist(
                        particles[i].x, particles[i].y,
                        particles[j].x, particles[j].y
                    );
                    
                    if (distance < 150) {
                        p.stroke(0, 102, 255, p.map(distance, 0, 150, 50, 0));
                        p.strokeWeight(1);
                        p.line(
                            particles[i].x, particles[i].y,
                            particles[j].x, particles[j].y
                        );
                    }
                }
            }
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
        
        function Particle(p) {
            this.x = p.random(p.width);
            this.y = p.random(p.height);
            this.vx = p.random(-1, 1);
            this.vy = p.random(-1, 1);
            this.size = p.random(2, 6);
            
            this.update = function() {
                this.x += this.vx;
                this.y += this.vy;
                
                if (this.x < 0 || this.x > p.width) this.vx *= -1;
                if (this.y < 0 || this.y > p.height) this.vy *= -1;
            };
            
            this.display = function() {
                p.fill(0, 102, 255, 100);
                p.noStroke();
                p.ellipse(this.x, this.y, this.size);
            };
        }
    });
}

function renderPlatformGrid() {
    const grid = document.getElementById('platform-grid');
    if (!grid) return;
    
    // Filter platforms
    filteredPlatforms = platforms.filter(platform => {
        if (currentFilter === 'all') return true;
        return platform.category === currentFilter;
    });
    
    // Sort platforms
    filteredPlatforms.sort((a, b) => {
        switch (currentSort) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'popularity':
                return b.popularity - a.popularity;
            case 'features':
                return b.features - a.features;
            case 'pricing':
                return b.pricing - a.pricing;
            default:
                return 0;
        }
    });
    
    // Render grid
    grid.innerHTML = filteredPlatforms.map(platform => `
        <div class="platform-card card-hover rounded-xl p-6 cursor-pointer" onclick="openPlatformModal('${platform.id}')">
            <div class="flex items-center mb-4">
                <img src="${platform.logo}" alt="${platform.name}" class="w-12 h-12 rounded-lg mr-4" onerror="this.src='resources/chathub-logo.png'">
                <div>
                    <h3 class="text-lg font-semibold">${platform.name}</h3>
                    <div class="flex flex-wrap gap-1 mt-1">
                        ${platform.tags.slice(0, 2).map(tag => `
                            <span class="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded">${tag}</span>
                        `).join('')}
                    </div>
                </div>
            </div>
            <p class="text-gray-400 text-sm mb-4 line-clamp-3">${platform.description}</p>
            <div class="grid grid-cols-2 gap-4 mb-4">
                <div>
                    <div class="text-xs text-gray-500 mb-1">Popularity</div>
                    <div class="w-full bg-gray-700 rounded-full h-2">
                        <div class="bg-blue-500 h-2 rounded-full" style="width: ${platform.popularity}%"></div>
                    </div>
                </div>
                <div>
                    <div class="text-xs text-gray-500 mb-1">Features</div>
                    <div class="w-full bg-gray-700 rounded-full h-2">
                        <div class="bg-green-500 h-2 rounded-full" style="width: ${platform.features}%"></div>
                    </div>
                </div>
            </div>
            <div class="flex items-center justify-between">
                <span class="text-xs text-gray-500">${platform.category.charAt(0).toUpperCase() + platform.category.slice(1)}</span>
                <button class="text-blue-400 hover:text-blue-300 text-sm font-medium">Learn More →</button>
            </div>
        </div>
    `).join('');
    
    // Animate cards
    anime({
        targets: '.platform-card',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(100),
        duration: 600,
        easing: 'easeOutQuart'
    });
}

function initPerformanceChart() {
    const chartDom = document.getElementById('performance-chart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    // Prepare data for radar chart
    const indicators = [
        { name: 'Response Quality', max: 100 },
        { name: 'Speed', max: 100 },
        { name: 'Cost Efficiency', max: 100 },
        { name: 'Feature Richness', max: 100 },
        { name: 'API Availability', max: 100 },
        { name: 'Community Support', max: 100 }
    ];
    
    const seriesData = platforms.slice(0, 6).map(platform => ({
        name: platform.name,
        value: [
            platform.capabilities['Response Quality'],
            platform.capabilities['Speed'],
            platform.capabilities['Cost Efficiency'],
            platform.capabilities['Feature Richness'],
            platform.capabilities['API Availability'],
            platform.capabilities['Community Support']
        ]
    }));
    
    const option = {
        backgroundColor: 'transparent',
        title: {
            text: 'Platform Capability Comparison',
            textStyle: {
                color: '#ffffff',
                fontSize: 18
            },
            left: 'center'
        },
        legend: {
            data: platforms.slice(0, 6).map(p => p.name),
            textStyle: {
                color: '#ffffff'
            },
            bottom: 20
        },
        radar: {
            indicator: indicators,
            axisName: {
                color: '#ffffff'
            },
            splitLine: {
                lineStyle: {
                    color: '#374151'
                }
            },
            splitArea: {
                areaStyle: {
                    color: ['rgba(255,255,255,0.02)', 'rgba(255,255,255,0.05)']
                }
            }
        },
        series: [{
            name: 'Platform Capabilities',
            type: 'radar',
            data: seriesData,
            emphasis: {
                lineStyle: {
                    width: 4
                }
            }
        }],
        color: ['#0066ff', '#00ccff', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4']
    };
    
    myChart.setOption(option);
    
    // Responsive chart
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

function initCarousel() {
    const carousel = document.getElementById('platform-carousel');
    if (!carousel) return;
    
    // Generate carousel items
    const carouselList = carousel.querySelector('.splide__list');
    carouselList.innerHTML = platforms.map(platform => `
        <li class="splide__slide">
            <div class="bg-gray-800 rounded-xl p-6 mx-2">
                <img src="${platform.screenshot}" alt="${platform.name} interface" class="w-full h-48 object-cover rounded-lg mb-4" onerror="this.src='resources/ai-interface-mockup.png'">
                <div class="flex items-center mb-3">
                    <img src="${platform.logo}" alt="${platform.name}" class="w-8 h-8 rounded mr-3" onerror="this.src='resources/chathub-logo.png'">
                    <h3 class="text-lg font-semibold">${platform.name}</h3>
                </div>
                <p class="text-gray-400 text-sm mb-4">${platform.description}</p>
                <div class="flex flex-wrap gap-2 mb-4">
                    ${platform.tags.map(tag => `
                        <span class="text-xs px-2 py-1 bg-gray-700 text-gray-300 rounded">${tag}</span>
                    `).join('')}
                </div>
                <button onclick="window.open('${platform.url}', '_blank')" class="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-medium transition-colors">
                    Try ${platform.name}
                </button>
            </div>
        </li>
    `).join('');
    
    // Initialize Splide carousel
    new Splide('#platform-carousel', {
        type: 'loop',
        perPage: 3,
        perMove: 1,
        gap: '1rem',
        autoplay: true,
        interval: 3000,
        pauseOnHover: true,
        breakpoints: {
            768: {
                perPage: 1
            },
            1024: {
                perPage: 2
            }
        }
    }).mount();
}

function initQuickAccess() {
    const btn = document.getElementById('quick-access-btn');
    const menu = document.getElementById('quick-access-menu');
    
    if (!btn || !menu) return;
    
    // Generate quick access links
    menu.innerHTML = platforms.map(platform => `
        <a href="${platform.url}" target="_blank" class="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white transition-colors">
            <div class="flex items-center">
                <img src="${platform.logo}" alt="${platform.name}" class="w-4 h-4 rounded mr-3" onerror="this.src='resources/chathub-logo.png'">
                ${platform.name}
            </div>
        </a>
    `).join('');
    
    // Toggle menu
    btn.addEventListener('click', function() {
        menu.classList.toggle('hidden');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!btn.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.add('hidden');
        }
    });
}

function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

function initCounterAnimations() {
    const counters = document.querySelectorAll('[data-count]');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                
                anime({
                    targets: counter,
                    innerHTML: [0, target],
                    duration: 2000,
                    round: 1,
                    easing: 'easeOutQuart'
                });
                
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update filter
            currentFilter = this.getAttribute('data-filter');
            renderPlatformGrid();
        });
    });
    
    // Sort dropdown
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSort = this.value;
            renderPlatformGrid();
        });
    }
}

// Utility functions
function scrollToPlatforms() {
    document.getElementById('platforms').scrollIntoView({
        behavior: 'smooth'
    });
}

function openPlatformModal(platformId) {
    const platform = platforms.find(p => p.id === platformId);
    if (!platform) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6">
                <div class="flex items-center justify-between mb-6">
                    <div class="flex items-center">
                        <img src="${platform.logo}" alt="${platform.name}" class="w-12 h-12 rounded-lg mr-4" onerror="this.src='resources/chathub-logo.png'">
                        <div>
                            <h2 class="text-2xl font-bold">${platform.name}</h2>
                            <div class="flex flex-wrap gap-2 mt-2">
                                ${platform.tags.map(tag => `
                                    <span class="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded">${tag}</span>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                    <button onclick="closeModal()" class="text-gray-400 hover:text-white text-2xl">&times;</button>
                </div>
                
                <p class="text-gray-300 mb-6">${platform.description}</p>
                
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div class="bg-gray-700 rounded-lg p-4">
                        <div class="text-sm text-gray-400 mb-2">Popularity</div>
                        <div class="text-2xl font-bold">${platform.popularity}%</div>
                    </div>
                    <div class="bg-gray-700 rounded-lg p-4">
                        <div class="text-sm text-gray-400 mb-2">Features</div>
                        <div class="text-2xl font-bold">${platform.features}%</div>
                    </div>
                </div>
                
                <div class="mb-6">
                    <h3 class="text-lg font-semibold mb-3">Capabilities</h3>
                    <div class="space-y-2">
                        ${Object.entries(platform.capabilities).map(([key, value]) => `
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-gray-400">${key}</span>
                                <div class="flex items-center">
                                    <div class="w-24 bg-gray-700 rounded-full h-2 mr-2">
                                        <div class="bg-blue-500 h-2 rounded-full" style="width: ${value}%"></div>
                                    </div>
                                    <span class="text-sm font-medium">${value}%</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="flex gap-3">
                    <button onclick="window.open('${platform.url}', '_blank')" class="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition-colors">
                        Try ${platform.name}
                    </button>
                    <button onclick="closeModal()" class="px-6 py-3 border border-gray-600 hover:border-gray-500 rounded-lg font-semibold transition-colors">
                        Close
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate modal
    anime({
        targets: modal.querySelector('.bg-gray-800'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
}

function closeModal() {
    const modal = document.querySelector('.fixed.inset-0');
    if (modal) {
        anime({
            targets: modal.querySelector('.bg-gray-800'),
            scale: [1, 0.8],
            opacity: [1, 0],
            duration: 200,
            easing: 'easeInQuart',
            complete: () => {
                modal.remove();
            }
        });
    }
}

// Handle window resize for particle background
window.addEventListener('resize', function() {
    // Particle background will handle its own resize
});