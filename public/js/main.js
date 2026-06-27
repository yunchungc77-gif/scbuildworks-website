// SC Buildworks — Main JS

// Service card image slideshow
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.svc-img-wrap').forEach(wrap => {
        const imgs = wrap.querySelectorAll('img');
        if (imgs.length <= 1) { if (imgs[0]) imgs[0].classList.add('active'); return; }
        let current = 0;
        imgs[0].classList.add('active');
        setInterval(() => {
            imgs[current].classList.remove('active');
            current = (current + 1) % imgs.length;
            imgs[current].classList.add('active');
        }, 3500);
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');

function closeNav() {
    navLinks.classList.remove('active');
    navToggle.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
}

navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
    if (navOverlay) navOverlay.classList.toggle('active', isOpen);
});

// Close on overlay tap
if (navOverlay) navOverlay.addEventListener('click', closeNav);

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeNav);
});

// Project filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        projectCards.forEach(card => {
            if (filter === 'all' || card.dataset.category.includes(filter)) {
                card.style.display = '';
                card.style.animation = 'fadeInUp 0.4s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Scroll reveal animations
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    revealObserver.observe(el);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const pos = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: pos, behavior: 'smooth' });
        }
    });
});

// Contact form — Netlify Forms submission
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        btn.textContent = 'Sending…';
        btn.disabled = true;

        const data = new URLSearchParams(new FormData(form)).toString();
        fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: data
        })
        .then(() => {
            btn.textContent = 'Enquiry sent — we\'ll be in touch soon';
            form.reset();
        })
        .catch(() => {
            btn.textContent = 'Send failed — please email us directly';
            btn.disabled = false;
        });
    });
}

function formatCurrency(value) {
    return `AUD ${Math.round(value).toLocaleString()}`;
}

