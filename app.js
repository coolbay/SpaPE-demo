const gallery = document.getElementById('gallery');
const sectionTemplate = document.getElementById('categorySectionTemplate');
const cardTemplate = document.getElementById('videoCardTemplate');

const videos = Array.isArray(window.VIDEO_DATA) ? window.VIDEO_DATA : [];

function toTitleCase(value) {
  return String(value || '')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function groupByCategory(items) {
  return items.reduce((groups, item) => {
    const key = String(item.category || 'uncategorized').toLowerCase();

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(item);
    return groups;
  }, {});
}

function createVideoCard(item) {
  const node = cardTemplate.content.cloneNode(true);
  const video = node.querySelector('video');
  const title = node.querySelector('.video-title');
  const notes = node.querySelector('.video-notes');

  if (item.videoUrl) {
    video.src = item.videoUrl;
  } else {
    video.removeAttribute('controls');
    video.setAttribute('aria-label', `${item.title || 'Video'} placeholder`);
  }

  if (item.poster) {
    video.setAttribute('poster', item.poster);
  }

  title.textContent = item.title || 'Untitled result';
  notes.textContent = item.notes || 'Result video.';

  return node;
}

function createCategorySection(category, items) {
  const node = sectionTemplate.content.cloneNode(true);
  const kicker = node.querySelector('.category-kicker');
  const title = node.querySelector('.category-title');
  const count = node.querySelector('.category-count');
  const grid = node.querySelector('.video-grid');

  kicker.textContent = 'Category';
  title.textContent = toTitleCase(category);
  count.textContent = `${items.length} video${items.length === 1 ? '' : 's'}`;

  items.forEach((item) => {
    grid.appendChild(createVideoCard(item));
  });

  return node;
}

function render() {
  gallery.innerHTML = '';

  if (!videos.length) {
    const empty = document.createElement('section');
    empty.className = 'empty-state';
    empty.innerHTML = '<h2>No videos available</h2><p>Add entries in videos.js to populate the page.</p>';
    gallery.appendChild(empty);
    return;
  }

  const groups = groupByCategory(videos);

  Object.entries(groups).forEach(([category, items]) => {
    gallery.appendChild(createCategorySection(category, items));
  });
}

render();
