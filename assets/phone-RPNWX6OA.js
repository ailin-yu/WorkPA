import"/WorkPA/assets/chunk-YCDLTBTY.js";import"/WorkPA/assets/chunk-CNKMH2DG.js";var u="/WorkPA/assets/iphone-16-pro-black-titanium-ECFCGD4X.png";function d(e){e.classList.add("mobile-preview"),e.setAttribute("aria-label","iPhone 16 Pro \u624B\u673A\u9884\u89C8"),e.innerHTML=`
    <div class="mobile-preview-size">
      <div class="mobile-preview-device">
        <iframe class="mobile-preview-screen" title="Kimi Work \u624B\u673A\u7AEF\u5E94\u7528"></iframe>
        <div class="mobile-preview-home-indicator" aria-hidden="true"></div>
        <div class="mobile-preview-hardware" aria-hidden="true">
          <img alt="" width="440" height="900" draggable="false" decoding="async" fetchpriority="low">
        </div>
      </div>
    </div>
  `;let r=e.querySelector(".mobile-preview-size"),s=e.querySelector(".mobile-preview-device"),p=e.querySelector("iframe"),a=new URLSearchParams(location.search);a.delete("preview"),a.delete("display"),p.src=`/WorkPA/mobile/screen.html?${a}`,e.querySelector("img").src=u;function n(o,_){let t=Math.max(0,Math.min(1,(o-32)/428,(_-32)/888));r.style.width=`${428*t}px`,r.style.height=`${888*t}px`,s.style.transform=`scale(${t})`,s.style.visibility=t?"visible":"hidden"}n(e.clientWidth,e.clientHeight);let m=new ResizeObserver(([o])=>n(o.contentRect.width,o.contentRect.height));return m.observe(e),()=>{m.disconnect(),e.replaceChildren()}}var f=window.matchMedia("(max-width: 600px)").matches,y=f||new URLSearchParams(window.location.search).get("display")==="screen",i=document.getElementById("root");y?import("/WorkPA/assets/chunk-4CJ6D6LL.js").then(({mountMobileScreen:e})=>e(i)).catch(()=>{let e=document.createElement("p");e.className="mobile-startup",e.setAttribute("role","alert"),e.textContent="\u624B\u673A\u7AEF\u52A0\u8F7D\u5931\u8D25\u3002";let r=document.createElement("a");r.href=location.href,r.textContent="\u91CD\u65B0\u52A0\u8F7D",e.append(" ",r),i.replaceChildren(e)}):d(i);
