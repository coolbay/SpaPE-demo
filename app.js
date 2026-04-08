const galleryGrid = document.getElementById('galleryGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const resultCount = document.getElementById('resultCount');
const template = document.getElementById('videoCardTemplate');

const videos = Array.isArray(window.VIDEO_DATA) ? window.VIDEO_DATA : [];

function normalize(value) {
  return String(value || '').toLowerCase().trim();
}

function matchesQuery(item, query, category) {
  const haystack = [item.title, item.model, item.category, item.notes]
    .map(normalize)
    .join(' ');

  const queryPass = !query || haystack.includes(query);
  const categoryPass = category === 'all' || normalize(item.category) === category;
  return queryPass && categoryPass;
}

function render(items) {
  galleryGrid.innerHTML = '';

  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = '<h3>No matching videos</h3><p>Try a different search term or category.</p>';
    galleryGrid.appendChild(empty);
    resultCount.textContent = '0 videos';
    return;
  }

  items.forEach((item) => {
    const node = template.content.cloneNode(true);
    const video = node.querySelector('video');
    const title = node.querySelector('.video-title');
    const notes = node.querySelector('.video-notes');
    const modelChip = node.querySelector('.chip-model');
    const categoryChip = node.querySelector('.chip-category');

    if (item.videoUrl) {
      video.src = item.videoUrl;
    } else {
      video.removeAttribute('controls');
      video.setAttribute('poster', item.poster || '');
    }

    if (item.poster) {
      video.setAttribute('poster', item.poster);
    }

    title.textContent = item.title || 'Untitled result';
    notes.textContent = item.notes || '';
    modelChip.textContent = item.model || 'Model';
    categoryChip.textContent = (item.category || 'Category').replace(/^./, c => c.toUpperCase());

    galleryGrid.appendChild(node);
  });

  resultCount.textContent = `${items.length} video${items.length > 1 ? 's' : ''}`;
}

function update() {
  const query = normalize(searchInput.value);
  const category = categoryFilter.value;
  const filtered = videos.filter((item) => matchesQuery(item, query, category));
  render(filtered);
}

render(videos);
searchInput.addEventListener('input', update);
categoryFilter.addEventListener('change', update);
