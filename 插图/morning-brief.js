function mountMorningBrief({ stage, svg, read }, value) {
  const { Cam, fit, proj, facing, rings, prism, solid, put, seg, mk, clamp,
    tween, tset, tval, tdone, register, pointer, disposer } = HL;
  const bag = disposer();
  const camera = Cam(45, .5, 1.70);
  const layers = [
    { x: -22, y: -51, width: 101, depth: 70, level: 10, name: 'updates' },
    { x: -34, y: -32, width: 101, depth: 68, level: 28, name: 'summary' },
    { x: -49, y: -4, width: 101, depth: 63, level: 50, name: 'decision' }
  ];
  fit(camera, [[-53, -55, 0], [86, -55, 0], [-53, 66, 0], [86, 66, 0], [-49, -4, 70], [83, 59, 54]], 200, 162);
  const project = proj(camera);
  const front = facing(camera);
  const bounds = (x, y, width, depth, radius) => rings(x, y, x + width, y + depth, radius, 1.6);
  const tray = solid(svg);
  put(tray, prism(project, front, ...bounds(-53, -55, 139, 121, 11), 0, 6));
  let active = -1;

  for (const layer of layers) {
    const group = mk('g', {}, svg);
    layer.body = solid(group);
    layer.mark = mk('path', { class: 'nf lo' }, group);
    layer.lift = tween(0);
    layer.target = project(layer.x + 50, layer.y + layer.depth - 12, layer.level + 4);
  }

  const animation = register(stage, (_dt, now) => {
    let moving = false;
    layers.forEach((layer, index) => {
      const shift = tval(layer.lift, now);
      if (shift !== layer.lastShift) {
        layer.lastShift = shift;
        const { y, level, depth, width } = layer;
        const x = layer.x + shift;
        put(layer.body, prism(project, front, ...bounds(x, y, width, depth, 9), level, level + 4));
        layer.mark.setAttribute('d',
          seg(project(x + 13, y + depth - 20, level + 4), project(x + 76, y + depth - 20, level + 4)) +
          seg(project(x + 13, y + depth - 11, level + 4), project(x + 51, y + depth - 11, level + 4)));
      }
      layer.body.sil.classList.toggle('hi', index === (active < 0 ? 2 : active));
      moving ||= !tdone(layer.lift, now);
    });
    return moving;
  });
  bag.add(animation.unregister);
  function select(next) {
    if (active === next) return;
    active = next;
    const now = performance.now();
    layers.forEach((layer, index) => {
      const distance = Math.abs(index - next);
      tset(layer.lift, next < 0 ? 0 : value / (distance + 1), now, next < 0 ? 0 : distance * 40);
    });
    read.textContent = layers[next]?.name ?? 'rest';
    animation.wake();
  }

  bag.add(pointer(stage, {
    move: ([x, y]) => {
      const distance = layers.map(({ target }) => Math.hypot(x - target[0], y - target[1]));
      const nearest = Math.min(...distance);
      select(nearest < 74 ? distance.indexOf(nearest) : -1);
    },
    leave: () => select(-1)
  }));
  read.textContent = 'rest';
  bag.add(() => svg.replaceChildren());
  return { set(next) { value = clamp(next, 14, 31); }, destroy: bag.dispose };
}

hairline({
  name: 'morning-brief',
  means: 'A tray of updates surfaces the one decision that is ready for the user.',
  rules: [1, 2, 4, 5, 7, 9, 10],
  range: [14, 22, 31],
  tour: [[250, 169], [217, 152], [154, 129], null],
  mount: mountMorningBrief
});
