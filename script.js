// --- sample careers database ---
const careers = [
    {
        id: 'c1',
        title: 'Software Engineer',
        subjects: ['Computer Science', 'Math'],
        interests: ['STEM', 'Problem Solving'],
        skills: ['Programming', 'Algorithms', 'Version Control', 'Testing'],
        img: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=1200&q=80',
        description: 'Design and build software systems, collaborate in teams, and solve complex technical problems.',
        quote: '"Code is like humor. When you have to explain it, it’s bad." — Cory House',
        trivia: 'Many engineers start with small open-source contributions to build experience.',
        link: 'https://en.wikipedia.org/wiki/Software_engineer'
    },
    {
        id: 'c2',
        title: 'Data Scientist',
        subjects: ['Math', 'Computer Science', 'Statistics'],
        interests: ['STEM', 'Research'],
        skills: ['Data Analysis', 'Machine Learning', 'Statistics', 'Visualization'],
        img: 'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?w=1200&q=80',
        description: 'Use data to answer questions, build predictive models, and communicate findings to stakeholders.',
        quote: '"Without data you’re just another person with an opinion." — W. Edwards Deming',
        trivia: 'Data scientists often use public datasets to practice and create portfolios.',
        link: 'https://en.wikipedia.org/wiki/Data_science'
    },
    {
        id: 'c3',
        title: 'Civil Engineer',
        subjects: ['Physics', 'Math'],
        interests: ['STEM', 'Outdoors'],
        skills: ['Structural Design', 'CAD', 'Project Management', 'Surveying'],
        img: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=1200&q=80',
        description: 'Plan, design, and oversee construction of infrastructure like roads, bridges and buildings.',
        quote: '"Engineers like to solve problems. If there are no problems handily available, they will create their own."',
        trivia: 'Civil engineers are essential for urban planning and disaster resilience.',
        link: 'https://en.wikipedia.org/wiki/Civil_engineering'
    },
    {
        id: 'c4',
        title: 'Nurse',
        subjects: ['Biology', 'Chemistry'],
        interests: ['Helping', 'Healthcare'],
        skills: ['Patient Care', 'Clinical Skills', 'Communication', 'Empathy'],
        img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=1200&q=80',
        description: 'Provide patient care, support doctors, and ensure patient safety and wellbeing.',
        quote: '"Caring is the essence of nursing."',
        trivia: 'Nursing offers flexible schedules and many specialized career paths.',
        link: 'https://en.wikipedia.org/wiki/Nursing'
    },
    {
        id: 'c5',
        title: 'Graphic Designer',
        subjects: ['Art', 'Computer Science'],
        interests: ['Arts', 'Design'],
        skills: ['Typography', 'Illustration', 'Layout', 'Branding'],
        img: 'https://images.unsplash.com/photo-1506086679523-2d8b2d1a4aeb?w=1200&q=80',
        description: 'Create visual content for print and digital media, focusing on communication and aesthetics.',
        quote: '"Design is intelligence made visible." — Alina Wheeler',
        trivia: 'Many designers build portfolios with personal and pro-bono projects to find clients.',
        link: 'https://en.wikipedia.org/wiki/Graphic_design'
    },
    {
        id: 'c6',
        title: 'Teacher (K-12)',
        subjects: ['English', 'Math', 'Science'],
        interests: ['Helping', 'Education'],
        skills: ['Lesson Planning', 'Classroom Management', 'Communication', 'Assessment'],
        img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80',
        description: 'Educate and mentor students, design lessons, and support learning development.',
        quote: '"Teaching is the one profession that creates all other professions."',
        trivia: 'Teachers often continue learning with professional development courses.',
        link: 'https://en.wikipedia.org/wiki/Teaching'
    },
    {
        id: 'c7',
        title: 'Environmental Scientist',
        subjects: ['Biology', 'Chemistry', 'Geography'],
        interests: ['Outdoors', 'STEM'],
        skills: ['Fieldwork', 'Data Analysis', 'Environmental Policy', 'GIS'],
        img: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1200&q=80',
        description: 'Study the environment, assess impacts, and work on conservation and sustainability projects.',
        quote: '"The environment is where we all meet; where we all have a mutual interest." — Lady Bird Johnson',
        trivia: 'Fieldwork is a big part of many environmental careers.',
        link: 'https://en.wikipedia.org/wiki/Environmental_science'
    },
    {
        id: 'c8',
        title: 'Entrepreneur / Startup Founder',
        subjects: ['Business', 'Economics'],
        interests: ['Business', 'Innovation'],
        skills: ['Idea Validation', 'Fundraising', 'Leadership', 'Growth'],
        img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80',
        description: 'Create and grow a business, solve market problems and lead teams to build products or services.',
        quote: '"The best way to predict the future is to create it." — Peter Drucker',
        trivia: 'Many founders start with side projects or hackathons to test ideas.',
        link: 'https://en.wikipedia.org/wiki/Entrepreneurship'
    }
];

