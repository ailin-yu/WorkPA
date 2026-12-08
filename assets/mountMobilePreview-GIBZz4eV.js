const d="/WorkPA/assets/iphone-16-pro-black-titanium-CS-jiNMv.png";function h(e){e.classList.add("mobile-preview"),e.setAttribute("aria-label","iPhone 16 Pro 手机预览"),e.innerHTML=`
    <div class="mobile-preview-size">
      <div class="mobile-preview-device">
        <iframe class="mobile-preview-screen" title="Kimi Work 手机端应用"></iframe>
        <div class="mobile-preview-home-indicator" aria-hidden="true"></div>
        <div class="mobile-preview-hardware" aria-hidden="true">
          <img alt="" width="440" height="900" draggable="false" decoding="async" fetchpriority="low">
        </div>
      </div>
    </div>
  `;const c=e.querySelector(".mobile-preview-size"),o=e.querySelector(".mobile-preview-device"),n=e.querySelector("iframe"),t=new URLSearchParams(location.search);t.delete("preview"),t.delete("display"),n.src=`/WorkPA/mobile/screen.html?${t}`,e.querySelector("img").src=d;function l(i,a){const r=Math.max(0,Math.min(1,(i-32)/428,(a-32)/888));c.style.width=`${428*r}px`,c.style.height=`${888*r}px`,o.style.transform=`scale(${r})`,o.style.visibility=r?"visible":"hidden"}l(e.clientWidth,e.clientHeight);const s=new ResizeObserver(([i])=>l(i.contentRect.width,i.contentRect.height));return s.observe(e),()=>{s.disconnect(),e.replaceChildren()}}export{h as m};
