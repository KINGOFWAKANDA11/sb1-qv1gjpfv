(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))a(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(t){if(t.ep)return;t.ep=!0;const o=n(t);fetch(t.href,o)}})();document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener("click",function(r){r.preventDefault();const n=document.querySelector(this.getAttribute("href"));n&&n.scrollIntoView({behavior:"smooth",block:"start"})})});window.addEventListener("scroll",()=>{const e=document.querySelector(".navbar");window.scrollY>50?(e.style.background="rgba(10, 25, 41, 0.95)",e.style.boxShadow="0 4px 6px -1px rgb(0 0 0 / 0.5)"):(e.style.background="rgba(10, 25, 41, 0.8)",e.style.boxShadow="none")});const i=document.querySelector(".hamburger"),c=document.querySelector(".nav-menu");i.addEventListener("click",()=>{i.classList.toggle("active"),c.classList.toggle("active")});document.querySelectorAll(".nav-link").forEach(e=>{e.addEventListener("click",()=>{i.classList.remove("active"),c.classList.remove("active")})});function d(){document.querySelector("#contact").scrollIntoView({behavior:"smooth",block:"start"})}window.scrollToContact=d;document.getElementById("contactForm").addEventListener("submit",function(e){e.preventDefault();const r=new FormData(this),n=Object.fromEntries(r);if(!n.name||!n.email){alert("Prosím vyplňte všetky povinné polia.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.email)){alert("Prosím zadajte platný email.");return}const t=document.querySelector(".submit-btn"),o=t.innerHTML;t.innerHTML='<i class="fas fa-spinner fa-spin"></i> Odesilá sa...',t.disabled=!0,setTimeout(()=>{alert("Ďakujeme za váš záujem! Kontaktujeme vás do 24 hodín."),this.reset(),t.innerHTML=o,t.disabled=!1},2e3)});const u={threshold:.1,rootMargin:"0px 0px -50px 0px"},m=new IntersectionObserver(e=>{e.forEach(r=>{r.isIntersecting&&(r.target.style.opacity="1",r.target.style.transform="translateY(0)")})},u);document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll(".service-card, .about-feature, .pricing-card, .benefit").forEach(r=>{r.style.opacity="0",r.style.transform="translateY(30px)",r.style.transition="opacity 0.6s ease, transform 0.6s ease",m.observe(r)})});document.querySelectorAll(".pricing-card").forEach(e=>{e.addEventListener("mouseenter",()=>{e.style.transform="translateY(-15px) scale(1.02)"}),e.addEventListener("mouseleave",()=>{e.classList.contains("featured")?e.style.transform="translateY(-10px) scale(1.05)":e.style.transform="translateY(0) scale(1)"})});document.querySelectorAll(".service-card").forEach(e=>{e.addEventListener("mouseenter",()=>{const r=e.querySelector(".service-icon");r.style.transform="scale(1.1) rotate(5deg)"}),e.addEventListener("mouseleave",()=>{const r=e.querySelector(".service-icon");r.style.transform="scale(1) rotate(0deg)"})});const l=document.createElement("style");l.textContent=`
  @media (max-width: 768px) {
    .nav-menu {
      position: fixed;
      left: -100%;
      top: 70px;
      flex-direction: column;
      background-color: rgba(10, 25, 41, 0.98);
      width: 100%;
      text-align: center;
      transition: 0.3s;
      box-shadow: 0 10px 27px rgba(0, 0, 0, 0.5);
      padding: 20px 0;
      border-top: 1px solid var(--border-color);
    }

    .nav-menu.active {
      left: 0;
    }

    .nav-menu a {
      padding: 15px;
      display: block;
      text-decoration: none;
      color: var(--text-primary);
    }

    .hamburger span {
      background: var(--text-primary) !important;
    }

    .hamburger.active span:nth-child(2) {
      opacity: 0;
    }

    .hamburger.active span:nth-child(1) {
      transform: translateY(8px) rotate(45deg);
    }

    .hamburger.active span:nth-child(3) {
      transform: translateY(-8px) rotate(-45deg);
    }
  }
`;document.head.appendChild(l);
