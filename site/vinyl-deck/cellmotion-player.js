import { VinylDeck } from './vinyl-deck.js';
import { t } from './locale.js';

// Keep the upstream sprite renderer and audio state machine. CellMotion owns the
// player display and gives the needle a physical parking position on pause.
class CellMotionVinylDeck extends VinylDeck {
  static get observedAttributes() {
    return [...VinylDeck.observedAttributes, 'presentation'];
  }

  attributeChangedCallback(name, previous, value) {
    if (name !== 'presentation') {
      super.attributeChangedCallback(name, previous, value);
    } else if (previous !== value) {
      if (value === 'card' && ['playing', 'paused'].includes(this.state)) this.tNote = performance.now() / 1000;
      this.rebuildHints();
    }
  }

  get cueing() {
    return this.state === 'loading' || this.resuming;
  }

  pressTransport() {
    this.userToggle();
  }

  rebuildHints() {
    if (this.getAttribute('presentation') === 'card') {
      this.hl.hidden = false;
      super.rebuildHints();
    } else {
      this.hints?.el.remove();
      this.hints = null;
      this.hl.hidden = true;
    }
  }

  hintIn(time) {
    const hint = super.hintIn(time);
    return {
      ...hint,
      title: this.meta?.title || t('untitled'),
      copy: this.missing ? t('notFound') : this.getAttribute('copy') || t(this.hasAttribute('data-inspect') ? 'viewDeck' : 'playDisc')
    };
  }

  refreshLanguage() {
    this.sr.textContent = '';
    this.aria();
    this.kick();
  }

  aria() {
    const overview = this.hasAttribute('data-inspect');
    this.hit.tabIndex = overview ? -1 : 0;
    if (overview) {
      const finish = this.closest('[data-finish]')?.dataset.finish;
      this.hit.setAttribute('aria-label', [t('viewDeck'), t(finish)].filter(Boolean).join(' · '));
      return;
    }
    const state = this.state;
    const action = this.cueing ? 'cancel' : state === 'playing' ? 'pause' : state === 'paused' ? 'resume' : 'play';
    const track = this.meta?.title || t('untitled');
    this.hit.setAttribute('aria-label', `${t(action)} · ${track}`);
  }

  say(message) {
    if (message === 'Paused' || message === 'Ended') {
      super.say(t(message.toLowerCase()));
    } else if (message.startsWith('Playing ')) {
      super.say(`${t('playing')} · ${this.meta?.title || t('untitled')}`);
    } else {
      super.say(message);
    }
  }

  // A delayed spin-up may still be scheduled even when the platter is stationary.
  coast(duration = 2) {
    return super.coast(Math.abs(this.omega) > .01 ? duration : 0);
  }

  armTo(angle, height, peak) {
    // The arm can already be at the new target while an opposite move is queued.
    void this.tw('arm', 0, () => {});
    void this.tw('lift', 0, () => {});
    return super.armTo(angle, height, peak);
  }

  moveRecord(seated) {
    const target = seated ? 1 : 0;
    const { recA: opacity, recP: placement } = this;
    const distance = Math.max(Math.abs(target - opacity), Math.abs(target - placement));
    return this.tw('rec', distance * (seated ? .48 : .36), progress => {
      this.recA = opacity + (target - opacity) * progress;
      this.recP = placement + (target - placement) * progress;
    });
  }

  async clearPlatter(sequence) {
    const { rest, pause } = this.lv();
    // Cancel any unfinished drop before lifting the arm or fading from its current pose.
    const hold = this.tw('rec', 0, () => {});
    const [parked] = await Promise.all([
      this.armTo(this.poses().rest.angle, rest, pause),
      this.coast(1.2),
      hold
    ]);
    if (!parked || sequence !== this.seq) return false;
    return (await this.moveRecord(false)) && sequence === this.seq;
  }

  async settle() {
    const sequence = ++this.seq;
    this.resuming = false;
    if (this.recA > 0 || this.tweens.some(tween => tween.ch === 'rec')) {
      this.player?.pause(true);
      if (!(await this.clearPlatter(sequence))) return;
    }

    const { ready, rest } = this.poses();
    const levels = this.lv();
    if (this.state === 'hover') await this.armTo(ready.angle, levels.cue, levels.hover);
    else if (this.state === 'idle') await this.armTo(rest.angle, levels.rest, levels.cue);
  }

  async endSeq(reason) {
    if (reason === 'end') return super.endSeq(reason);

    const sequence = ++this.seq;
    this.resuming = false;
    this.player?.pause(true);
    if (await this.clearPlatter(sequence)) this.fire('RETURNED');
  }

  toggle() {
    if (this.state === 'loading') {
      this.stop();
    } else if (this.state === 'paused' && this.resuming) {
      this.pauseSeq();
    } else {
      super.toggle();
    }
  }

  pauseSeq() {
    const sequence = ++this.seq;
    this.resuming = false;
    this.player?.pause(true);
    void this.clearPlatter(sequence);
    this.notifyTransport();
  }

  async resume() {
    if (this.state !== 'paused' || this.resuming) return;
    const sequence = ++this.seq;
    const { playStart, runout } = this.poses();
    const { cue } = this.lv();
    const progress = this.duration > 0 ? Math.min(1, Math.max(0, this.currentTime / this.duration)) : 0;
    const groove = playStart.angle + (runout.angle - playStart.angle) * progress;

    this.resuming = true;
    this.notifyTransport();
    try {
      const [positioned, mounted] = await Promise.all([
        this.armTo(groove, cue, cue),
        this.moveRecord(true)
      ]);
      if (!positioned || !mounted || sequence !== this.seq) return;
      this.resuming = false;
      await super.resume();
    } finally {
      if (sequence === this.seq) this.resuming = false;
      this.notifyTransport();
    }
  }

  notifyTransport() {
    this.dispatchEvent(new Event('transportchange'));
  }
}

customElements.define('cellmotion-vinyl-deck', CellMotionVinylDeck);
