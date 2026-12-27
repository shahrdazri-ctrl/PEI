// Expand the compact companion to Street-View.csv only when the directory is
// used. Keep the original model projection and the capped Maps FOV separate.
export function indexSources(data, lookup, heights = {}) {
  const totals = new Map(), offsets = new Map()
  for (const [group] of data.poses) totals.set(group, (totals.get(group) || 0) + 1)
  return data.poses.map(([group, number, id, heading, pitch, vfov, hfov]) => {
    const [title, source, files, kind] = data.groups[group]
    const [x, z, , street] = lookup.get(id)
    const order = (offsets.get(group) || 0) + 1
    offsets.set(group, order)
    const url = 'https://www.google.com/maps/@?api=1&map_action=pano&pano=' + id +
      '&heading=' + heading + '&pitch=' + pitch + '&fov=' + hfov
    const key = '#sv=' + [id, heading, pitch, vfov].join(',')
    const searchable = fold([title, files, source, street, kind, heading + '°'].join(' '))
    return {title, street, files, source, kind, number, heading, pitch, vfov: Number(vfov), id, x, z, eye: heights[id] ?? 2.55, key,
      url, searchable, order, count: totals.get(group)}
  })
}

function fold(text) {
  return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ')
}

export function matchingSources(rows, text, nearest) {
  // A copied source location may include an editor line and column.
  const query = text.trim().replace(/(\.js):\d+(?::\d+)?$/i, '$1')
  if (!query) {
    // Start with the camera at the user's location, including angles without a
    // named stop. Preserve CSV ordering within the two groups.
    if (!nearest) return rows
    return [...rows.filter(r => r.id === nearest), ...rows.filter(r => r.id !== nearest)]
  }
  if (query.startsWith('https:') && !/\/[^/]+\.js(?:#L\d+.*)?$/i.test(query)) {
    return rows.filter(r => r.url === query)
  }
  if (query.startsWith('#sv=')) return rows.filter(r => r.key === query)
  const tokens = fold(query.replace(/^(?:.*\/)?([\w-]+\.js)(?:#L\d+.*)?$/i, '$1')).split(' ')
  return rows.filter(r => r.id === query ||
    tokens.every(t => t.endsWith('.js') ? r.files.toLowerCase().split(', ').includes(t) :
      r.searchable.includes(t)))
}

function element(tag, className, text) {
  const node = document.createElement(tag)
  node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

function externalArrow() {
  const svg = 'http://www.w3.org/2000/svg'
  const arrow = document.createElementNS(svg, 'svg')
  const path = document.createElementNS(svg, 'path')
  arrow.setAttribute('viewBox', '0 0 16 16')
  arrow.setAttribute('aria-hidden', 'true')
  path.setAttribute('d', 'M3 13 13 3M4 3h9v9')
  arrow.append(path)
  return arrow
}

// Each angle has two independent destinations. A selection in the directory
// never loads the online photograph unless the user chooses its Maps link.
export function showSources(list, matches, actions) {
  const {select, highlight, active, file, sorted} = actions
  const summary = element('div', 'sourceSummary', matches.length.toLocaleString('en-CA') +
    (matches.length === 1 ? ' view' : ' views'))
  summary.setAttribute('role', 'status')
  if (file && matches.length) {
    const code = element('a', 'sourceCode', 'GitHub')
    code.append(externalArrow())
    code.href = 'https://github.com/shahrdazri-ctrl/PEI/blob/main/Charlottetown/' + encodeURIComponent(file)
    code.target = '_blank'
    code.rel = 'noopener noreferrer'
    code.title = 'Open ' + file + ' on GitHub'
    code.setAttribute('aria-label', code.title)
    if (sorted) summary.append(element('span', '', 'Closest first'))
    summary.append(code)
  } else if (matches.length) summary.append(element('span', '', 'Select a view to open it in 3D'))
  list.append(summary)
  if (!matches.length) {
    list.append(element('p', 'sourceEmpty', 'Try a street, feature, file name or panorama ID.'))
    return
  }
  const more = element('button', 'sourceMore', 'Show more views')
  const batch = 40
  let shown = 0
  function render(count) {
    const fragment = document.createDocumentFragment()
    const first = shown
    for (let row of matches.slice(shown, shown + count)) {
      const entry = element('div', 'sourceEntry')
      const button = element('button', 'sourceChoice')
      const name = element('span', 'sourceName', row.title)
      const label = row.files || row.street
      const progress = row.count > 1 ? ' · ' + row.order + '/' + row.count : ''
      const info = element('span', 'sourceMeta', row.heading + '°' + progress + ' · ' + label)
      button.title = 'View in 3D · ' + row.street + ' · ' + row.kind + ' · ' + label
      button.append(name, info)
      if (row.kind === 'Measurement frame') {
        button.append(element('span', 'frameNote', 'Original zoom or tilt unknown'))
      }
      button.onclick = () => select(row)
      if (active === row) {
        button.classList.add('active')
        button.setAttribute('aria-current', 'location')
      }
      const photo = element('a', 'sourcePhoto', 'Photo')
      photo.href = row.url
      photo.target = '_blank'
      photo.rel = 'noopener noreferrer'
      photo.title = 'Open Google Street View in a new tab'
      photo.setAttribute('aria-label', row.title + ' · ' + row.heading + '° · ' + photo.title)
      photo.append(externalArrow())
      entry.append(button, photo)
      entry.onpointerenter = () => highlight(row)
      entry.addEventListener('focusin', () => highlight(row))
      entry.onpointerleave = () => highlight(null)
      entry.addEventListener('focusout', e => {
        if (!entry.contains(e.relatedTarget)) highlight(null)
      })
      fragment.append(entry)
      shown++
    }
    list.append(fragment)
    if (shown < matches.length) list.append(more)
    if (first) list.querySelectorAll('.sourceChoice')[first]?.focus({preventScroll:true})
  }
  more.onclick = () => {more.remove();render(batch)}
  const activeIndex = active ? matches.indexOf(active) : -1
  render(Math.max(batch, activeIndex + 1))
}
