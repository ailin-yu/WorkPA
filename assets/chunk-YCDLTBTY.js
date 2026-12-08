var e=document.querySelector('meta[name="theme-color"]');if(e){let o=e.dataset.colorToken??"--color-surface",t=getComputedStyle(document.documentElement).getPropertyValue(o).trim();t&&(e.content=t)}
