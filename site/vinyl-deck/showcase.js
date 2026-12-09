import './cellmotion-player.js?v=audio-priority';
import { bindVinylLanguage, t } from './locale.js';

const decks = [...document.querySelectorAll('cellmotion-vinyl-deck')];
const materials = document.querySelector('.vinyl-materials');
const cardToggle = document.querySelector('#vinyl-card-toggle');
const status = document.querySelector('.vinyl-status');
const mediaUrls = new Map();
let notice = null;

function renderNotice() {
  status.textContent = notice ? [t(notice.key), notice.name].filter(Boolean).join(' · ') : '';
}

const title = document.querySelector('.vinyl-intro h1');
const subtitle = document.querySelector('.vinyl-intro p');
const backLink = document.querySelector('.vinyl-overview-link');
const cards = new Map([...materials.querySelectorAll('[data-finish]')].map(card => [card.dataset.finish, card]));
let activeFinish = null;

function finishURL(finish) {
  const url = new URL(window.location.href);
  if (finish) url.searchParams.set('finish', finish);
  else url.searchParams.delete('finish');
  return url;
}

function renderViewText() {
  title.textContent = t(activeFinish || 'vinyl');
  subtitle.textContent = t(activeFinish ? 'detailSubtitle' : 'subtitle');
  document.title = activeFinish ? `${t(activeFinish)} · ${t('mainTitle')}` : t('mainTitle');
  for (const [finish, card] of cards) {
    card.querySelector('.vinyl-zoom').setAttribute('aria-label', `${t('viewDeck')} · ${t(finish)}`);
  }
}

function pauseOtherDecks(selected) {
  for (const deck of decks) {
    if (deck === selected) continue;
    if (deck.state === 'loading') deck.stop();
    else if (deck.state === 'playing') deck.pause();
    else if (deck.cueing) deck.toggle();
  }
}

function applyView(moveFocus = false) {
  const finish = new URLSearchParams(window.location.search).get('finish');
  const previous = activeFinish;
  activeFinish = cards.has(finish) ? finish : null;
  materials.toggleAttribute('data-detail', Boolean(activeFinish));
  materials.closest('main').toggleAttribute('data-single', Boolean(activeFinish));
  backLink.hidden = !activeFinish;
  backLink.href = finishURL(null);

  for (const [name, card] of cards) {
    card.hidden = Boolean(activeFinish && name !== activeFinish);
    card.querySelector('.vinyl-zoom').href = finishURL(name);
    const deck = card.querySelector('cellmotion-vinyl-deck');
    deck.toggleAttribute('data-inspect', !activeFinish);
    deck.refreshLanguage();
    if (!card.hidden) deck.loadArm();
  }

  if (activeFinish && previous !== activeFinish) {
    pauseOtherDecks(cards.get(activeFinish).querySelector('cellmotion-vinyl-deck'));
  }
  renderViewText();
  if (!moveFocus) return;
  if (activeFinish) {
    title.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  } else if (previous) {
    cards.get(previous).querySelector('.vinyl-zoom').focus();
  }
}

function openFinish(finish) {
  history.pushState({ vinylFromOverview: true }, '', finishURL(finish));
  applyView(true);
}

