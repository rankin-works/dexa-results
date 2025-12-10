// Custom Cursor
const cursor = document.querySelector('.custom-cursor');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

// Track mouse movement
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Smooth cursor animation
function animateCursor() {
    // Smooth lerp animation
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

// Add hover effect to interactive elements
const interactiveElements = document.querySelectorAll('a, button, .metric-card, .data-table tbody tr, canvas, .info-box');

interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
    });
    
    element.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
});

// Metric Card Tooltips
const tooltip = document.querySelector('.metric-tooltip');
const metricCards = document.querySelectorAll('.metric-card[data-tooltip-title]');

metricCards.forEach(card => {
    card.addEventListener('mouseenter', (e) => {
        const title = card.getAttribute('data-tooltip-title');
        const text = card.getAttribute('data-tooltip-text');
        
        tooltip.innerHTML = `<h5>${title}</h5><p>${text}</p>`;
        tooltip.classList.add('visible');
        
        positionTooltip(e);
    });
    
    card.addEventListener('mousemove', (e) => {
        positionTooltip(e);
    });
    
    card.addEventListener('mouseleave', () => {
        tooltip.classList.remove('visible');
    });
});

function positionTooltip(e) {
    const tooltipRect = tooltip.getBoundingClientRect();
    const offset = 20;
    
    let left = e.clientX + offset;
    let top = e.clientY + offset;
    
    // Keep tooltip within viewport
    if (left + tooltipRect.width > window.innerWidth) {
        left = e.clientX - tooltipRect.width - offset;
    }
    
    if (top + tooltipRect.height > window.innerHeight) {
        top = e.clientY - tooltipRect.height - offset;
    }
    
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
}

// Chart.js Global Configuration
Chart.defaults.color = '#94A3B8';
Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';
Chart.defaults.font.family = "'Lato', sans-serif";

// BMD Regional Chart
const bmdCtx = document.getElementById('bmdChart').getContext('2d');
new Chart(bmdCtx, {
    type: 'bar',
    data: {
        labels: ['L Spine', 'Pelvis', 'R Leg', 'L Leg', 'T Spine', 'R Arm', 'L Arm', 'R Ribs', 'L Ribs'],
        datasets: [{
            label: 'BMD (g/cm²)',
            data: [1.163, 1.299, 1.256, 1.247, 0.907, 0.896, 0.858, 0.718, 0.745],
            backgroundColor: function(context) {
                const value = context.parsed.y;
                if (value > 1.2) return 'rgba(0, 200, 150, 0.8)';
                if (value > 1.0) return 'rgba(0, 217, 255, 0.8)';
                return 'rgba(255, 167, 38, 0.8)';
            },
            borderColor: function(context) {
                const value = context.parsed.y;
                if (value > 1.2) return '#00C896';
                if (value > 1.0) return '#00D9FF';
                return '#FFA726';
            },
            borderWidth: 2,
            borderRadius: 8
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: '#1E2749',
                titleColor: '#FFFFFF',
                bodyColor: '#94A3B8',
                borderColor: 'rgba(0, 102, 255, 0.3)',
                borderWidth: 1,
                padding: 12,
                displayColors: false,
                callbacks: {
                    label: function(context) {
                        return 'BMD: ' + context.parsed.y.toFixed(3) + ' g/cm²';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)'
                },
                ticks: {
                    callback: function(value) {
                        return value.toFixed(1);
                    },
                    font: {
                        size: window.innerWidth < 768 ? 10 : 12
                    }
                }
            },
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    font: {
                        size: window.innerWidth < 768 ? 9 : 11
                    },
                    maxRotation: window.innerWidth < 768 ? 45 : 0,
                    minRotation: window.innerWidth < 768 ? 45 : 0
                }
            }
        }
    }
});

