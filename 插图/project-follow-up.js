function mountProjectFollowUp({ stage, svg, read }, value) {
  const { Cam, fit, proj, facing, rings, prism, rrect, ringAt, poly, solid, put, seg, mk, clamp,
    tween, tset, tval, tdone, register, pointer, disposer } = HL;
  const bag = disposer();
  const camera = Cam(45, .5, 1.67);
  const stops = [
    { x: -49, y: -34, height: 17, name: 'goal' },
    { x: 9, y: -34, height: 30, name: 'dependency' },
    { x: 67, y: -34, height: 48, name: 'review' }
  ];
  fit(camera, [[-80, -63, 0], [104, -63, 0], [-80, 17, 0], [104, 17, 0], [-70, -56, 43], [88, -56, 75]], 200, 162);
  const project = proj(camera);
  const front = facing(camera);
  const base = solid(svg);
  put(base, prism(project, front, ...rings(-80, -63, 104, 17, 12, 2), 0, 8));
  mk('path', { d: seg(project(-68, -34, 8), project(92, -34, 8)), class: 'dash' }, svg);
  let active = -1;

  for (const stop of stops) {
    const group = mk('g', {}, svg);
    stop.body = solid(group);
    stop.mark = mk('path', { class: 'nf lo' }, group);
    stop.shape = rings(stop.x - 21, stop.y - 22, stop.x + 21, stop.y + 22, 7, 1.4);
    stop.inset = rrect(stop.x - 9, stop.y - 8, stop.x + 9, stop.y + 8, 3, 6);
    stop.lift = tween(0);
    stop.target = project(stop.x, stop.y, stop.height);
  }

  const animation = register(stage, (_dt, now) => {
    let moving = false;
    stops.forEach((stop, index) => {
      const z = stop.height + tval(stop.lift, now);
      if (z !== stop.lastHeight) {
        stop.lastHeight = z;
        put(stop.body, prism(project, front, ...stop.shape, 8, z));
        stop.mark.setAttribute('d', poly(ringAt(project, stop.inset, z)));
      }
      stop.body.sil.classList.toggle('hi', index === (active < 0 ? 2 : active));
      moving ||= !tdone(stop.lift, now);
    });
    return moving;
  });
  bag.add(animation.unregister);
  function select(next) {
    if (active === next) return;
    active = next;
    const now = performance.now();
    stops.forEach((stop, index) => {
      const distance = Math.abs(index - next);
      tset(stop.lift, next < 0 ? 0 : value / (distance + 1), now, next < 0 ? 0 : distance * 40);
    });
    read.textContent = stops[next]?.name ?? 'rest';
    animation.wake();
  }

  bag.add(pointer(stage, {
    move: ([x, y]) => {
      const distance = stops.map(({ target }) => Math.hypot(x - target[0], y - target[1]));
      const nearest = Math.min(...distance);
      select(nearest < 69 ? distance.indexOf(nearest) : -1);
    },
    leave: () => select(-1)
  }));
  read.textContent = 'rest';
  bag.add(() => svg.replaceChildren());
  return { set(next) { value = clamp(next, 12, 26); }, destroy: bag.dispose };
}

hairline({
  name: 'project-follow-up',
  means: 'Three checkpoints share one project, with the next review raised on the track.',
  rules: [1, 2, 4, 5, 6, 7, 9, 10],
  range: [12, 19, 26],
  tour: [[113, 151], [199, 176], [283, 186], null],
  mount: mountProjectFollowUp
});