function plainClick(event) {
  return event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

for (const [finish, card] of cards) {
  const link = card.querySelector('.vinyl-zoom');
  const deck = card.querySelector('cellmotion-vinyl-deck');
  link.addEventListener('click', event => {
    if (!plainClick(event)) return;
    event.preventDefault();
    openFinish(finish);
  });
  deck.addEventListener('click', event => {
    if (activeFinish || !plainClick(event)) return;
    event.preventDefault();
    event.stopPropagation();
    openFinish(finish);
  }, true);
}

backLink.addEventListener('click', event => {
  if (!plainClick(event)) return;
  event.preventDefault();
  if (history.state?.vinylFromOverview) history.back();
  else {
    history.replaceState(history.state, '', finishURL(null));
    applyView(true);
  }
});

window.addEventListener('popstate', () => applyView(true));

const stageResize = new ResizeObserver(entries => {
  for (const { target, contentRect } of entries) {
    if (!contentRect.width) continue;
    const deck = target.querySelector('cellmotion-vinyl-deck');
    const stage = deck.man?.stage;
    const aspect = stage ? stage.w / stage.h : 1019 / 661;
    const width = contentRect.width * .88;
    const heightLimitedWidth = contentRect.height * aspect * .96;
    const size = Math.round(activeFinish ? Math.min(width, heightLimitedWidth) : width);
    if (size <= 0 || deck.getAttribute('size') === String(size)) continue;
    deck.setAttribute('size', size);
    deck.style.width = `${size}px`;
  }
});

function attachTransport(deck) {
  const transport = deck.closest('.vinyl-material').querySelector('.vinyl-transport');
  const play = transport.querySelector('.vinyl-play');
  const eject = transport.querySelector('.vinyl-eject');
  const track = transport.querySelector('.vinyl-track');
  const elapsed = transport.querySelector('time');
  const progress = transport.querySelector('progress');

  function update() {
    const hasAudioPosition = ['playing', 'paused', 'ended'].includes(deck.state);
    const seconds = hasAudioPosition ? Math.floor(deck.currentTime || 0) : 0;
    const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    const running = deck.state === 'playing';
    const transitioning = deck.state === 'ended';

    play.dataset.action = deck.cueing ? 'cancel' : running ? 'pause' : 'play';
    play.setAttribute('aria-label', t(deck.cueing ? 'cancel' : running ? 'pause' : deck.state === 'paused' ? 'resume' : 'play'));
    play.disabled = transitioning || !deck.nowPlaying;
    eject.disabled = transitioning || !['loading', 'playing', 'paused'].includes(deck.state);
    track.textContent = deck.nowPlaying?.title || deck.getAttribute('title') || t('untitled');
    elapsed.textContent = clock;
    elapsed.dateTime = `PT${seconds}S`;
    progress.value = deck.duration > 0 ? Math.min(1, seconds / deck.duration) : 0;
  }

  play.addEventListener('click', () => deck.pressTransport());
  eject.addEventListener('click', () => deck.stop());
  for (const event of ['statechange', 'transportchange', 'timeupdate', 'trackchange']) {
    deck.addEventListener(event, update);
  }
  function claimPlayback() {
    pauseOtherDecks(deck);
  }
  deck.addEventListener('statechange', ({ detail }) => {
    if (detail.state === 'loading' || detail.state === 'playing') claimPlayback();
  });
  deck.addEventListener('transportchange', () => {
    if (deck.cueing) claimPlayback();
  });
  deck.addEventListener('error', () => {
    notice = { key: 'playerError' };
    renderNotice();
  });
  stageResize.observe(deck.parentElement);
  return update;
}

const updates = decks.map(attachTransport);
applyView();
bindVinylLanguage(() => {
  for (const deck of decks) deck.refreshLanguage();
  for (const update of updates) update();
  renderViewText();
  renderNotice();
});

cardToggle.addEventListener('click', () => {
  const showCard = cardToggle.getAttribute('aria-pressed') !== 'true';
  cardToggle.setAttribute('aria-pressed', showCard);
  materials.toggleAttribute('data-card', showCard);
  for (const deck of decks) {
    if (showCard) deck.setAttribute('presentation', 'card');
    else deck.removeAttribute('presentation');
  }
});

function useLocalFile(event, attribute) {
  const file = event.currentTarget.files?.[0];
  if (!file) return;
  const previous = mediaUrls.get(attribute);
  const url = URL.createObjectURL(file);
  mediaUrls.set(attribute, url);
  for (const deck of decks) {
    if (attribute === 'src') {
      deck.stop();
      deck.setAttribute('title', file.name.replace(/\.[^.]+$/, ''));
    }
    deck.setAttribute(attribute, url);
  }
  if (previous) URL.revokeObjectURL(previous);
  notice = { key: attribute === 'src' ? 'loadedAudio' : 'loadedCover', name: file.name };
  renderNotice();
  event.currentTarget.value = '';
}

document.querySelector('#vinyl-audio').addEventListener('change', event => useLocalFile(event, 'src'));
document.querySelector('#vinyl-cover').addEventListener('change', event => useLocalFile(event, 'cover'));