// Fat Distribution Chart
const fatCtx = document.getElementById('fatDistributionChart').getContext('2d');
new Chart(fatCtx, {
    type: 'doughnut',
    data: {
        labels: ['Trunk', 'Left Leg', 'Right Leg', 'Left Arm', 'Right Arm', 'Head'],
        datasets: [{
            data: [27.61, 7.10, 7.57, 3.04, 2.46, 2.28],
            backgroundColor: [
                'rgba(255, 107, 107, 0.8)',
                'rgba(78, 205, 196, 0.8)',
                'rgba(68, 160, 141, 0.8)',
                'rgba(168, 230, 207, 0.8)',
                'rgba(113, 201, 206, 0.8)',
                'rgba(0, 217, 255, 0.8)'
            ],
            borderColor: '#151B3D',
            borderWidth: 3
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: window.innerWidth < 768 ? 'bottom' : 'right',
                labels: {
                    padding: window.innerWidth < 768 ? 10 : 15,
                    font: {
                        size: window.innerWidth < 768 ? 10 : 12
                    }
                }
            },
            tooltip: {
                backgroundColor: '#1E2749',
                titleColor: '#FFFFFF',
                bodyColor: '#94A3B8',
                borderColor: 'rgba(0, 102, 255, 0.3)',
                borderWidth: 1,
                padding: 12,
                callbacks: {
                    label: function(context) {
                        const label = context.label || '';
                        const value = context.parsed;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(1);
                        return label + ': ' + value + ' lbs (' + percentage + '%)';
                    }
                }
            }
        }
    }
});

// Body Fat vs Age Chart
const ageCtx = document.getElementById('bodyFatAgeChart').getContext('2d');
new Chart(ageCtx, {
    type: 'line',
    data: {
        labels: [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80],
        datasets: [
            {
                label: 'Average Range (Low)',
                data: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
                borderColor: 'rgba(0, 200, 150, 0.5)',
                backgroundColor: 'rgba(0, 200, 150, 0.1)',
                fill: '+1',
                tension: 0.4,
                borderWidth: 2
            },
            {
                label: 'Average Range (High)',
                data: [22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34],
                borderColor: 'rgba(0, 200, 150, 0.5)',
                backgroundColor: 'rgba(0, 200, 150, 0.1)',
                fill: false,
                tension: 0.4,
                borderWidth: 2
            },
            {
                label: 'Your Current',
                data: [null, null, null, null, null, null, null, 27.8, null, null, null, null, null],
                borderColor: '#00D9FF',
                backgroundColor: '#00D9FF',
                pointRadius: window.innerWidth < 768 ? 6 : 8,
                pointHoverRadius: window.innerWidth < 768 ? 8 : 10,
                showLine: false
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: window.innerWidth < 768 ? 'bottom' : 'top',
                labels: {
                    padding: window.innerWidth < 768 ? 8 : 12,
                    font: {
                        size: window.innerWidth < 768 ? 10 : 12
                    },
                    filter: function(item) {
                        return item.text !== 'Average Range (High)';
                    }
                }
            },
            tooltip: {
                backgroundColor: '#1E2749',
                titleColor: '#FFFFFF',
                bodyColor: '#94A3B8',
                borderColor: 'rgba(0, 102, 255, 0.3)',
                borderWidth: 1,
                padding: 12,
                callbacks: {
                    label: function(context) {
                        return context.dataset.label + ': ' + context.parsed.y + '%';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                min: 10,
                max: 40,
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)'
                },
                title: {
                    display: true,
                    text: 'Body Fat %',
                    font: {
                        size: window.innerWidth < 768 ? 10 : 12
                    }
                },
                ticks: {
                    font: {
                        size: window.innerWidth < 768 ? 9 : 11
                    }
                }
            },
            x: {
                grid: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Age (years)',
                    font: {
                        size: window.innerWidth < 768 ? 10 : 12
                    }
                },
                ticks: {
                    font: {
                        size: window.innerWidth < 768 ? 9 : 11
                    }
                }
            }
        }
    }
});

// Animate bars on load
document.addEventListener('DOMContentLoaded', function() {
    const bars = document.querySelectorAll('.comp-bar-fill');
    bars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in-on-scroll');
    fadeElements.forEach(el => observer.observe(el));
});