// Bathroom estimate calculator
// Returns both numeric estimate and a structured summary for lead capture
function calculateBathroomEstimate(input) {
    const area = input.length * input.width;
    const height = input.height || 2.4;

    const perimeter = 2 * (input.length + input.width);
    const tiledWallHeight = input.tilesFullHeight ? height : Math.min(height, 2.1);
    const wallTileArea = perimeter * tiledWallHeight;
    const floorTileArea = area;

    let estimateMin = 0;
    let estimateMax = 0;

    const modules = [];
    const provisionalSums = [];
    const riskItems = [];
    const reviewFlags = [];

    const finishLevelMultiplier = {
        standard: 1,
        elevated: 1.22,
        premium: 1.58
    };

    const tileSelectionRate = {
        standard: { min: 130, max: 155, label: 'Standard porcelain tile allowance' },
        'large-format': { min: 160, max: 195, label: 'Large-format porcelain tile allowance' },
        feature: { min: 210, max: 270, label: 'Feature / premium tile allowance' }
    };

    const trimAllowance = {
        standard: { min: 120, max: 170, label: 'Standard tile trims' },
        black: { min: 250, max: 330, label: 'Matte black tile trims' },
        brass: { min: 380, max: 500, label: 'Brass / premium tile trims' }
    };

    const screenAllowance = {
        'semi-frameless': { min: 1150, max: 1500, label: 'Semi-frameless shower screen' },
        frameless: { min: 1900, max: 2500, label: 'Frameless shower screen' },
        open: { min: 900, max: 1200, label: 'Open shower fixed panel' }
    };

    const vanityAllowance = {
        750: { min: 1400, max: 1800, label: 'Vanity & basin allowance (750-900mm)' },
        1200: { min: 2200, max: 2800, label: 'Vanity & basin allowance (1200mm)' },
        custom: { min: 3200, max: 4200, label: 'Custom vanity & basin allowance' }
    };

    const finishLabel = {
        standard: 'Standard builder range',
        elevated: 'Elevated mid-range',
        premium: 'Premium selections'
    };

    const siteAccessLabel = {
        standard: 'Typical house access',
        tight: 'Tight / difficult access',
        apartment: 'Apartment / lift access'
    };

    const addModule = (label, min, max) => {
        estimateMin += min;
        estimateMax += max;
        modules.push({
            label,
            min: Math.round(min / 10) * 10,
            max: Math.round(max / 10) * 10
        });
    };

    const addProvisional = (label, min, max, detail) => {
        provisionalSums.push({
            label,
            min: Math.round(min / 10) * 10,
            max: Math.round(max / 10) * 10,
            detail
        });
    };

    const areaFactor = area < 3 ? 0.92 : area <= 6 ? 1 : area <= 9 ? 1.12 : 1.28;
    const finishFactor = finishLevelMultiplier[input.finishLevel] || 1;

    addModule('Builder preliminaries & project management', 2600, 3200);
    addModule('Demolition, strip-out & waste removal', 2800 * areaFactor, 3600 * areaFactor);
    addModule('Substrate prep, screed & waterproofing', 3800 * areaFactor, 4800 * areaFactor);
    addModule(
        `${tileSelectionRate[input.tileSelection].label} (floor tiling)`,
        floorTileArea * tileSelectionRate[input.tileSelection].min,
        floorTileArea * tileSelectionRate[input.tileSelection].max
    );
    addModule(
        input.tilesFullHeight ? 'Wall tiling to ceiling' : 'Standard wall tiling',
        wallTileArea * (input.tilesFullHeight ? 105 : 85),
        wallTileArea * (input.tilesFullHeight ? 132 : 108)
    );
    addModule(trimAllowance[input.tileTrim].label, trimAllowance[input.tileTrim].min, trimAllowance[input.tileTrim].max);

    if (input.floorLevel === 'second') {
        addModule('Upper-level access & material handling', 900, 1300);
    }

    if (input.siteAccess === 'tight') {
        addModule('Tight site access allowance', 800, 1200);
        reviewFlags.push('Tight site access selected – confirm demolition, waste and delivery path');
    } else if (input.siteAccess === 'apartment') {
        addModule('Apartment / lift access allowance', 1400, 2000);
        reviewFlags.push('Apartment or lift access selected – confirm parking, bookings and protection requirements');
    }

    if (!input.keepLayout) {
        addModule('Plumbing layout changes & service relocation', 3000, 4200);
        reviewFlags.push('Layout changes selected – confirm pipe re-routing, slab impacts and compliance requirements');
    }

    if (input.replaceToilet) {
        addModule('Toilet replacement allowance', 650 * finishFactor, 880 * finishFactor);
    }
    if (input.replaceBathtub) {
        addModule('Bathtub supply & install allowance', 2000 * finishFactor, 2800 * finishFactor);
    }
    if (input.replaceShowerScreen) {
        const screen = screenAllowance[input.showerScreenType];
        addModule(screen.label, screen.min * finishFactor, screen.max * finishFactor);
    }
    if (input.replaceVanity) {
        const vanity = vanityAllowance[input.vanitySize];
        addModule(vanity.label, vanity.min * finishFactor, vanity.max * finishFactor);
    }
    if (input.replaceMirrorCabinet) {
        addModule('Mirror cabinet allowance', 650 * finishFactor, 900 * finishFactor);
    }
    if (input.replaceTapware) {
        addModule('Tapware set allowance', 950 * finishFactor, 1300 * finishFactor);
    }

    if (input.windowTiling) {
        addModule('Window reveal tiling', 550, 750);
    }
    if (input.recessedNiche) {
        addModule('Recessed shower niche', 480, 680);
    }

    if (input.replaceLights) {
        addModule('Lighting upgrade', 480, 680);
    }
    if (input.replaceExhaustFan) {
        addModule('Exhaust fan replacement', 480, 650);
    }
    if (input.replaceHeatLamp) {
        addModule('Heat lamp replacement', 480, 700);
    }

    if (input.clientSuppliesFixtures) {
        let supplyCreditMin = 0;
        let supplyCreditMax = 0;

        if (input.replaceToilet) {
            supplyCreditMin += 250;
            supplyCreditMax += 500;
        }
        if (input.replaceVanity) {
            supplyCreditMin += 600;
            supplyCreditMax += 1300;
        }
        if (input.replaceTapware) {
            supplyCreditMin += 400;
            supplyCreditMax += 900;
        }
        if (input.replaceShowerScreen) {
            supplyCreditMin += 300;
            supplyCreditMax += 700;
        }

        if (supplyCreditMin || supplyCreditMax) {
            addModule('Client-supplied fixture credit', -supplyCreditMax, -supplyCreditMin);
            reviewFlags.push('Client supplying fixtures – final quote must confirm model numbers, lead times, warranty and site delivery');
        }
    }

    const finishAdjustmentMin = estimateMin * (finishFactor - 1);
    const finishAdjustmentMax = estimateMax * (finishFactor - 1);
    if (finishFactor > 1) {
        addModule(`${finishLabel[input.finishLevel]} upgrade`, finishAdjustmentMin, finishAdjustmentMax);
    }

    if (input.suspectLeak) {
        riskItems.push('Possible waterproofing or plumbing leak – inspection required before fixing the final contract value.');
        addProvisional('Water damage / waterproofing rectification', 1200, 4200, 'Only confirmed after strip-out and site inspection');
        reviewFlags.push('Leak suspected – allow for exploratory strip-out and moisture damage review');
    }

    if (input.suspectTermite) {
        riskItems.push('Possible termite damage – pest treatment and structural repair are not included in the base estimate.');
        addProvisional('Termite-related rectification', 1500, 6500, 'Subject to pest inspection and extent of damaged framing');
        reviewFlags.push('Termite risk selected – obtain pest report before issuing final fixed quote');
    }

    if (input.knownStructural) {
        riskItems.push('Existing rot or structural issues indicated by the client – framing or substrate repairs may be required.');
        addProvisional('Structural / rot rectification', 1800, 8000, 'Extent to be confirmed after demolition and framing inspection');
        reviewFlags.push('Known structural issue selected – final quote must remain subject to strip-out findings');
    }

    const baseMin = Math.round(estimateMin / 100) * 100;
    const baseMax = Math.round(estimateMax / 100) * 100;
    const gstMultiplier = 1.1;

    const provisionalMin = provisionalSums.reduce((sum, item) => sum + item.min, 0);
    const provisionalMax = provisionalSums.reduce((sum, item) => sum + item.max, 0);

    const timelineWeeks = area <= 4 ? '2-3 weeks' : area <= 7 ? '3-4 weeks' : '4-5 weeks';

    return {
        estimateRange: {
            min: baseMin,
            max: baseMax,
            currency: 'AUD',
            includeGST: false,
            minIncGst: Math.round(baseMin * gstMultiplier),
            maxIncGst: Math.round(baseMax * gstMultiplier)
        },
        summary: {
            bathroom: {
                areaM2: Number(area.toFixed(1)),
                heightM: Number(height.toFixed(1)),
                floorLevel: input.floorLevel,
                keepLayout: input.keepLayout,
                wallTileAreaM2: Number(wallTileArea.toFixed(1)),
                finishLevel: input.finishLevel,
                finishLevelLabel: finishLabel[input.finishLevel],
                siteAccess: input.siteAccess,
                siteAccessLabel: siteAccessLabel[input.siteAccess],
                tileSelection: input.tileSelection
            },
            selectedModules: modules,
            provisionalSums,
            provisionalRange: {
                min: provisionalMin,
                max: provisionalMax
            },
            riskItems,
            reviewFlags,
            timelineWeeks
        }
    };
}