// --- derive filter options from data ---
const allInterests = Array.from(new Set(careers.flatMap(c => c.interests))).sort();
const allSubjects = Array.from(new Set(careers.flatMap(c => c.subjects))).sort();

// --- render filters and cards ---
const interestContainer = document.getElementById('interestFilters');
const subjectContainer = document.getElementById('subjectFilters');
const cardsRow = document.getElementById('cardsRow');

function createCheckbox(id, label, group) {
    const wrapper = document.createElement('div');
    wrapper.className = 'form-check form-check-inline';
    wrapper.innerHTML = `
        <input class="form-check-input" type="checkbox" id="${id}" data-group="${group}" value="${label}">
        <label class="form-check-label small" for="${id}">${label}</label>`;
    return wrapper;
}

allInterests.forEach((i, idx) => interestContainer.appendChild(createCheckbox('int_' + idx, i, 'interest')));
allSubjects.forEach((s, idx) => subjectContainer.appendChild(createCheckbox('sub_' + idx, s, 'subject')));

function createCard(c) {
    const col = document.createElement('div');
    col.className = 'col-sm-6 col-md-4 col-lg-3';
    col.innerHTML = `
        <div class="card career-card h-100 shadow-sm" data-id="${c.id}" data-interests="${c.interests.join(',')}" data-subjects="${c.subjects.join(',')}" data-skills="${c.skills.join(',')}">
          <img src="${c.img}" class="card-img-top" alt="${c.title}">
          <div class="card-body d-flex flex-column">
            <h6 class="card-title">${c.title}</h6>
            <p class="card-text small text-muted mb-1">${c.subjects.join(' • ')}</p>
            <p class="mb-2" style="flex:1">${c.description.slice(0, 90)}${c.description.length > 90 ? '...' : ''}</p>
            <div class="mb-2">
              ${c.skills.slice(0, 3).map(s => `<span class="badge bg-light text-dark skill-badge me-1" data-skill="${s}">${s}</span>`).join('')}
            </div>
            <div class="d-flex justify-content-between align-items-center mt-2">
              <button class="btn btn-sm btn-primary" data-action="open" data-id="${c.id}">Details</button>
              <div>
                ${c.interests.map(t => `<span class="badge bg-transparent border-secondary tag filter-pill" data-tag="${t}">${t}</span>`).join(' ')}
              </div>
            </div>
          </div>
        </div>`;
    return col;
}

careers.forEach(c => cardsRow.appendChild(createCard(c)));

// --- filtering logic ---
const searchInput = document.getElementById('searchInput');
const searchClear = document.getElementById('searchClear');
const resetBtn = document.getElementById('resetBtn');

function getChecked(group) {
    return Array.from(document.querySelectorAll(`input[data-group='${group}']:checked`)).map(i => i.value);
}

