// Report page functionality
function goBack() {
    window.location.href = 'profile.html';
}

function shareReport() {
    if (navigator.share) {
        navigator.share({
            title: 'Laporan Transparansi CARE CRAFT',
            text: 'Lihat laporan transparansi donasi CARE CRAFT',
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            showToast('Link laporan berhasil disalin!');
        });
    }
}

function changePeriod() {
    const periodSelect = document.getElementById('periodSelect');
    const selectedPeriod = periodSelect.value;

    // Update period badge
    const periodBadge = document.querySelector('.period-badge');
    if (periodBadge) {
        periodBadge.textContent = selectedPeriod === 'all' ? 'Semua' : selectedPeriod;
    }

    // Update data based on selected period
    updateReportData(selectedPeriod);

    showToast(`Periode diubah ke ${selectedPeriod === 'all' ? 'Semua Periode' : 'Tahun ' + selectedPeriod}`);
}

function updateReportData(period) {
    // Mock data update based on period
    const data = getPeriodData(period);

    // Update summary stats
    updateSummaryStats(data.summary);

    // Update category data
    updateCategoryData(data.categories);

    // Update allocation data
    updateAllocationData(data.allocation);
}

function getPeriodData(period) {
    const periodData = {
        '2024': {
            summary: {
                total: 'Rp 2.5M',
                beneficiaries: '15,490',
                satisfaction: '91%'
            },
            categories: [
                { name: 'Pendidikan', amount: 'Rp 850K', percentage: 85, beneficiaries: '5,200 siswa' },
                { name: 'Kesehatan', amount: 'Rp 680K', percentage: 68, beneficiaries: '3,800 pasien' },
                { name: 'Infrastruktur', amount: 'Rp 520K', percentage: 52, beneficiaries: '12 desa' },
                { name: 'Pemberdayaan Ekonomi', amount: 'Rp 320K', percentage: 32, beneficiaries: '450 pengusaha' },
                { name: 'Bantuan Bencana', amount: 'Rp 180K', percentage: 18, beneficiaries: '2,300 korban' }
            ],
            allocation: {
                program: 85,
                admin: 8,
                fundraising: 5,
                reserve: 2
            }
        },
        '2023': {
            summary: {
                total: 'Rp 1.8M',
                beneficiaries: '12,300',
                satisfaction: '89%'
            },
            categories: [
                { name: 'Pendidikan', amount: 'Rp 650K', percentage: 72, beneficiaries: '4,100 siswa' },
                { name: 'Kesehatan', amount: 'Rp 480K', percentage: 53, beneficiaries: '2,900 pasien' },
                { name: 'Infrastruktur', amount: 'Rp 380K', percentage: 42, beneficiaries: '8 desa' },
                { name: 'Pemberdayaan Ekonomi', amount: 'Rp 220K', percentage: 24, beneficiaries: '320 pengusaha' },
                { name: 'Bantuan Bencana', amount: 'Rp 120K', percentage: 13, beneficiaries: '1,800 korban' }
            ],
            allocation: {
                program: 82,
                admin: 10,
                fundraising: 6,
                reserve: 2
            }
        },
        'all': {
            summary: {
                total: 'Rp 4.3M',
                beneficiaries: '27,790',
                satisfaction: '90%'
            },
            categories: [
                { name: 'Pendidikan', amount: 'Rp 1.5M', percentage: 78, beneficiaries: '9,300 siswa' },
                { name: 'Kesehatan', amount: 'Rp 1.16M', percentage: 60, beneficiaries: '6,700 pasien' },
                { name: 'Infrastruktur', amount: 'Rp 900K', percentage: 47, beneficiaries: '20 desa' },
                { name: 'Pemberdayaan Ekonomi', amount: 'Rp 540K', percentage: 28, beneficiaries: '770 pengusaha' },
                { name: 'Bantuan Bencana', amount: 'Rp 300K', percentage: 16, beneficiaries: '4,100 korban' }
            ],
            allocation: {
                program: 83,
                admin: 9,
                fundraising: 6,
                reserve: 2
            }
        }
    };

    return periodData[period] || periodData['2024'];
}

function updateSummaryStats(summary) {
    const stats = document.querySelectorAll('.stat-item');
    if (stats.length >= 3) {
        stats[0].querySelector('.stat-number').textContent = summary.total;
        stats[1].querySelector('.stat-number').textContent = summary.beneficiaries;
        stats[2].querySelector('.stat-number').textContent = summary.satisfaction;
    }
}

function updateCategoryData(categories) {
    const categoryItems = document.querySelectorAll('.category-item');
    categories.forEach((category, index) => {
        if (categoryItems[index]) {
            const item = categoryItems[index];

            // Update amount
            const amountElement = item.querySelector('.category-amount');
            if (amountElement) {
                amountElement.textContent = category.amount;
            }

            // Update progress bar
            const progressFill = item.querySelector('.progress-fill');
            if (progressFill) {
                progressFill.style.width = `${category.percentage}%`;
            }

            // Update percentage
            const percentageElement = item.querySelector('.percentage');
            if (percentageElement) {
                percentageElement.textContent = `${category.percentage}%`;
            }

            // Update beneficiaries
            const beneficiariesElement = item.querySelector('.beneficiaries');
            if (beneficiariesElement) {
                beneficiariesElement.textContent = category.beneficiaries;
            }
        }
    });
}

function updateAllocationData(allocation) {
    const allocationItems = document.querySelectorAll('.allocation-item');
    const allocationData = [
        { key: 'program', percentage: allocation.program },
        { key: 'admin', percentage: allocation.admin },
        { key: 'fundraising', percentage: allocation.fundraising },
        { key: 'reserve', percentage: allocation.reserve }
    ];

    allocationData.forEach((item, index) => {
        if (allocationItems[index]) {
            const fill = allocationItems[index].querySelector('.allocation-fill');
            if (fill) {
                fill.style.width = `${item.percentage}%`;
            }

            const amount = allocationItems[index].querySelector('.allocation-amount');
            if (amount) {
                amount.textContent = `${item.percentage}%`;
            }
        }
    });
}

function openReportDetail(reportId) {
    // Navigate to detailed report page
    window.location.href = `report-detail.html?id=${reportId}`;
}

function downloadAudit() {
    // Mock download functionality
    showToast('Laporan audit sedang diunduh...');

    // Simulate download
    setTimeout(() => {
        showToast('Laporan audit berhasil diunduh!');
    }, 2000);
}

function contactTeam() {
    // Navigate to contact form
    window.location.href = 'index.html#contactSection';
}

// Initialize report page
document.addEventListener('DOMContentLoaded', function() {
    // Set initial period to 2024
    const periodSelect = document.getElementById('periodSelect');
    if (periodSelect) {
        periodSelect.value = '2024';
    }

    // Initialize data
    updateReportData('2024');

    // Add smooth animations
    animateReportElements();
});

function animateReportElements() {
    const animatedElements = document.querySelectorAll('.category-item, .allocation-item, .report-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Add loading states for interactive elements
function addLoadingState(element, callback) {
    const originalText = element.innerHTML;
    element.disabled = true;
    element.innerHTML = '<span class="loading"></span> Memproses...';

    setTimeout(() => {
        element.disabled = false;
        element.innerHTML = originalText;
        if (callback) callback();
    }, 1500);
}
