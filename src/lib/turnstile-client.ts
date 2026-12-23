/**
 * Browser side of Turnstile, for a form that contains `FormGuard.astro`. Cloudflare's script loads
 * when the visitor first touches the form, so other visits never contact it. The widget stays
 * invisible unless Cloudflare wants a click.
 */
interface Turnstile {
  render(box: HTMLElement, options: Record<string, unknown>): string;
  getResponse(id: string): string | undefined;
  reset(id: string): void;
}
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
/** How long a form waits for a token when no click is needed. */
const PATIENCE = 20_000;
/** How long it waits for Cloudflare's script. On some phones and networks it neither loads nor fails. */
const LOADING = 10_000;

const pause = (time: number) => new Promise<void>((resolve) => setTimeout(resolve, time));

let library: Promise<Turnstile> | undefined;
const load = () =>
  (library ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile is missing')));
    script.onerror = () => {
      script.remove();
      // The next attempt loads it again.
      library = undefined;
      reject(new Error('Turnstile did not load'));
    };
    document.head.appendChild(script);
  }));

export function guard(form: HTMLFormElement) {
  const box = form.querySelector<HTMLElement>('[data-sitekey]')!;
  let widget: Promise<{ api: Turnstile; id: string }> | undefined;
  let needsClick = false;

  const start = () => {
    widget ??= load().then((api) => ({
      api,
      id: api.render(box, {
        sitekey: box.dataset.sitekey,
        action: box.dataset.action,
        theme: box.dataset.theme,
        appearance: 'interaction-only',
        size: box.clientWidth < 300 ? 'compact' : 'normal',
        'before-interactive-callback': () => {
          needsClick = true;
          box.dataset.open = '';
        },
        'after-interactive-callback': () => {
          needsClick = false;
          delete box.dataset.open;
        },
        // It tries again by itself; the form says so if that does not help.
        'error-callback': () => true,
      }),
    }));
    widget.catch(() => (widget = undefined));
    return widget;
  };
  form.addEventListener('focusin', () => void start().catch(() => {}), { once: true });

  return {
    /** Resolves once the form holds a token, or when there is no hope of one: the server then refuses it. */
    async ready(): Promise<void> {
      try {
        const started = await Promise.race([start(), pause(LOADING)]);
        if (!started) return;
        const { api, id } = started;
        const end = Date.now() + PATIENCE;
        let hasScrolled = false;
        while (!api.getResponse(id) && (needsClick || Date.now() < end)) {
          if (needsClick && !hasScrolled) {
            hasScrolled = true;
            box.scrollIntoView({ block: 'center' });
          }
          await pause(100);
        }
      } catch {
        // Blocked or offline.
      }
    },
    /** A token works once, so every new attempt needs a new one. */
    reset() {
      void widget?.then(({ api, id }) => api.reset(id)).catch(() => {});
    },
  };
}
