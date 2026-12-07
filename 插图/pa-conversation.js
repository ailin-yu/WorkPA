function mountPaConversation({ stage, svg, read }, value) {
  const { Cam, fit, proj, facing, rings, prism, solid, put, seg, mk, clamp,
    tween, tset, tval, tdone, register, pointer, disposer } = HL;
  const bag = disposer();
  const camera = Cam(45, .5, 1.54);
  const cards = [
    { x: 8, y: -41, width: 81, depth: 42, level: 29, name: 'context' },
    { x: -16, y: 3, width: 94, depth: 47, level: 47, name: 'dialogue' },
    { x: -62, y: 55, width: 78, depth: 37, level: 19, name: 'handoff' }
  ];
  fit(camera, [[-65, -48, 0], [92, -48, 0], [-65, 96, 0], [92, 96, 0], [-16, 3, 78], [89, -41, 60]], 200, 162);
  const project = proj(camera);
  const front = facing(camera);
  const bounds = (x, y, width, depth, radius) => rings(x, y, x + width, y + depth, radius, 1.4);
  const base = solid(svg);
  put(base, prism(project, front, ...bounds(-65, -48, 157, 144, 8), 0, 7));
  let active = -1;

  for (const card of cards) {
    const group = mk('g', {}, svg);
    card.body = solid(group);
    card.mark = mk('path', { class: 'nf lo' }, group);
    card.lift = tween(0);
    card.target = project(card.x + card.width / 2, card.y + card.depth / 2, card.level + 5);
  }

  const animation = register(stage, (_dt, now) => {
    let moving = false;
    cards.forEach((card, index) => {
      const z = card.level + tval(card.lift, now);
      if (z !== card.lastHeight) {
        card.lastHeight = z;
        const { x, y, width, depth } = card;
        put(card.body, prism(project, front, ...bounds(x, y, width, depth, 7), z, z + 5));
        card.mark.setAttribute('d',
          seg(project(x + 12, y + 14, z + 5), project(x + width - 13, y + 14, z + 5)) +
          seg(project(x + 12, y + 24, z + 5), project(x + width * .57, y + 24, z + 5)));
      }
      card.body.sil.classList.toggle('hi', index === (active < 0 ? 1 : active));
      moving ||= !tdone(card.lift, now);
    });
    return moving;
  });
  bag.add(animation.unregister);
  function select(next) {
    if (active === next) return;
    active = next;
    const now = performance.now();
    cards.forEach((card, index) => {
      const distance = Math.abs(index - next);
      tset(card.lift, next < 0 ? 0 : value / (distance + 1), now, next < 0 ? 0 : distance * 40);
    });
    read.textContent = cards[next]?.name ?? 'rest';
    animation.wake();
  }

  bag.add(pointer(stage, {
    move: ([x, y]) => {
      const distance = cards.map(({ target }) => Math.hypot(x - target[0], y - target[1]));
      const nearest = Math.min(...distance);
      select(nearest < 82 ? distance.indexOf(nearest) : -1);
    },
    leave: () => select(-1)
  }));
  read.textContent = 'rest';
  bag.add(() => svg.replaceChildren());
  return { set(next) { value = clamp(next, 12, 26); }, destroy: bag.dispose };
}

hairline({
  name: 'pa-conversation',
  means: 'A conversation keeps its context and lifts the next handoff into view.',
  rules: [1, 2, 4, 5, 7, 9, 10],
  range: [12, 19, 26],
  tour: [[224, 105], [196, 148], [111, 204], null],
  mount: mountPaConversation
});
