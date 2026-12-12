const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let dark=matchMedia('(prefers-color-scheme: dark)').matches;try{const pref=localStorage.getItem('pref-theme');if(pref)dark=pref==='dark'}catch{}document.body.classList.toggle('dark',dark);document.querySelector('#theme').onclick=()=>{dark=!dark;document.body.classList.toggle('dark',dark);try{localStorage.setItem('pref-theme',dark?'dark':'light')}catch{}};
document.querySelectorAll('header nav a').forEach(a=>{if(location.pathname.startsWith(a.pathname))a.setAttribute('aria-current','page')});
document.querySelectorAll('.prose pre').forEach(pre=>{const code=pre.querySelector('code');if(!code||!navigator.clipboard)return;const button=document.createElement('button');button.className='copy-code';button.textContent='Copy';button.onclick=async()=>{try{await navigator.clipboard.writeText(code.textContent);button.textContent='Copied';setTimeout(()=>button.textContent='Copy',1500)}catch{button.textContent='Unable to copy'}};pre.prepend(button)});
const query=document.querySelector('#query');if(query)fetch('/index.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(posts=>{const result=document.querySelector('#search-results'),status=document.querySelector('#search-status');function search(){const q=query.value.trim().toLowerCase();const found=posts.filter(p=>(p.title+' '+p.content).toLowerCase().includes(q));status.textContent=found.length+' entries'+(q?' found':'');result.innerHTML=found.map(p=>`<a class="post-row" href="${esc(new URL(p.permalink,location.origin).pathname)}"><span></span><div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></div><span class="arrow" aria-hidden="true">↗</span></a>`).join('');}query.addEventListener('input',search);search()}).catch(()=>document.querySelector('#search-status').textContent='Search could not load. Please refresh or browse the archive.');


// Render Mermaid fences on demand and keep their source as a fallback.
(() => {
  const sources = [...document.querySelectorAll('.prose pre[data-mermaid]')];
  if (!sources.length) return;

  const diagrams = sources.map(source => {
    const target = document.createElement('div');
    target.className = 'mermaid-diagram';
    target.hidden = true;
    target.style.cssText = 'margin:1.5rem 0;overflow-x:auto;text-align:center';
    source.after(target);
    return { source, target, definition: source.textContent.trim() };
  });

  import('https://cdn.jsdelivr.net/npm/mermaid@12.4.1/dist/mermaid.esm.min.mjs')
    .then(({ default: mermaid }) => {
      let sequence = 0;
      let lastTheme;
      let queue = Promise.resolve();
      const refresh = () => {
        queue = queue.then(async () => {
          const theme = document.body.classList.contains('dark') ? 'dark' : 'default';
          if (theme === lastTheme) return;
          lastTheme = theme;
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: 'strict',
            theme,
            flowchart: { htmlLabels: false, useMaxWidth: true }
          });
          for (const { source, target, definition } of diagrams) {
            try {
              const { svg } = await mermaid.render('notebook-mermaid-' + (++sequence), definition);
              target.innerHTML = svg;
              const rendered = target.querySelector('svg');
              if (rendered) {
                rendered.style.maxWidth = '100%';
                rendered.style.height = 'auto';
              }
              target.hidden = false;
              source.hidden = true;
            } catch (error) {
              target.hidden = true;
              source.hidden = false;
              console.warn('Mermaid diagram could not render:', error);
            }
          }
        }).catch(error => console.warn('Mermaid rendering failed:', error));
      };
      new MutationObserver(refresh).observe(document.body, {
        attributes: true, attributeFilter: ['class']
      });
      refresh();
    })
    .catch(error => console.warn('Mermaid could not load; showing diagram source:', error));
})();
