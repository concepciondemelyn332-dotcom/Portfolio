// script.js - load data.json and populate the page (clears containers first)
fetch('data.json')
  .then(r => {
    if (!r.ok) throw new Error('Failed to load data.json');
    return r.json();
  })
  .then(d => {
    // header values
    document.getElementById('name').textContent = d.name || 'Demelyn Concepcion';
    document.getElementById('subtitle').textContent = d.title || 'AI-First Software Engineer · Web Developer · IT Student';
    document.getElementById('location').textContent = d.location || '';
    document.getElementById('phone').textContent = d.phone || '';
    document.getElementById('email').textContent = d.email || '';
    document.getElementById('email').href = 'mailto:' + (d.email || '');
    document.getElementById('facebook').href = d.facebook || '#';
    document.getElementById('github').href = d.github || '#';

    // avatar
    if (d.avatar) {
      const av = document.getElementById('avatar');
      av.src = d.avatar;
      av.alt = d.name || 'Avatar';
    }

    // about
    document.getElementById('about-text').textContent = d.about || '';

    // tech grid
    const techGrid = document.getElementById('tech-grid');
    techGrid.innerHTML = '';
    (d.tech || []).forEach(group => {
      const block = document.createElement('div');
      block.className = 'tech-block';
      const h4 = document.createElement('h4');
      h4.textContent = group.title;
      const p = document.createElement('p');
      p.textContent = (group.items || []).join(', ');
      block.appendChild(h4);
      block.appendChild(p);
      techGrid.appendChild(block);
    });

    // skills
    const skillsList = document.getElementById('skills-list');
    skillsList.innerHTML = '';
    (d.skills || []).forEach(sg => {
      const el = document.createElement('div');
      el.className = 'skill-category';
      const h4 = document.createElement('h4');
      h4.textContent = sg.title;
      const ul = document.createElement('ul');
      (sg.items || []).forEach(it => {
        const li = document.createElement('li');
        li.textContent = it;
        ul.appendChild(li);
      });
      el.appendChild(h4);
      el.appendChild(ul);
      skillsList.appendChild(el);
    });

    // experience
    const expList = document.getElementById('experience-list');
    expList.innerHTML = '';
    (d.experience || []).forEach(e => {
      const el = document.createElement('div');
      el.className = 'exp-item';
      const h4 = document.createElement('h4');
      h4.textContent = `${e.role} — ${e.company}${e.years ? ' · ' + e.years : ''}`;
      const p = document.createElement('p');
      p.textContent = e.description;
      el.appendChild(h4);
      el.appendChild(p);
      expList.appendChild(el);
    });

    // education
    const eduList = document.getElementById('education-list');
    eduList.innerHTML = '';
    (d.education || []).forEach(ed => {
      const el = document.createElement('div');
      el.className = 'education-item';
      el.innerHTML = `<strong>${ed.degree}</strong><div style="color:var(--muted)">${ed.place}${ed.year ? ' · ' + ed.year : ''}</div>`;
      eduList.appendChild(el);
    });

    // achievements
    const achList = document.getElementById('achievements-list');
    achList.innerHTML = '';
    (d.achievements || []).forEach(a => {
      const el = document.createElement('div');
      el.className = 'achievement-item';
      el.textContent = '• ' + a;
      achList.appendChild(el);
    });

    // small entrance sequencing for header (stagger)
    document.querySelectorAll('.fade-in').forEach((el, i) => {
      el.style.animationDelay = (i * 120) + 'ms';
    });

  })
  .catch(err => {
    console.error(err);
  });