function applyFilters() {
    const q = searchInput.value.trim().toLowerCase();
    const wantedInterests = getChecked('interest');
    const wantedSubjects = getChecked('subject');
    let shown = 0;
    document.querySelectorAll('.career-card').forEach(card => {
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        const desc = card.querySelector('.card-text')?.textContent?.toLowerCase() || '';
        const skills = (card.dataset.skills || '').toLowerCase();
        const interests = (card.dataset.interests || '').toLowerCase().split(',');
        const subjects = (card.dataset.subjects || '').toLowerCase().split(',');

        const matchesSearch = q === '' || title.includes(q) || desc.includes(q) || skills.includes(q) || interests.join(' ').includes(q) || subjects.join(' ').includes(q);
        const matchesInterests = wantedInterests.length === 0 || wantedInterests.every(i => interests.includes(i.toLowerCase()));
        const matchesSubjects = wantedSubjects.length === 0 || wantedSubjects.every(s => subjects.includes(s.toLowerCase()));

        if (matchesSearch && matchesInterests && matchesSubjects) {
            card.closest('.col-sm-6').style.display = '';
            shown++;
        } else {
            card.closest('.col-sm-6').style.display = 'none';
        }
    });

    document.getElementById('noResults').style.display = shown ? 'none' : '';
    // trigger intersection observer refresh on visible nodes
}

// attach events
document.querySelectorAll("input[data-group]").forEach(cb => cb.addEventListener('change', applyFilters));
searchInput.addEventListener('input', applyFilters);
searchClear.addEventListener('click', () => { searchInput.value = ''; applyFilters(); });
resetBtn.addEventListener('click', () => {
    document.querySelectorAll("input[data-group]").forEach(cb => cb.checked = false);
    searchInput.value = ''; applyFilters();
});

// click on skill badges / tag to apply quick filters
cardsRow.addEventListener('click', (e) => {
    const tag = e.target.closest('.filter-pill');
    if (tag) {
        // toggle interest checkbox matching this tag
        const val = tag.dataset.tag;
        const checkbox = Array.from(document.querySelectorAll("input[data-group='interest']")).find(i => i.value === val);
        if (checkbox) { checkbox.checked = !checkbox.checked; applyFilters(); }
    }
    const skillBadge = e.target.closest('[data-skill]');
    if (skillBadge) {
        searchInput.value = skillBadge.dataset.skill; applyFilters();
    }
    const detailsBtn = e.target.closest('[data-action="open"]');
    if (detailsBtn) { openDetails(detailsBtn.dataset.id); }
});

// View toggles
document.getElementById('gridView').addEventListener('click', () => { cardsRow.className = 'row g-4'; });
document.getElementById('listView').addEventListener('click', () => { cardsRow.className = 'row g-2'; document.querySelectorAll('.col-sm-6').forEach(c => c.className = 'col-12'); });

// --- Modal details ---
const modal = new bootstrap.Modal(document.getElementById('detailModal'));
function openDetails(id) {
    const item = careers.find(c => c.id === id);
    if (!item) return;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalImage').src = item.img;
    document.getElementById('modalDescription').textContent = item.description;
    document.getElementById('modalSkills').innerHTML = item.skills.map(s => `<span class="badge bg-light text-dark me-1">${s}</span>`).join(' ');
    document.getElementById('modalSubjects').textContent = item.subjects.join(', ');
    document.getElementById('modalInterests').textContent = item.interests.join(', ');
    document.getElementById('modalQuote').textContent = item.quote;
    document.getElementById('modalTrivia').textContent = item.trivia;
    document.getElementById('modalLearnMore').href = item.link;
    modal.show();
}

// --- IntersectionObserver to reveal cards on scroll ---
const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.12 });

document.querySelectorAll('.career-card').forEach(c => io.observe(c));

// initial filter pass
applyFilters();

// keyboard support: ArrowRight / ArrowLeft scroll
let container = document.querySelector('main');
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') container.scrollBy({ left: 200, behavior: 'smooth' });
    if (e.key === 'ArrowLeft') container.scrollBy({ left: -200, behavior: 'smooth' });
});

// small UX: make cards clickable anywhere
document.querySelectorAll('.career-card').forEach(card => {
    card.addEventListener('click', (e) => {
        // if click was on a button or tag, handled elsewhere
        if (e.target.closest('button') || e.target.closest('.filter-pill') || e.target.closest('[data-skill]')) return;
        openDetails(card.dataset.id);
    });
});

// Responsive tweak: ensure cards return to grid on window resize
window.addEventListener('resize', () => { if (window.innerWidth > 768) document.querySelectorAll('.col-12').forEach(c => c.className = 'col-sm-6 col-md-4 col-lg-3'); });
