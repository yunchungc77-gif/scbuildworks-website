// SC Buildworks — Main JS

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
    });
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

// Scroll animations (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .project-card, .about-grid, .contact-grid, .estimate-card, .estimate-intro').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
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

// Contact form (basic placeholder for future backend integration)
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        btn.textContent = 'Enquiry sent';
        btn.disabled = true;
    });
}

// Bathroom estimate calculator
// Returns both numeric estimate and a structured summary for lead capture
function calculateBathroomEstimate(input) {
    const area = input.length * input.width;
    const height = input.height || 2.4;

    // Base budget for a typical bathroom (ex GST)
    let baseMin = 14000;
    let baseMax = 19000;

    let factor = 1;
    if (area < 3) factor = 0.9;
    else if (area <= 6) factor = 1.0;
    else if (area <= 9) factor = 1.15;
    else factor = 1.3;

    let estimateMin = baseMin * factor;
    let estimateMax = baseMax * factor;

    // Floor level
    if (input.floorLevel === 'second') {
        estimateMin *= 1.05;
        estimateMax *= 1.08;
    }

    const modules = [];
    const riskItems = [];
    const reviewFlags = [];

    // Layout
    if (!input.keepLayout) {
        estimateMin *= 1.15;
        estimateMax *= 1.25;
        reviewFlags.push('Plumbing layout changed – check pipe re-routing & compliance');
    }

    // Fixtures
    if (input.replaceToilet) {
        estimateMin += 600;
        estimateMax += 1000;
        modules.push('Toilet replacement (allowance)');
    }
    if (input.replaceBathtub) {
        estimateMin += 1800;
        estimateMax += 3200;
        modules.push('Bathtub supply & install (allowance)');
    }
    if (input.replaceShowerScreen) {
        estimateMin += 1000;
        estimateMax += 1600;
        modules.push('Shower screen (allowance)');
    }
    if (input.replaceVanity) {
        estimateMin += 1200;
        estimateMax += 2000;
        modules.push('Vanity & basin (allowance)');
    }
    if (input.replaceMirrorCabinet) {
        estimateMin += 500;
        estimateMax += 900;
        modules.push('Mirror cabinet');
    }
    if (input.replaceTapware) {
        estimateMin += 800;
        estimateMax += 1400;
        modules.push('Tapware set (shower, basin, bath allowance)');
    }

    // Tiling (allowance scaled by height when tiling to ceiling)
    const standardHeight = 2.4;
    const heightFactor = Math.max(0.7, Math.min(1.4, height / standardHeight));

    if (input.tilesFullHeight) {
        estimateMin += 1200 * heightFactor;
        estimateMax += 2000 * heightFactor;
        modules.push('Full-height wall tiling');
    }
    if (input.windowTiling) {
        estimateMin += 500;
        estimateMax += 900;
        modules.push('Window reveal tiling');
    }
    if (input.recessedNiche) {
        estimateMin += 400;
        estimateMax += 800;
        modules.push('Recessed shower niche');
    }

    // Electrical & ventilation
    if (input.replaceLights) {
        estimateMin += 400;
        estimateMax += 800;
        modules.push('Lighting upgrade');
    }
    if (input.replaceExhaustFan) {
        estimateMin += 400;
        estimateMax += 800;
        modules.push('Exhaust fan replacement');
    }
    if (input.replaceHeatLamp) {
        estimateMin += 400;
        estimateMax += 800;
        modules.push('Heat lamp replacement');
    }

    // Client supplied fixtures: only reduce fixture allowances, not whole job
    if (input.clientSuppliesFixtures) {
        estimateMin -= 1200; // reduce supply/selection allowance
        estimateMax -= 2000;
        reviewFlags.push('Client supplying main fixtures – confirm specifications, warranty and compatibility');
    }

    // Risks
    if (input.suspectLeak) {
        riskItems.push('Possible existing waterproofing / plumbing leak – may require additional rectification works');
        estimateMin *= 1.05;
        estimateMax *= 1.15;
        reviewFlags.push('Leak suspected – confirm extent on site');
    }

    if (input.suspectTermite) {
        riskItems.push('Possible termite damage – structural repairs and pest treatment not included');
        estimateMin *= 1.05;
        estimateMax *= 1.2;
        reviewFlags.push('Termite risk – confirm with pest inspection');
    }

    return {
        estimateRange: {
            min: Math.round(estimateMin / 100) * 100,
            max: Math.round(estimateMax / 100) * 100,
            currency: 'AUD',
            includeGST: false
        },
        summary: {
            bathroom: {
                areaM2: Number(area.toFixed(1)),
                heightM: Number(height.toFixed(1)),
                floorLevel: input.floorLevel,
                keepLayout: input.keepLayout
            },
            selectedModules: modules,
            riskItems,
            reviewFlags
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
        const height = parseFloat(document.getElementById('height').value || '0');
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
            replaceToilet: document.getElementById('replaceToilet').checked,
            replaceBathtub: document.getElementById('replaceBathtub').checked,
            replaceShowerScreen: document.getElementById('replaceShowerScreen').checked,
            replaceVanity: document.getElementById('replaceVanity').checked,
            replaceMirrorCabinet: document.getElementById('replaceMirrorCabinet').checked,
            replaceTapware: document.getElementById('replaceTapware').checked,
            tilesFullHeight: document.getElementById('tilesFullHeight').checked,
            windowTiling: document.getElementById('windowTiling').checked,
            recessedNiche: document.getElementById('recessedNiche').checked,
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
                keepLayout: input.keepLayout
            },
            selections: {
                fixtures: {
                    replaceToilet: input.replaceToilet,
                    replaceBathtub: input.replaceBathtub,
                    replaceShowerScreen: input.replaceShowerScreen,
                    replaceVanity: input.replaceVanity,
                    replaceMirrorCabinet: input.replaceMirrorCabinet,
                    replaceTapware: input.replaceTapware,
                    clientSuppliesFixtures: input.clientSuppliesFixtures
                },
                tiling: {
                    tilesFullHeight: input.tilesFullHeight,
                    windowTiling: input.windowTiling,
                    recessedNiche: input.recessedNiche,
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
                currency: range.currency,
                includesGST: range.includeGST,
                selectedModules: summary.selectedModules,
                riskItems: summary.riskItems,
                reviewFlags: summary.reviewFlags
            },
            notes: {
                additionalNotes: document.getElementById('additionalNotes').value.trim()
            },
            uploads: {
                photos: Array.from(photoFiles).map(f => ({ name: f.name, size: f.size, type: f.type })),
                plans: Array.from(planFiles).map(f => ({ name: f.name, size: f.size, type: f.type }))
            }
        };

        console.log('Bathroom estimate enquiry payload', payload);

        bathroomResult.innerHTML = `
            <div class="estimate-summary">
                <h3>Estimated budget range (ex GST)</h3>
                <p class="estimate-range">${range.currency} ${range.min.toLocaleString()} – ${range.max.toLocaleString()}</p>
                <p class="estimate-disclaimer">Estimated budget range only, based on typical allowances and provisional sums (ex GST). Subject to site inspection. Water damage, termite treatment and structural rectification are excluded unless specifically confirmed in a formal quotation.</p>

                <div class="estimate-columns">
                    <div>
                        <h4>Bathroom snapshot</h4>
                        <ul>
                            <li>Approx. area: ${summary.bathroom.areaM2} m² (${summary.bathroom.floorLevel === 'ground' ? 'Ground floor' : 'Second floor / above'})</li>
                            <li>Layout: ${summary.bathroom.keepLayout ? 'Keeping existing layout' : 'Layout changes (plumbing relocation)'}</li>
                        </ul>
                    </div>
                    <div>
                        <h4>Main cost modules</h4>
                        <ul>
                            ${summary.selectedModules.length ? summary.selectedModules.map(m => `<li>${m}</li>`).join('') : '<li>Base renovation scope only</li>'}
                        </ul>
                    </div>
                </div>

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
