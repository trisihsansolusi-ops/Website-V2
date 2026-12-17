"use strict";
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector("#menu");
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
document.querySelector("#year").textContent=new Date().getFullYear();
const records=[
["Beranda — TAT Integra Solution","index.html","tentang bisnis perusahaan"],
["Toto Iriyanto — Managing Partner","index.html#pimpinan","profil managing partner cv pimpinan toto"],
["Portofolio Kompetensi","index.html#portofolio","portfolio pengalaman"],
["Strategic Partners","index.html#partners","KAP BAMS Budiandru YDS Visi 360 mitra"],
["Konsultan Keuangan","finance.html","financial finance CFO anggaran studi kelayakan valuasi restrukturisasi"],
["Audit Keuangan & Audit Investigasi","audit.html","audit fraud investigasi forensic piutang kontrol internal"],
["Perpajakan","tax.html","tax pajak SPT PPN PPh compliance"],
["Legal / Lawyer","legal.html","legal YDS lawyer kontrak lisensi hukum litigasi bank garansi"],
["Digital Solution","digital.html","digital Visi 360 dashboard software workflow otomasi"],
["Industri","industri.html","sektor koperasi perdagangan perbankan UKM"],
["Menjaga kesehatan arus kas","insight.html#arus-kas","keuangan insight"],
["Mengenali sinyal risiko fraud","insight.html#fraud","audit investigasi insight"],
["Membangun tax compliance","insight.html#pajak","tax pajak insight"],
["Mengelola kontrak","insight.html#kontrak","legal insight"],
["Memulai transformasi digital","insight.html#transformasi","digital insight"],
["Kontak — Adi P. Nugroho","kontak.html","whatsapp alamat telepon"]
];
const dialog=document.querySelector("#search-dialog"),search=document.querySelector("#site-search"),results=document.querySelector("#search-results");
function renderSearch(){const q=search.value.trim().toLowerCase().split(/\s+/);results.replaceChildren();let found=records.filter(r=>q.every(x=>r.join(" ").toLowerCase().includes(x)));if(!found.length){const p=document.createElement("p");p.textContent="Tidak ada hasil. Coba kata kunci lain.";results.append(p)}else for(const r of found){const a=document.createElement("a");a.href=r[1];a.textContent=r[0];results.append(a)}}
document.querySelector(".search-open")?.addEventListener("click",()=>{dialog.showModal();search.value="";renderSearch();search.focus()});search?.addEventListener("input",renderSearch);results?.addEventListener("click",e=>{if(e.target.matches("a"))dialog.close()});
const filters=[...document.querySelectorAll("[data-filter]")],articles=[...document.querySelectorAll("[data-category]")];function filter(cat){filters.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===cat)));articles.forEach(a=>a.hidden=cat!=="all"&&a.dataset.category!==cat)}filters.forEach(b=>b.addEventListener("click",()=>filter(b.dataset.filter)));function reveal(){const el=document.getElementById(location.hash.slice(1));if(el?.matches(".article")){filter("all");el.querySelector("details").open=true;el.scrollIntoView({block:"start"})}}reveal();addEventListener("hashchange",reveal);
const form=document.querySelector("#consult");if(form){const selected=new URLSearchParams(location.search).get("layanan");if([...form.elements.layanan.options].some(o=>o.value===selected))form.elements.layanan.value=selected;form.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(form),msg=["Halo Pak Adi, saya ingin berdiskusi dengan TAT Integra Solution.","Nama: "+f.get("nama"),"Perusahaan: "+(f.get("perusahaan")||"-"),"Kontak: "+f.get("contact"),"Layanan: "+form.elements.layanan.selectedOptions[0].text,"Kebutuhan: "+f.get("pesan")].join("\n");const a=document.querySelector("#send-wa");a.href="https://wa.me/6282122249063?text="+encodeURIComponent(msg);a.hidden=false;document.querySelector("#status").textContent="Draf siap. Klik tombol di bawah, lalu kirim dari WhatsApp. Belum ada pesan yang dikirim."});form.addEventListener("input",()=>{document.querySelector("#send-wa").hidden=true;document.querySelector("#status").textContent=""})}
