import { useLayoutEffect, useRef } from 'react';
import { gsap, Draggable, motion } from '../motion.js';
import { AppIcon } from './icons.jsx';

/*
 * One app window. The outer element is dragged (x/y); the inner element
 * carries the open / minimise / close animations, so the two never fight.
 */
export default function Window({ app, win, os, mobile, focused }) {
  const outer = useRef(null);
  const inner = useRef(null);
  const drag = useRef(null);
  const saved = useRef({ x: 0, y: 0 });
  const { C } = app;

  /*
   * One animation driven by the window's state (open / minimised / closing).
   * Each change kills the previous tween, so reopening a closing window cancels
   * its removal, and React's dev double-effects can't leave a window invisible.
   */
  const tween = useRef(null);
  const shown = useRef(false);
  const phase = win.closing ? 'closing' : win.min ? 'min' : 'open';
  useLayoutEffect(() => {
    const el = inner.current, d = motion ? 1 : 0;
    tween.current?.kill();
    if (phase === 'open') {
      const from = shown.current ? {} : { scale: 0.88, y: 24, autoAlpha: 0 };
      tween.current = gsap.fromTo(el, from, { scale: 1, y: 0, autoAlpha: 1, duration: 0.45 * d, ease: 'back.out(1.6)' });
      shown.current = true;
    } else if (phase === 'min') {
      tween.current = gsap.to(el, { autoAlpha: 0, scale: 0.6, y: 60, duration: 0.32 * d, ease: 'power3.in' });
    } else {
      tween.current = gsap.to(el, { autoAlpha: 0, scale: 0.92, y: 16, duration: 0.22 * d, ease: 'power2.in', onComplete: () => os.remove(win.id) });
    }
    return () => { if (phase !== 'closing') tween.current?.kill(); };
  }, [phase, os, win.id]);

  // dragging (desktop only, not while maximised)
  useLayoutEffect(() => {
    if (mobile) return;
    drag.current = Draggable.create(outer.current, {
      trigger: outer.current.querySelector('.bar'),
      bounds: '.desk',
      edgeResistance: 0.85,
      zIndexBoost: false, // the OS manages stacking itself
      dragClickables: false,
      onPress: () => os.focus(win.id),
      onDragStart: () => outer.current.classList.add('dragging'),
      onDragEnd: () => outer.current.classList.remove('dragging'),
    })[0];
    return () => drag.current?.kill();
  }, [mobile, os, win.id]);

  // maximise / restore
  useLayoutEffect(() => {
    const el = outer.current, d = drag.current;
    if (mobile || !d) return;
    if (win.max) {
      saved.current = { x: gsap.getProperty(el, 'x'), y: gsap.getProperty(el, 'y') };
      d.disable();
      gsap.set(el, { x: 0, y: 0 });
    } else {
      gsap.set(el, saved.current);
      d.enable();
    }
  }, [win.max, mobile]);


  const style = mobile ? { zIndex: win.z } : { zIndex: win.z, left: win.x, top: win.y, width: win.w, height: win.h };
  const cls = `win${win.max ? ' max' : ''}${mobile ? ' sheet' : ''}${focused ? ' focused' : ''}${win.min ? ' is-min' : ''}`;

  return (
    <section className={cls} style={style} ref={outer} onPointerDown={() => os.focus(win.id)}
      role="dialog" aria-label={app.title} aria-hidden={win.min || undefined}>
      <div className="win-in" ref={inner}>
        <header className="bar" onDoubleClick={() => !mobile && os.toggleMax(win.id)}>
          <div className="lights">
            <button className="l-close" aria-label={`Close ${app.title}`} onClick={() => os.close(win.id)} />
            {!mobile && <button className="l-min" aria-label={`Minimise ${app.title}`} onClick={() => os.minimize(win.id)} />}
            {!mobile && <button className="l-max" aria-label={`${win.max ? 'Restore' : 'Maximise'} ${app.title}`} onClick={() => os.toggleMax(win.id)} />}
          </div>
          <div className="bar-title"><span className="bar-icon"><AppIcon app={app} /></span>{app.title}</div>
          {mobile ? <button className="sheet-done" onClick={() => os.close(win.id)}>Done</button> : <span className="bar-hint">{app.hint}</span>}
        </header>
        <div className="win-body" data-lenis-prevent>
          <C os={os} appId={app.id} />
        </div>
      </div>
    </section>
  );
}
