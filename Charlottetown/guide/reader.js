// Reading copy only. The model and this guide share their exact source index.
import { indexSources, matchingSources } from '../src/sourceDirectory.js'

const id = x => document.getElementById(x)
const pages = [...document.querySelectorAll('main article')]
const chapters = [...document.querySelectorAll('#chapters a')]
const repo = 'https://github.com/shahrdazri-ctrl/PEI/blob/main/Charlottetown/'
const node = (tag, text) => {
  const el = document.createElement(tag)
  if (text) el.textContent = text
  return el
}
const link = (text, url) => {
  const el = node('a', text)
  el.href = url
  if (!url.startsWith('#')) {
    el.target = '_blank'
    el.rel = 'noopener noreferrer'
  }
  return el
}

function copyButton(text, caption) {
  const btn = node('button', caption)
  btn.type = 'button'
  btn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const t = node('textarea')
      t.value = text
      btn.after(t)
      t.select()
      let done = false
      try { done = document.execCommand('copy') } catch {}
      if (!done) {
        btn.textContent = 'Select and copy'
        t.onblur = () => { t.remove(); btn.textContent = caption }
        return
      }
      t.remove()
      btn.focus({preventScroll:true})
    }
    btn.textContent = 'Copied'
    setTimeout(() => { btn.textContent = caption }, 1600)
  }
  return btn
}
for (const table of document.querySelectorAll('.table-wrap:not(.pairs) table')) {
  const headings = [...table.querySelectorAll('thead th')].map(h => h.textContent)
  table.classList.add('labelled')
  table.dataset.columns = headings.length
  for (const row of table.querySelectorAll('tbody tr')) {
    for (const [i,cell] of [...row.cells].entries()) cell.dataset.label = headings[i]
  }
}
for (const pre of document.querySelectorAll('pre')) {
  const wrapper = node('div')
  wrapper.className = 'snippet'
  pre.before(wrapper)
  wrapper.append(pre,copyButton(pre.textContent, 'Copy'))
}

let rows, hits, count, active
const pageSize = 32
const query = id('query')
const more = id('more')
const list = id('results')

function showBatch() {
  const batch = hits.slice(count, count + pageSize)
  const first = count
  for (const r of batch) {
    const item = node('section')
    const meta = node('div', r.street + ' · ' + r.heading + '° · ' + r.kind)
    meta.className = 'meta'
    const files = node('div')
    files.className = 'files'
    for (const file of r.files.split(', ').filter(Boolean)) files.append(link(file, repo + file))
    files.append(link(r.source + ' #' + r.number, repo + r.source))
    const actions = node('div')
    actions.className = 'actions'
    const photo = link('Street View ', r.url)
    const arrow = node('span','→')
    arrow.className = 'out'
    arrow.setAttribute('aria-hidden','true')
    photo.append(arrow)
    actions.append(photo, copyButton(r.key, 'Copy model view'))
    const data = node('details')
    data.append(node('summary', 'Camera settings'),
      node('p', 'World X ' + r.x + ' m · Z ' + r.z + ' m · Pitch ' + r.pitch +
        '° · Vertical field of view ' + r.vfov + '°'), node('code', r.key))
    item.append(meta, node('h3', r.title), files, actions, data)
    list.append(item)
  }
  count += batch.length
  id('total').textContent = hits.length
    ? 'Showing ' + count.toLocaleString('en-CA') + ' of ' + hits.length.toLocaleString('en-CA') + (hits.length===1?' match':' matches')
    : 'No matches. Try a street name or a shorter feature description.'
  more.hidden = count === hits.length
  if (first) list.children[first]?.querySelector('.actions a').focus({preventScroll:true})
}
function search() {
  if (!rows) {
    const [poses, cameras] = JSON.parse(id('register').textContent)
    const locations = new Map()
    for (const [street, places] of Object.entries(cameras)) {
      for (const [x,z,pano] of places) locations.set(pano,[x,z,pano,street])
    }
    rows = indexSources(poses,locations)
  }
  hits = matchingSources(rows,query.value)
  count = 0
  list.replaceChildren()
  showBatch()
}
more.onclick = showBatch
query.oninput = search
for (const option of document.querySelectorAll('.examples button')) {
  option.onclick = () => { query.value = option.textContent; search() }
}

function visit() {
  if (location.hash === '#content') return
  const target = id(location.hash.slice(1))
  const page = target?.closest('article') || pages[0]
  if (active !== page) {
    active = page
    pages.forEach(el => { el.hidden = el !== page })
    for (const el of chapters) {
      if (el.hash === '#' + page.id) {
        el.setAttribute('aria-current','page')
        if (innerWidth <= 850) el.scrollIntoView({block:'nearest', inline:'nearest'})
      } else el.removeAttribute('aria-current')
    }
    const toc = id('topics')
    toc.replaceChildren()
    const headings = page.querySelectorAll('h2')
    if (headings.length) toc.append(node('strong','In this chapter'))
    for (const h of headings) toc.append(link(h.textContent,'#'+h.id))
    if (page.id === 'index' && !rows) search()
  }
  if (target && target !== page) target.scrollIntoView()
  else window.scrollTo(0,0)
}
window.addEventListener('hashchange', visit)
for (const el of document.querySelectorAll('a[href^="#"]')) {
  el.addEventListener('click', () => { if (location.hash === el.hash) visit() })
}
visit()