const bathroomForm = document.getElementById('bathroomEstimateForm');
const bathroomResult = document.getElementById('bathroomEstimateResult');
const bathroomSuccess = document.getElementById('bathroomEstimateSuccess');

if (bathroomForm && bathroomResult) {
    bathroomForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const length = parseFloat(document.getElementById('length').value || '0');
        const width = parseFloat(document.getElementById('width').value || '0');
        const heightEl = document.getElementById('height');
        const height = heightEl ? parseFloat(heightEl.value || '0') : 0;
        const floorLevel = document.getElementById('floorLevel').value;
        const keepLayout = document.querySelector('input[name="keepLayout"]:checked').value === 'yes';

        if (!length || !width) {
            bathroomResult.innerHTML = '<p class="estimate-error">Please enter a valid bathroom length and width.</p>';
            return;
        }

        const clientName = document.getElementById('clientName').value.trim();
        const clientEmail = document.getElementById('clientEmail').value.trim();
        const clientPhone = document.getElementById('clientPhone').value.trim();
        const siteAddress = document.getElementById('siteAddress').value.trim();
        const postcode = document.getElementById('postcode').value.trim();

        if (!clientName || !clientEmail || !clientPhone || !siteAddress || !postcode) {
            bathroomResult.innerHTML = '<p class="estimate-error">Please fill in your contact details and site address so we can review your estimate.</p>';
            return;
        }

        const photoFiles = document.getElementById('photoUpload').files;
        const planFiles = document.getElementById('planUpload').files;

        const input = {
            length,
            width,
            height: height || 2.4,
            floorLevel,
            keepLayout,
            finishLevel: document.getElementById('finishLevel').value,
            siteAccess: document.getElementById('siteAccess').value,
            replaceToilet: document.getElementById('replaceToilet').checked,
            replaceBathtub: document.getElementById('replaceBathtub').checked,
            replaceShowerScreen: document.getElementById('replaceShowerScreen').checked,
            replaceVanity: document.getElementById('replaceVanity').checked,
            replaceMirrorCabinet: document.getElementById('replaceMirrorCabinet').checked,
            replaceTapware: document.getElementById('replaceTapware').checked,
            showerScreenType: document.getElementById('showerScreenType').value,
            vanitySize: document.getElementById('vanitySize').value,
            tilesFullHeight: document.getElementById('tilesFullHeight').checked,
            windowTiling: document.getElementById('windowTiling').checked,
            recessedNiche: document.getElementById('recessedNiche').checked,
            tileSelection: document.getElementById('tileSelection').value,
            tileTrim: document.getElementById('tileTrim').value,
            clientSuppliesFixtures: document.getElementById('clientSuppliesFixtures').checked,
            replaceLights: document.getElementById('replaceLights').checked,
            replaceExhaustFan: document.getElementById('replaceExhaustFan').checked,
            replaceHeatLamp: document.getElementById('replaceHeatLamp').checked,
            suspectLeak: document.getElementById('suspectLeak').checked,
            suspectTermite: document.getElementById('suspectTermite').checked,
            knownStructural: document.getElementById('knownStructural').checked
        };

        const result = calculateBathroomEstimate(input);
        const range = result.estimateRange;
        const summary = result.summary;

        // Build submission payload for future backend integration
        const payload = {
            leadSource: 'bathroom-instant-estimate',
            client: {
                name: clientName,
                email: clientEmail,
                phone: clientPhone
            },
            site: {
                address: siteAddress,
                postcode,
                preferredStart: document.getElementById('preferredStart').value
            },
            bathroom: {
                lengthM: length,
                widthM: width,
                heightM: input.height,
                areaM2: summary.bathroom.areaM2,
                floorLevel: input.floorLevel,
                keepLayout: input.keepLayout,
                wallTileAreaM2: summary.bathroom.wallTileAreaM2
            },
            selections: {
                finishLevel: input.finishLevel,
                siteAccess: input.siteAccess,
                fixtures: {
                    replaceToilet: input.replaceToilet,
                    replaceBathtub: input.replaceBathtub,
                    replaceShowerScreen: input.replaceShowerScreen,
                    replaceVanity: input.replaceVanity,
                    replaceMirrorCabinet: input.replaceMirrorCabinet,
                    replaceTapware: input.replaceTapware,
                    showerScreenType: input.showerScreenType,
                    vanitySize: input.vanitySize,
                    clientSuppliesFixtures: input.clientSuppliesFixtures
                },
                tiling: {
                    tilesFullHeight: input.tilesFullHeight,
                    windowTiling: input.windowTiling,
                    recessedNiche: input.recessedNiche,
                    tileSelection: input.tileSelection,
                    tileTrim: input.tileTrim,
                    heightM: input.height
                },
                electrical: {
                    replaceLights: input.replaceLights,
                    replaceExhaustFan: input.replaceExhaustFan,
                    replaceHeatLamp: input.replaceHeatLamp
                },
                risks: {
                    suspectLeak: input.suspectLeak,
                    suspectTermite: input.suspectTermite,
                    knownStructural: input.knownStructural
                }
            },
            estimate: {
                minExGst: range.min,
                maxExGst: range.max,
                minIncGst: range.minIncGst,
                maxIncGst: range.maxIncGst,
                currency: range.currency,
                includesGST: range.includeGST,
                selectedModules: summary.selectedModules,
                provisionalSums: summary.provisionalSums,
                riskItems: summary.riskItems,
                reviewFlags: summary.reviewFlags,
                timelineWeeks: summary.timelineWeeks
            },
            notes: {
                additionalNotes: document.getElementById('additionalNotes').value.trim()
            },
            uploads: {
                photos: Array.from(photoFiles).map(f => ({ name: f.name, size: f.size, type: f.type })),
                plans: Array.from(planFiles).map(f => ({ name: f.name, size: f.size, type: f.type }))
            }
        };

        // Populate hidden fields for Netlify submission
        document.getElementById('hiddenEstimateRange').value =
            `AUD ${Math.round(range.min).toLocaleString()} – ${Math.round(range.max).toLocaleString()} (ex GST)`;
        document.getElementById('hiddenEstimateSummary').value =
            `Finish: ${input.finishLevel} | Floor: ${input.floorLevel} | Area: ${summary.bathroom.areaM2}m²`;

        // Submit to Netlify in background
        const formData = new FormData(bathroomForm);
        fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData).toString()
        }).catch(() => {});  // silent — estimate still shows regardless

        bathroomResult.innerHTML = `
            <div class="estimate-summary">
                <h3>Estimated budget range (ex GST)</h3>
                <p class="estimate-range">${formatCurrency(range.min)} – ${formatCurrency(range.max)}</p>
                <p class="estimate-range-secondary">Approx. inc GST: ${formatCurrency(range.minIncGst)} – ${formatCurrency(range.maxIncGst)}</p>
                <p class="estimate-disclaimer">Estimated budget range only, based on typical allowances and provisional sums (ex GST). Subject to site inspection. Water damage, termite treatment and structural rectification are excluded unless specifically confirmed in a formal quotation.</p>

                <div class="estimate-columns">
                    <div>
                        <h4>Bathroom snapshot</h4>
                        <ul>
                            <li>Approx. area: ${summary.bathroom.areaM2} m² (${summary.bathroom.floorLevel === 'ground' ? 'Ground floor' : 'Second floor / above'})</li>
                            <li>Layout: ${summary.bathroom.keepLayout ? 'Keeping existing layout' : 'Layout changes (plumbing relocation)'}</li>
                            <li>Tiled wall area: ${summary.bathroom.wallTileAreaM2} m²</li>
                            <li>Finish level: ${summary.bathroom.finishLevelLabel}</li>
                            <li>Site access: ${summary.bathroom.siteAccessLabel}</li>
                            <li>Typical build duration: ${summary.timelineWeeks}</li>
                        </ul>
                    </div>
                    <div>
                        <h4>Main cost modules</h4>
                        <ul>
                            ${summary.selectedModules.length ? summary.selectedModules.map(m => `<li>${m.label}: ${formatCurrency(m.min)} – ${formatCurrency(m.max)}</li>`).join('') : '<li>Base renovation scope only</li>'}
                        </ul>
                    </div>
                </div>

                ${summary.provisionalSums.length ? `
                <div class="estimate-provisional">
                    <h4>Possible provisional sums (not included in base range)</h4>
                    <p class="estimate-note">If site conditions confirm hidden damage, these items may be added after strip-out or inspection.</p>
                    <ul>
                        ${summary.provisionalSums.map(item => `<li><strong>${item.label}</strong>: ${formatCurrency(item.min)} – ${formatCurrency(item.max)}<br><span>${item.detail}</span></li>`).join('')}
                    </ul>
                </div>` : ''}

                ${summary.riskItems.length ? `
                <div class="estimate-risks">
                    <h4>Risk & allowance items</h4>
                    <ul>
                        ${summary.riskItems.map(r => `<li>${r}</li>`).join('')}
                    </ul>
                </div>` : ''}

                ${summary.reviewFlags.length ? `
                <p class="estimate-note">These items will be reviewed by our team before issuing a formal quotation:</p>
                <ul class="estimate-review">
                    ${summary.reviewFlags.map(r => `<li>${r}</li>`).join('')}
                </ul>` : ''}

                <p class="estimate-cta">Thank you for your enquiry. Our team will review your bathroom details, photos and this estimate, then contact you to arrange a site inspection and formal quotation.</p>
            </div>
        `;

        if (bathroomSuccess) {
            bathroomSuccess.textContent = 'Your bathroom estimate and enquiry have been sent to SC Buildworks. We will be in touch to arrange a site visit.';
        }

        bathroomResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}
