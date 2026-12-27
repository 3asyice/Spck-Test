if (window.location.hostname.includes("web.archive.org")) {
 document.querySelectorAll("a[href*='web.archive.org/web/']").forEach(a => {
  let href = a.getAttribute("href");
  
  // ignora se já contém "if_" (modo de exibição)
  if (/^https:\/\/web\.archive\.org\/web\/\d+\//.test(href) && !/if_/.test(href)) {
   // adiciona "if_" após o timestamp
   href = href.replace(/(https:\/\/web\.archive\.org\/web\/\d+)\//, "$1if_/");
   a.setAttribute("href", href);
  }
 });
 console.log("✅ Links ajustados para modo de exibição (if_).");
}

// new code up there

function saveToWayback() {
 var e = document.getElementById("urlInput").value;
 e ? (e = "https://web.archive.org/save/" + encodeURIComponent(e), window.open(e, "_blank")) : alert("Por favor, insira uma URL válida.")
}

function filterItems() {
 const t = document.querySelector(".search-input").value.toLowerCase();
 document.querySelectorAll(".link-item").forEach(e => {
  var s = e.querySelector("a").textContent.toLowerCase(),
   a = e.querySelector(".date").textContent.toLowerCase(),
   i = e.querySelector("hr");
  s.includes(t) || a.includes(t) ? (e.style.display = "", i.style.display = "") : (e.style.display = "none", i.style.display = "none")
 })
}

const linkstwentytwentyfour = document.getElementById("linksScripted").innerHTML = `<div id="links">

<div class="link-item"><a href="http://www.609radio.site/page/2026/dez/perfil.html"/>guilherme_2k5 instagram secreto/</a><p class="date">dec 22, 2026 </p> <hr> </div>
<div class="link-item"><a href="assets/y/2026/dez/cardapio-da-semana.txt"/>cardápio da semana/</a><p class="date">dec 08, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://ia601508.us.archive.org/30/items/spin-soldier/snapinsta-1796101468023.mp4"/>rodrigo moura e suas falsas denúncias/</a><p class="date">dec 01, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://www.facebook.com/mantas.ijui"/>perfil de rodrigo de Moura (denúncias falsas)/</a><p class="date">dec 01, 2026 </p> <hr> </div>
<div class="link-item"><a href="assets/apk/esta__o_609.apk"/>estação 609.apk/</a><p class="date">nov 25, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://youtu.be/gD1FCNRjz04?si=SvBf3ce3QMZElzyb"/>oração do infante/</a><p class="date">nov 03, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20260919113737id_/https://archive004.site/"/>archived media 004/</a><p class="date">oct 23, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/Radio/page/2025/dez/dreams.html"/>sonhos de guilherme/</a><p class="date">oct 11, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/Radio/page/2026/oct/elaine.html"/>6 meses de namoro Elaine/</a><p class="date">oct 11, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://ia601508.us.archive.org/30/items/spin-soldier/Screenrecorder-2026-10-07-01-14-43-981.mp4"/>cozinha nc steakhouse wpp group/</a><p class="date">oct 07, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://archive.org/download/0-p6l0a9ylist-gui2026/my_fucking_radio_bitch_609.apk"/>radio fm 609.apk - Full experience/</a><p class="date">sep 26, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/Radio/"/>rádio radio fm 609 original url/</a><p class="date">sep 25, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://ia601508.us.archive.org/30/items/spin-soldier/giordan_kruger_accident_.ia.mp4"/>giordan iago kruger breuning - fatal death/</a><p class="date">sep 21, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20260919113717if_/https://rad609.bar/"/>radio fm 609 last saved/</a><p class="date">sep 19, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://archive.org/details/soldados-de-hitler-2008-legendado"/>os soldados de hitler - documentário/</a><p class="date">ago 27, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/SixOhNine/script/emporionossacasa/Vanderlea.html"/>vanderlea michael schimanoski/</a><p class="date">ago 26, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/SixOhNine/script/sidebar/tree.html"/>família de guilherme de a. carvalho/</a><p class="date">ago 16, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://bipolarhub-8mebimsi.manus.space/"/>comunidade para pessoas bipolares/</a><p class="date">ago 08, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://rad609.bar/page/2026/ago/por_que_me_atrasei.txt"/>fase da depressão bipolar começou/</a><p class="date">ago 08, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://ia800507.us.archive.org/20/items/Historia-de-um-Recruta/Hashtag%EF%BC%9A609%20-%20Gritos%20na%20Avenida%20Liberdade.mp3"/>Soldado 609 Carvalho.mp3/</a><p class="date">ago 04, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/SixOhNine/script/instrucao/hinos-e-cancoes.html#TOP"/>hinos e canções das forças armadas/</a><p class="date">jul 27, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/SixOhNine/script/sidebar/militares.html"/>militares e civis book of redemption/</a><p class="date">jul 14, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://rad609.bar/"/>www.rad609.bar/</a><p class="date">jul 03, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20260703043308/https://rad609.bar/"/>radio 609a/</a><p class="date">jul 03, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://rad609.bar/page/2026/jun/elaine2.html"/>para Elaine ❤️/</a><p class="date">jun 12, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://archive.org/details/0-hashtag-k6arv0alho9"/>hashtag 609 Carvalho/</a><p class="date">may 25, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://jack-sbraincancer.github.io/Jack-sBrainCancer"/>história de um recruta.html/</a><p class="date">may 17, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20260505052806if_/https://rad609.bar/page/2026/mai/morte-em-aniversario.html"/>o efeito aniversário/</a><p class="date">may 05, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://archive.org/details/01-world-war-ii"/>world war ii/</a><p class="date">apr 09, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://archive.org/details/01-world-war-i"/>world war i/</a><p class="date">apr 09, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://archive.org/details/hee_20251027"/>band of brothers/</a><p class="date">apr 09, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20260330053005if_/https://diariosm.com.br/noticias/policia-seguranca/apaixonado-por-animais-e-motocicletas-quem-era-o-militar-do-exercito-morto-em-acidente-na-avenida-liberdade-em-santa-maria.15425156"/>Nicolas Matheus Machado/</a><p class="date">mar 30, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/SixOhNine/script/emporionossacasa/SandraRaugust.html"/>Sandra Teixeira Raugust/</a><p class="date">mar 01, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/SixOhNine/script/emporionossacasa/JonasBarrachini.html"/>Jonas Tiago Dudar Barrachini/</a><p class="date">mar 01, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/SixOhNine/script/sidebar/restaurante.html"/>steakhouse funcionários/</a><p class="date">mar 01, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20260301022742id_/https://www.brasil247.com/mundo/a-terceira-guerra-mundial-comecou"/>3ª guerra mundial?/</a><p class="date">feb 28, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20260210042040id_/https://rad609.bar/page/2026/jan/caso/0009.html"/>relatório 0009/</a><p class="date">feb 10, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20260210041344id_/https://rad609.bar/"/>radio fm 609/</a><p class="date">feb 10, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/the-end-line/"/>the end line/</a><p class="date">jan 28, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251224070230id_/https://rad609.bar/page/2025/dez/dreams.html"/>Sonhos de Guilherme/</a><p class="date">jan 21, 2026 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251223115956id_/https://rad609.bar/arquivos"/>rad609.bar arquivos/</a><p class="date">dec 23, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251223120638id_/https://rad609.bar/Feed"/>Rádio 609 Feed/</a><p class="date">dec 15, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251216014502id_/https://rad609.bar"/>Rádio 609/</a><p class="date">dec 15, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251205050640if_/https://www.radiotapejara.com.br/noticia/95470/soldado-de-19-anos-morre-apos-ser-atingido-por-arvore-durante-atividade-militar-no-rs"/>soldado de 19 anos morre/</a><p class="date">dec 05, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://ia800507.us.archive.org/20/items/Historia-de-um-Recruta/Hashtag%EF%BC%9A609%20-%20Gritos%20na%20Avenida%20Liberdade.mp3"/>Áudios Originais de 609 Carvalho/</a><p class="date">nov 30, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://yout.com/video/?url=https://youtu.be/c-8v5buOeJc"/>Baixar gritos da liberdade/</a><p class="date">nov 30, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251116145741id_/https://3asyice.github.io/SixOhNine/script/sd/609.html"/>Guilherme de Abreu Carvalho/</a><p class="date">nov 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251116144928id_/https://3asyice.github.io/SixOhNine/script/tree/Josiane.html"/>Josiane Braga de Abreu/</a><p class="date">nov 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251116142505id_/https://3asyice.github.io/SixOhNine/script/tree/Marisa.html"/>Marisa Fernandes Braga/</a><p class="date">nov 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251116142012id_/https://3asyice.github.io/SixOhNine/script/tree/Orides.html"/>Orides Fernandes Braga/</a><p class="date">nov 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251116141735if_/https://3asyice.github.io/SixOhNine/script/tree/Sebastiana.html"/>Sebastiana Cavalheiro Fernandes/</a><p class="date">nov 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251104111205id_/https://3asyice.github.io/Spck-Test/"/>004 links/</a><p class="date">nov 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251030161354if_/https://3asyice.github.io/Spck-Test/"/>004 atualizado/</a><p class="date">oct 30, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://ia601508.us.archive.org/30/items/spin-soldier/rodrigo.ia.mp4"/>rodrigo moura boate kiss/</a><p class="date">oct 28, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251029010753if_/https://expresso.pt/geracao-e/2025-10-23-pentagono-acusa-netflix-de-produzir-lixo-woke-depois-de-lancamento-da-serie-lgbt--boots-6604215d"/>pentágono crítica a série boots/</a><p class="date">oct 28, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251020043427if_/https://g1.globo.com/sc/santa-catarina/noticia/2025/10/19/aluno-do-exercito-morre-ao-sofrer-parada-cardiaca-apos-corrida-em-joinville.ghtml"/>Edson Macedo Júnior/</a><p class="date">oct 20, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251018181912if_/https://www.metropoles.com/distrito-federal/na-mira/misterio-dentista-do-exercito-e-encontrado-morto-dentro-de-quartel"/>Felipe Borsa Lago/</a><p class="date">oct 18, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20251011004010if/https://www.terra.com.br/noticias/soldado-de-19-anos-e-encontrado-morto-em-unidade-militar-do-exercito-em-sao-borja,cc35c285d85b1b34019075772ef69214287jpiyk.html"/>soldado morre em São Borja/</a><p class="date">oct 10, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250930072718if_/https://3asyice.github.io/SixOhNine/script/sidebar/militares.html"/>militares e civis/</a><p class="date">set 27, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250926042717/https://bancodedadosfeb.com.br/?soldiers=30"/>ANID ABIB/</a><p class="date">set 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250926042432/https://bancodedadosfeb.com.br/?soldiers=29"/>ANTÔNIO LENI ABI/</a><p class="date">set 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250926042244if_/https://bancodedadosfeb.com.br/?soldiers=28"/>Elias Abdo/</a><p class="date">set 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250926042116/https://bancodedadosfeb.com.br/?soldiers=27"/>FRID ABDNOR/</a><p class="date">set 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250926041906/https://bancodedadosfeb.com.br/?soldiers=26"/>Pedro Abdalla/</a><p class="date">set 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250926041646if_/https://bancodedadosfeb.com.br/?soldiers=25"/>Pedro Abdalla/</a><p class="date">set 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250926041455if_/https://bancodedadosfeb.com.br/?soldiers=24"/>JOÃO ANGÊLO ABATAYGUARA/</a><p class="date">set 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250926041329if_/https://bancodedadosfeb.com.br/?soldiers=23"/>crispim abalô/</a><p class="date">set 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250926041010if_/https://bancodedadosfeb.com.br/?soldiers=22"/>aranhão abait/</a><p class="date">set 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250926040808if_/https://bancodedadosfeb.com.br/?soldiers=21"/>ricardo abadi/</a><p class="date">set 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250827205517id_/https://3asyice.github.io/SixOhNine/script/sd/39.html"/>39 Grégori Forgerini/</a><p class="date">ago 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://gossip-fm-base.lovable.app/"/>609 gravações/</a><p class="date">ago 21, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://jam-audio-player.lovable.app/"/>Terminal Militar 609/</a><p class="date">ago 21, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250819201616id_/https://3asyice.github.io/Spck-Test/"/>Archived Media/</a><p class="date">ago 19, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://archive.org/download/004-archived-media/004%20Archived%20Media%20%281%29.apk"/>Archived Media.apk!!!/</a><p class="date">ago 19, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://archive.org/details/station-609"/>Station 609.apk!!!/</a><p class="date">ago 19, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250814190852id_/https://3asyice.github.io/Spck-Test/"/>Archived Media/</a><p class="date">ago 14, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/Tapes/script/home.html"/>Lovser Story/</a><p class="date">ago 02, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/Spck-Test/Livro.html"/>livro do recruta/</a><p class="date">ago 02, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://archive.org/details/a-historia-de-um-recruta-o-filme"/>história do recruta/</a><p class="date">ago 02, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250731031109if_/https://3asyice.github.io/SixOhNine/script/sd/609.html"/>609 Carvalho/</a><p class="date">jul 29, 2025 </p> <hr> </div>
<div class="link-item"><a href="http://archive.today/2025.07.30-225750/https://3asyice.github.io/Spck-Test/"/>Archived Media/</a><p class="date">jul 29, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/Spck-Test/quem_sou_eu?.txt"/>quem_sou_eu?.txt/</a><p class="date">jul 27, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/SixOhNine/script/instrucao/pesquisa.html"/>Pesquisa Inteligente/</a><p class="date">jul 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/the-end-line/"/>The End Line/</a><p class="date">jul 24, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250724015258if_/https://3asyice.github.io/Spck-Test/curriculum.pdf"/>guilherme currículo/</a><p class="date">jul 23, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://sd614-teixeira.yay.boo/"/>Carlos H... Teixeira/</a><p class="date">jul 20, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://g1.globo.com/fantastico/noticia/2025/06/29/escandalo-no-quartel-investigacao-revela-que-morte-de-soldado-divulgada-como-suicidio-foi-forjada-para-acobertar-homicidio.ghtml"/>Escândalo em Quartel/</a><p class="date">jul 20, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250711014438if_/https://3asyice.github.io/SixOhNine/script/black-news/Soldado-atropelado-por-advogada-enfrenta-sindic%C3%A2ncia.html"/>Sindicância carvalho/</a><p class="date">jul 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250716141328id_/https://3asyice.github.io/SixOhNine/script/sd/Miguel.html"/># Miguel Flores/</a><p class="date">jul 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/Radio"/>Radio Broadcast 609/</a><p class="date">jul 13, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250712043120if_/https://3asyice.github.io/Spck-Test/modelo_A.mp4"/>S Modelo funcionários/</a><p class="date">jul 12, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250712042103if_/https://3asyice.github.io/Spck-Test/modelo.mp4"/>supermercado modelo/</a><p class="date">jul 12, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250711014417id_/https://3asyice.github.io/Spck-Test/"/>004 Archives/</a><p class="date">jul 10, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250710031000id_/https://3asyice.github.io/SixOhNine/script/sd/603.html"/>603 Guilherme Maidana/</a><p class="date">jul 10, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250710025459id_/https://3asyice.github.io/SixOhNine/script/home.html"/>SixOhNine wiki diary/</a><p class="date">jul 10, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250708170506id_/https://3asyice.github.io/SixOhNine/script/sd/602.html"/>602 Samuel Weber/</a><p class="date">jul 08, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250708170145id_/https://3asyice.github.io/SixOhNine/script/sd/601.html"/>601 Gabriel Tassinari/</a><p class="date">jul 08, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250708165740id_/https://3asyice.github.io/SixOhNine/script/sd/Isaias.html"/># Jessé Isaias/</a><p class="date">jul 08, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250708165354id_/https://3asyice.github.io/SixOhNine/script/sd/ziguinatti.html"/># Vitor Ziquinatti/</a><p class="date">jul 08, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250708165001id_/https://3asyice.github.io/SixOhNine/script/sd/069.html"/>069 Kawã Lorentz/</a><p class="date">jul 08, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250708164642id_/https://3asyice.github.io/SixOhNine/script/sd/39.html"/>39 Grégori Forgerini/</a><p class="date">jul 08, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250708164313id_/https://3asyice.github.io/SixOhNine/script/sd/37.html"/>37 Augusto Bergmann/</a><p class="date">jul 08, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250708164029id_/https://3asyice.github.io/SixOhNine/script/sd/31.html"/>31 Antônio Capisani/</a><p class="date">jul 08, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250708163734id_/https://3asyice.github.io/SixOhNine/script/sd/03.html"/>03 gabriel azevedo/</a><p class="date">jul 08, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250708163417id_/https://3asyice.github.io/SixOhNine/script/cel/soares.html"/>coronel soares/</a><p class="date">jul 08, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250703165122if_/https://processos.stm.jus.br/consulta.php?q_or=&s=&fq_assunto_pesquisa__1=DIREITO%20PENAL&fq_orgao=3%C2%AA%20AUDITORIA%20DA%203%C2%AA%20CJM&q=%2A&&fq_meio=ELETR%C3%94NICO"/>Everton Soares jus.br/</a><p class="date">jul 03, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250703121541if_/https://3asyice.github.io/SixOhNine/berg"/>Bergmann dançarino/</a><p class="date">jul 03, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250703114519if_/https://3asyice.github.io/Spck-Test/37_bergmann_609.html"/>Bergmann dançarino/</a><p class="date">jul 03, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250703084042if_/https://www.ufsm.br/app/uploads/sites/342/2022/09/Vaga-confirmada-subsequentes.pdf"/>forgerini mecân. 2023/</a><p class="date">jul 03, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250703083239if_/https://3asyice.github.io/Spck-Test/forgerini-facebook-comments.mp4"/>forgerini comments FB/</a><p class="date">jul 03, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250703030624if_/https://3asyice.github.io/Infinity/script/news!/032.html"/>Campo Período Básico/</a><p class="date">jul 03, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250703030048if_/https://3asyice.github.io/Infinity/script/home.html"/>BADMGUSM NEWS/</a><p class="date">jul 03, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250703025803if_/https://3asyice.github.io/Infinity/script/news!/000.html"/>incorporação 2024/</a><p class="date">jul 03, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250630070439if_/https://3asyice.github.io/SixOhNine/script/sd/621.html"/>621 Kainan Zippen.../</a><p class="date">jun 30, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250624075223if_/https://www.reddit.com/r/brasil/comments/1h00y3k/o_ex%C3%A9rcito_brasileiro_n%C3%A3o_serve_pra_nada_e/"/>sobre Exército Fórum/</a><p class="date">jun 24, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250624054823if_/https://www.defesaemfoco.com.br/visita-de-orientacao-tecnica-revela-progresso-do-projeto-ebfcil-na-guarnicao-de-santa-maria/"/>EB F@cil/</a><p class="date">jun 24, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250622204333if_/https://3asyice.github.io/Spck-Test/badmgusm-pagamento.pdf"/>badmgusm pagamento/</a><p class="date">jun 22, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250622201200if_/https://diariosm.com.br/noticias/geral/saiba_como_e_a_administracao_do_exercito_em_santa_maria.455060"/>Administração EB SM/</a><p class="date">jun 22, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250622195938if_/https://geneall.net/pt/forum/46357/bicentenario-de-nascimento-do-duque-de-caxias/"/>Duque De Caxias/</a><p class="date">jun 22, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250622195431if_/https://www.defesabrasil.com/forum/viewtopic.php?t=7195&start=45"/>Operações E... Fórum/</a><p class="date">jun 22, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250621054838if_/https://3asyice.github.io/Spck-Test/teste.txt"/>badmgusm links.txt/</a><p class="date">jun 21, 2025 </p> <hr> </div>
<div class="link-item"><a style="text-transform:uppercase;" href="https://3asyice.github.io/Infinity/script/home"/>BAD NEWS/</a><p class="date">jun 20, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://www.mediafire.com/file/9mac423oj2qskwt/A_HIST%25C3%2593RIA_DE_UM_RECRUTA.opus/file"/>A história de u...oga/</a><p class="date">jun 19, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://www.mediafire.com/file/yssd1rnzycz71pj/A_HIST%25C3%2593RIA_DE_UM_RECRUTA_-_O_FILME.mp4/file"/>A história de u...mp4/</a><p class="date">jun 19, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://www.mediafire.com/file/sxpuip86y7fuop0/A_HIST%25C3%2593RIA_DE_UM_RECRUTA.webm/file"/>A história de ...webm/</a><p class="date">jun 18, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250618174151if_/https://3asyice.github.io/SixOhNine/script/sd/31-sgt-capisani.html"/>31 Antônio Capisani/</a><p class="date">jun 18, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250617204510if_/https://3asyice.github.io/Spck-Test/"/>004 Archived Media/</a><p class="date">jun 17, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250617062257if_/https://3asyice.github.io/Spck-Test/assets/pdf/609/historia-de-um-recruta.pdf"/>história recruta.pdf/</a><p class="date">jun 17, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250616212442if_/https://3asyice.github.io/SixOhNine/script/sd/628.html"/>628 Anderson Oliveira/</a><p class="date">jun 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="assets/pdf/609/609.docx"/>livro 609 recruta/</a><p class="date">jun 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250616203340if_/https://3asyice.github.io/SixOhNine/script/sd/069.html"/>069 Kawã lorentz/</a><p class="date">jun 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250616202658if_/https://3asyice.github.io/SixOhNine/script/sd/03.html"/>03 Azevedo/</a><p class="date">jun 16, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/SixOhNine/script/home.html"/>Não Clique Aqui/</a><p class="date">jun 14, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250616205115if_/https://bancodedadosfeb.com.br/?soldiers=23620"/>2nd we Túlio Carvalho/</a><p class="date">jun 11, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250616204848if_/https://bancodedadosfeb.com.br/?soldiers=4289"/>2nd ww Octavio Car.../</a><p class="date">jun 11, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250616204629if_/https://bancodedadosfeb.com.br/?soldiers=4269"/>2nd ww Milton Carv.../</a><p class="date">jun 11, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250611064135if_/https://bancodedadosfeb.com.br/?soldiers=4232"/>2nd ww josé Carvalho/</a><p class="date">jun 11, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250611063538if_/https://bancodedadosfeb.com.br/?soldiers=4225"/>2nd ww Souza Carvalho/</a><p class="date">jun 11, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250611062809if_/https://bancodedadosfeb.com.br/?soldiers=4218"/>2nd WW Alípio Carv.../</a><p class="date">jun 11, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250611061440if_/https://bancodedadosfeb.com.br/?soldiers=4197"/>Jayme José Carvalho/</a><p class="date">jun 11, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250611015646if_/https://3asyice.github.io/Spck-Test/"/>004 Archives/</a><p class="date">jun 11, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://3asyice.github.io/SixOhNine/script/black-news/Soldado-atropelado-por-advogada-enfrenta-sindic%C3%A2ncia.html"/>sindicância carvalho/</a><p class="date">jun 05, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250605011818if_/https://3asyice.github.io/SixOhNine/script/black-news/Coronel-Soares-expulsa-Carvalho-da%20B-ADM-GU-SM.html"/>expulso da badmgusm/</a><p class="date">jun 05, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250605011729if_/https://3asyice.github.io/SixOhNine/script/black-news/Suic%C3%ADdio-na-B-ADM-GU-SM.html"/>suicídio de soldado/</a><p class="date">jun 05, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250605011216if_/https://3asyice.github.io/SixOhNine/script/cv/camila-dalcol-da-silva.html"/>advogada camila/</a><p class="date">jun 05, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250605010216if_/https://3asyice.github.io/SixOhNine/script/instrucao/ordem-das-pecas-do-fuzil-7-62.html"/>peças do fuzil 7,62/</a><p class="date">jun 05, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250605005739if_/https://3asyice.github.io/SixOhNine/script/instrucao/ordem_unida.html"/>ordem unida/</a><p class="date">jun 05, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250605005453if_/https://3asyice.github.io/SixOhNine/script/instrucao/duque_de_caxias.html"/>duque de caxias/</a><p class="date">jun 05, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250605005202if_/https://3asyice.github.io/SixOhNine/script/instrucao/principios_e_valores.html"/>principios e valores/</a><p class="date">jun 05, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604223622if_/https://3asyice.github.io/SixOhNine/script/cv/luciano-de-souza.html"/>fotógrafo luciano/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604233059if_/https://3asyice.github.io/SixOhNine/assets/txt/conversa.txt"/>2025 conversa.txt/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604231630if_/https://3asyice.github.io/SixOhNine/script/sd/752.html"/>752 josé gabriel/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604231442if_/https://3asyice.github.io/SixOhNine/script/sd/640.html"/>640 lucas van der.../</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604231255if_/https://3asyice.github.io/SixOhNine/script/sd/639.html"/>639 arthur keller/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604231113if_/https://3asyice.github.io/SixOhNine/script/sd/638.html"/>638 juliano oliveira/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604230829if_/https://3asyice.github.io/SixOhNine/script/sd/637.html"/>637 igor silva santos/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604230606if_/https://3asyice.github.io/SixOhNine/script/sd/636.html"/>636 emanuel pereira/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604230339if_/https://3asyice.github.io/SixOhNine/script/sd/635.html"/>635 carlos eduardo/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604225322if_/https://3asyice.github.io/SixOhNine/script/sd/634.html"/>634 gabriel de vargas/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604225102if_/https://3asyice.github.io/SixOhNine/script/sd/633.html"/>633 vagner coelho/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604224925if_/https://3asyice.github.io/SixOhNine/script/sd/632.html"/>632 cassio alberto/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604224729if_/https://3asyice.github.io/SixOhNine/script/sd/631.html"/>631 jeremias fagundes/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604224343if_/https://3asyice.github.io/SixOhNine/script/sd/630.html"/>630 matheus machado/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604224033if_/https://3asyice.github.io/SixOhNine/script/sd/629.html"/>629 Cirineu Magalhães/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604223820if_/https://3asyice.github.io/SixOhNine/script/sd/627.html"/>627 joão vitor lemos/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604223319if_/https://3asyice.github.io/SixOhNine/script/sd/626.html"/>626 miguel xavier/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604222939if_/https://3asyice.github.io/SixOhNine/script/sd/625honig.html"/>625 leonardo hönig/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604222604if_/https://3asyice.github.io/SixOhNine/script/sd/624.html"/>624 alisson nesske/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604222246if_/https://3asyice.github.io/SixOhNine/script/sd/623.html"/>623 joão cardoso/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604221928if_/https://3asyice.github.io/SixOhNine/script/sd/622.html"/>622 charles preuss/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604221159if_/https://3asyice.github.io/SixOhNine/script/sd/621.html"/>621 kainan zippen.../</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604220929if_/https://3asyice.github.io/SixOhNine/script/sd/620.html"/>620 jeferson da silva/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604220707if_/https://3asyice.github.io/SixOhNine/script/sd/619.html"/>619 alisson zancan/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604215246if_/https://3asyice.github.io/SixOhNine/script/sd/618roger.html"/>618 luan roger/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604213332if_/https://3asyice.github.io/SixOhNine/script/sd/617.html"/>617 everton silvano/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604211640if_/https://3asyice.github.io/SixOhNine/script/sd/616.html"/>616 frederico gregori/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604211413if_/https://3asyice.github.io/SixOhNine/script/sd/615.html"/>615 ricardo bernardi/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604210958if_/https://3asyice.github.io/SixOhNine/script/sd/614.html"/>614 carlos teixeira/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604210751if_/https://3asyice.github.io/SixOhNine/script/sd/613.html"/>613 gabriel ebling/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604205831if_/https://3asyice.github.io/SixOhNine/script/sd/612.html"/>612 adrian gonçalves/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604205652if_/https://3asyice.github.io/SixOhNine/script/sd/611.html"/>611 carlos daniel/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item">
<a href="https://web.archive.org/web/20250604205518if_/https://3asyice.github.io/SixOhNine/script/sd/610.html"/>610 lucas da rosa/</a><p class="date">jun 04, 2025</p><hr></div>
<div class="link-item"><a style="text-transform:uppercase;font-weight:900;" href="https://web.archive.org/web/20250604203736if_/https://3asyice.github.io/SixOhNine/script/sd/609.html"/>609 Carvalho/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604203538if_/https://3asyice.github.io/SixOhNine/script/sd/608.html"/>608 gustavo drescher/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604203337if_/https://3asyice.github.io/SixOhNine/script/sd/607.html"/>607 Diniz Chimainski/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604203010if_/https://3asyice.github.io/SixOhNine/script/sd/606.html"/>606 Micael Schumacher/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604202744if_/https://3asyice.github.io/SixOhNine/script/sd/605.html"/>605 allan gabriel/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604202417if_/https://3asyice.github.io/SixOhNine/script/sd/604.html"/>604 Richard rafael/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604201720if_/https://3asyice.github.io/SixOhNine/script/sd/603.html"/>603 Guilherme Maidana/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604201248if_/https://3asyice.github.io/SixOhNine/script/sd/602.html"/>602 samuel weber/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604200937if_/https://3asyice.github.io/SixOhNine/script/sd/601.html"/>601 gabriel tassinari/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604200544if_/https://3asyice.github.io/SixOhNine/script/sd/39.html"/>39 grégori forgerini/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604200259if_/https://3asyice.github.io/SixOhNine/script/sd/37.html"/>37 Augusto Bergmann/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604200120if_/https://3asyice.github.io/SixOhNine/script/sd/03.html"/>03 gabriel azevedo/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250604195945if_/https://3asyice.github.io/SixOhNine/script/cel/soares.html"/>## everton soares bio/</a><p class="date">jun 04, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250529172715if_/https://www.big-loser.site/Caso/001"/>Caso 001/</a><p class="date">may 29, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250529172004if_/https://3asyice.github.io/Tapes/script/ep/11.html"/>Ep 11: A Expulsão/</a><p class="date">may 29, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250529171505if_/https://3asyice.github.io/Tapes/script/ep/10.html"/>Ep 10: A Alteração/</a><p class="date">may 29, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250529170535if_/https://3asyice.github.io/Tapes/script/ep/8.html"/>Ep 8: Incorporação/</a><p class="date">may 29, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250529165827if_/https://3asyice.github.io/Tapes/script/ep/7.html"/>Ep 7: O Campo/</a><p class="date">may 29, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250520114123if_/https://3asyice.github.io/SixOhNine/script/sd/602.html"/>602 Weber/</a><p class="date">may 20, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250520113858if_/https://3asyice.github.io/SixOhNine/script/sd/601.html"/>601 Tassinari/</a><p class="date">may 20, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250511220143if_/https://www.big-loser.site/M/Maio/everton-conceicao-soares-profile.mp4"/>everton soares.mp4/</a><p class="date">may 11, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250511002501if_/https://noticias.stf.jus.br/postsnoticias/mandado-de-seguranca-pede-anulacao-de-acordo-entre-brasil-e-oea-sobre-morte-de-cadete/"/>morte de cadete/</a><p class="date">may 11, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250510122449if_/https://www.social.org.br/relatorio2001/relatorio003.htm?hl=en-US"/>Tortura Militar/</a><p class="date">may 10, 2025 </p> <hr> </div>
<div class="link-item"><a style="text-transform:uppercase;" href="https://web.archive.org/web/20250509232434if_/https://3asyice.github.io/Tapes/script/ep/9.html"/>Ep 9: a dor do luto/</a><p class="date">may 09, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250427013446if_/https://3asyice.github.io/Tapes/script/ep/4.html"/>ep 4: sindicância/</a><p class="date">apr 27, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250427013307if_/https://3asyice.github.io/Tapes/script/ep/3.html"/>ep 3: sd Isaias/</a><p class="date">apr 27, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250427013320if_/https://3asyice.github.io/Tapes/script/ep/2.html"/>ep 2: a mensagem/</a><p class="date">apr 27, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250427013338if_/https://3asyice.github.io/Tapes/script/ep/6.html"/>ep 6: plantão/</a><p class="date">apr 27, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250427013309if_/https://3asyice.github.io/Tapes/script/ep/5.html"/>ep 5: Internato/</a><p class="date">apr 27, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250427013253if_/https://3asyice.github.io/Tapes/script/category.html"/>609 - Categorias/</a><p class="date">apr 27, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250427013048if_/https://3asyice.github.io/Tapes/script/home.html"/>ep 1: decisão errada/</a><p class="date">apr 27, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250423200251if_/https://www.big-loser.site/A/Audio/FITA-10,-LADO-A.m4a"/>Fita 10 Lado A/</a><p class="date">apr 23, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250421113527if_/https://3asyice.github.io/Birthday-2024/"/>Birthday Note/</a><p class="date">apr 21, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250420190604if_/https://3asyice.github.io/Spck-Test/"/>archived media 004/</a><p class="date">apr 20, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250420185859if_/https://3asyice.github.io/natal/"/>malditonatal origem/</a><p class="date">apr 20, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250419043752if_/https://www.ocafezinho.com/2024/07/22/exercito-brasileiro-insistente-em-nao-revelar-militares-envolvidos-em-carta-golpista/"/>Carta Golpista EB/</a><p class="date">apr 19, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250407110023if_/https://www.reddit.com/r/brasil/comments/1h00y3k/o_ex%C3%A9rcito_brasileiro_n%C3%A3o_serve_pra_nada_e/"> sobre Exército Fórum/</a><p class="date">apr 07, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250405064854if_/https://www.big-loser.site/Caso/031"/>All Cassetes Fitas/</a><p class="date">apr 05, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250328000343if_/https://www.cnnbrasil.com.br/blogs/fernando-nakagawa/economia/macroeconomia/gasto-militar-com-pessoal-no-brasil-e-proporcionalmente-mais-que-o-triplo-dos-eua/">gasto militar no BR/</a> <p class="date"> mar 28, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250325075854if_/https://www.big-loser.site/A/Audio/FITA-9,-LADO-A.opus">2:03 Fita 9 Lado a/</a> <p class="date"> mar 25, 2025 </p> <hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250325075425if_/https://www.big-loser.site/A/Audio/FITA-8,-LADO-B.opus">0:59 Fita 8 Lado b/</a> <p class="date"> mar 25, 2025 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20250325075007if_/https://www.big-loser.site/A/Audio/FITA-8,-LADO-A.opus">1:59 Fita 8 Lado a/</a><p class="date">mar 25, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250319102007if_/https://www.big-loser.site/Caso/004">004 Archived Media/</a><p class="date">mar 19, 2025 </p><hr>
</div>
<div class="link-item"><a href="https://web.archive.org/web/20250318124659if_/https://www.big-loser.site/A/Audio/FITA-7,-LADO-B.opus">10:58 Fita 7 Lado B/</a><p class="date">mar 18, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250315131320if_/https://www.big-loser.site/A/Audio/FITA-7,-LADO-A.opus">8:12 Fita 7 Lado A/</a><p class="date">mar 15, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250313093351if_/https://www.big-loser.site/Caso/070">609 butterfly/</a><p class="date">mar 13, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250312203737if_/https://badmgusm.eb.mil.br/index.php/component/content/article?id=2298&">Licenciamento SD EP/</a><p class="date">mar 12, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250312131355if_/https://www.big-loser.site/Caso/005">Camila Dalcol/</a><p class="date">mar 12, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250312130354if_/https://www.big-loser.site/Project_Apocalypse/comandante">everton soares/</a><p class="date">mar 12, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250312114500if_/https://www.big-loser.site/Project_Apocalypse/assedio">assédio 6bdainfbld/</a><p class="date">mar 12, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250312112446if_/https://www.big-loser.site/Project_Apocalypse/expulso">expulsão - carvalho/</a><p class="date">mar 12, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250312103040if_/https://www.big-loser.site/Project_Apocalypse/atropelamento">sd 609 carvalho/</a><p class="date">mar 12, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250312093156if_/https://www.big-loser.site/Project_Apocalypse/suicide">614 sd teixeira/</a><p class="date">mar 12, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250310132256if_/https://www.big-loser.site/Caso/014">014 memorial/</a><p class="date">mar 10, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250310084236if_/https://www.change.org/p/stop-army-from-taking-back-signing-bonuses-10-years-later-after-vets-completed-contracts">army steals signing/</a><p class="date">mar 10, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250310062544if_/https://www.big-loser.site/Caso/004">004 Archived Media/</a><p class="date">mar 10, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250310061904if_/https://www.big-loser.site/A/Audio/FITA-6,-LADO-B.m4a">13:57 Fita 6 Lado b/</a><p class="date">mar 10, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250308234225if_/https://www.big-loser.site/M/May/cfc_2019_motivacao.mkv">29° bib²⁰¹⁹cfc.mkv/</a><p class="date">mar 08, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250308185226if_/https://www.big-loser.site/M/May/cfc_2019_motivation.mp4">29° bib²⁰¹⁹cfc.mp4/</a><p class="date">mar 08, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250308185734if_/https://www.big-loser.site/Caso/004">004 Archived media/</a><p class="date">mar 08, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250308174549if_/https://www.big-loser.site/Project_Apocalypse/suicide">R.I.P 614 Teixeira/</a><p class="date">mar 08, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250307155847if_/https://www.big-loser.site/A/Audio/FITA-6,-LADO-A.opus">21:06 Fita 6 Lado A/</a><p class="date">mar 07, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250306020933if_/https://www.big-loser.site/Caso/004">004 archives/</a><p class="date">mar 06, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250303005234if_/https://www.big-loser.site/M/Fev/plantao.txt">plantao.txt/</a> <p class="date"> mar 03, 2025 </p> <hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250303005031if_/https://www.big-loser.site/Caso/004">004 Archives/</a> <p class="date"> mar 03, 2025 </p> <hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250303003949if_/https://www.big-loser.site/A/Audio/FITA-5,-LADO-B.opus">13:18 Fita 5 Lado B/</a><p class="date">mar 03, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250302152958if_/https://www.big-loser.site/A/Audio/Fita-5,-Lado-A.opus">15:03 Fita 5 Lado A/</a><p class="date">mar 02, 2025 </p> <hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250302153444if_/https://www.big-loser.site/A/Audio/FITA-4,-LADO-B.m4a">7:56 Fita 4 Lado B/</a><p class="date">mar 02, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250302152744if_/https://www.big-loser.site/A/Audio/FITA-4,-LADO-A.opus">5:02 Fita 4 Lado A/</a><p class="date">mar 02, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250301032023if_/https://www.montedo.com.br/2024/10/31/familia-e-oab-contestam-versao-do-exercito-de-suicidio-de-soldado-em-quartel-do-rio/">suicídio sd vitor/</a><p class="date">mar 01, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250301025023if_/https://www.big-loser.site/M/Fev/incorporacao.txt">incorporação.txt/</a><p class="date">mar 01, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250301024833if_/https://www.big-loser.site/M/Fev/decisao_errada.txt">decisao_errada.txt/</a><p class="date">mar 01, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250301024655if_/https://www.big-loser.site/M/Fev/internato.txt">internato.txt/</a><p class="date"> mar 01, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250301024124if_/https://www.big-loser.site/Caso/106">106 incorporacao/</a><p class="date"> mar 01, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250301023707if_/https://www.big-loser.site/Caso/095">095 audio files/</a><p class="date"> mar 01, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250301022959if_/https://www.big-loser.site/A/Audio/Mensagem.m4a">Mensagem.m4a/</a><p class="date">Mar 01, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20260215021824/https://www.saocarlosagora.com.br/regiao/seis-militares-suspeitos-de-torturar-soldado-sao-expulsos-do-exercito/179370/">tortura de sd/</a><p class="date"> Mar 01, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250227193616if_/https://www.sociedademilitar.com.br/2025/02/militares-do-exercito-faz-relatos-chocantes-em-entrevista-sobre-suicidio-na-forca-denuncias-de-humilhacao-perseguicao-e-adoecimento-psicologico.html">relatos chocantes/</a><p class="date"> Feb 27, 2025 </p><hr></div>
<div class="link-item"><a href="https://youtu.be/Gfvo3kMHoUs?si=39SJPFIcAq486Gdv">morte sd Vitor/</a> <p class="date"> Feb 27, 2025 </p> <hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250227173247if_/https://noticias.r7.com/minas-gerais/mg-record/videos/familia-de-soldado-que-se-matou-em-quartel-do-exercito-diz-que-ele-sofria-humilhacoes-21022018/">suicídio sd pablo/</a><p class="date"> Feb 27, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250227174730if_/https://www.big-loser.site/M/Fev/pablo_soares.mp4"> sd pablo soares.mp4/</a> <p class="date"> Feb 27, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250227172730if_/https://www1.folha.uol.com.br/fsp/brasil/fc22069814.htm">suicídio sd Weslley/</a> <p class ="date"> Feb 27, 2025 </p> <hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250227090800if_/https://badmgusm.eb.mil.br/index.php/galeria-dos-eternos-comandantes">badmgusm last cmt/</a> <p class ="date"> Feb 27, 2025 </p> <hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250226193728if_/https://g1.globo.com/rs/rio-grande-do-sul/video/policial-militar-e-flagrado-agredindo-mulher-gravida-com-cassetete-13360745.ghtml">pm agride grávida/</a> <p class ="date"> Feb 26, 2025 </p> <hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250226185730if_/https://www.big-loser.site/A/Audio/Audio_001">a decisão errada/</a><p class="date"> Feb 26, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250226182415if_/https://www.big-loser.site/Caso/004">004 archives/</a><p class="date"> Feb 26, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250226181518if_/https://www.big-loser.site/">big-loser.site/</a><p class="date"> Feb 26, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250226055552if_/https://www.big-loser.site/Caso/053">053 falecimento/</a><p class="date"> Feb 26, 2025 </p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250221180205if_/https://www.big-loser.site/">big-loser.site/</a> <p class="date"> Feb 21, 2025 </p> <hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250220055600if_/https://www.big-loser.site/A/Feb/soldiers%20salary%20.pdf">sd salary.pdf/</a> <p class="date"> Feb 20, 2025 </p> <hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250220013715if_/https://www.big-loser.site/BADMGUSM.xlsx">sd salary.xlsx/</a> <p class="date"> Feb 20, 2025 </p> <hr></div>
<div class="link-item"><a href="https://docs.google.com/document/d/1Efy3SJXIWxvfZS-2DAayph6DKpgwggCY/edit?usp=drivesdk&ouid=110305946732979825489&rtpof=true&sd=true">a recruit's story/</a><p class="date">feb 16, 2025</p><hr></div>
<div class="link-item"><a href="https://docs.google.com/document/d/1LJSJu4HxLEwiAy7bkEPqqC3SsH2C1lGA3pArmm2pVpc/edit?usp=drivesdk">police power abuse/</a><p class="date">feb 16, 2025</p><hr></div>
<div class="link-item">
<a href="https://web.archive.org/web/20250216171319if_/https://www.big-loser.site/Caso/004">archives 004/</a><p class="date">Feb 16, 2025</p><hr></div>
<div class="link-item">
<a href="https://web.archive.org/web/20250216164225if_/https://www.big-loser.site/A/Audio/FITA-3,-LADO-B.opus">10:38 fita 3 lado b/</a><p class="date">Feb 16, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250216163930if_/https://www.big-loser.site/A/Audio/FITA-3,-LADO-A.opus">14:43 fita 3 lado a/</a><p class="date">Feb 16, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250216163513if_/https://www.big-loser.site/A/Audio/FITA-2,-LADO-B.m4a">4:10 fita 2, lado b/</a><p class="date">Feb 16, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250216163326if_/https://www.big-loser.site/A/Audio/FITA-2,-LADO-A.m4a">1:22 fita 2, lado a/</a><p class="date">Feb 16, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250216163024if_/https://www.big-loser.site/A/Audio/FITA-1,-LADO-B.opus">2:08 fita 1, lado b/</a><p class="date">Feb 16, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250216162814if_/https://www.big-loser.site/A/Audio/FITA%201,%20LADO%20A.opus">6:06 fita 1, lado a/</a><p class="date">Feb 16, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250216144046if_/https://www.big-loser.site/M/Fev/Big%20Loser%20-%20Sd%20609%20Carvalho%20FITA%201,%20LADO%20A.m4a"> 6:06 fita 1, lado a/</a><p class="date">Feb 16, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250208032740if_/https://www.big-loser.site/Caso/004">Caso 004/</a><p class="date">Feb 08, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250208025819if_/https://www.big-loser.site/">big loser.site/</a><p class="date">Feb 08, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250201102618if_/https://www.big-loser.site/">big loser.site/</a><p class="date">Feb 01, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250127170619if_/https://www.big-loser.site/">big loser.site/</a><p class="date">Jan 27, 2025</p><hr></div>
<div class="link-item"><a href="https://youtu.be/F9fflX-9wRA">big loser podcast/</a><p class="date">Jan 19, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250125013140if_/https://www.big-loser.site/Caso/aeropass/VID-20240825-WA0000.mp4">Vídeo atropelamento/</a><p class="date">Jan 19, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250118021045if_/https://www.big-loser.site/Caso/040">040 ocorrência/</a><p class="date">Jan 18, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250114010510if_/https://www.big-loser.site/Project_Apocalypse/scherer">douglas Scherer/</a><p class="date">Jan 14, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250110005911if_/https://www.big-loser.site/Caso/050">S0ar5s [project]/</a><p class="date">Jan 10, 2025</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20250109232809if_/https://www.big-loser.site/Caso/033">033 RDE/</a><p class="date">Jan 09, 2025</p><hr></div>
<div class="link-item">
<a href="http://web.archive.org/web/20250109234242if_/https://www.big-loser.site/Project_Apocalypse/assedio">assédio alojamento/</a><p class="date">Jan 09, 2025</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20250109233559if_/https://www.big-loser.site/Project_Apocalypse/atropelamento">atropelamento/</a><p class="date">Jan 09, 2025</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20250109232651if_/https://www.big-loser.site/Project_Apocalypse/expulso">expulsão Carvalho/</a><p class="date">Jan 09, 2025</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20250109232308if_/https://www.big-loser.site/Project_Apocalypse/suicide">Suicídio do sd 614/</a><p class="date">Jan 09, 2025</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20250103042712if_/https://www.big-loser.site/Caso/004">004rquives&copy;/</a><p class="date">Jan 03, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250103042712if_/https://www.big-loser.site/Caso/004"> 004Archives&copy;/</a><p class="date">Jan 03, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250103014950if_/https://blogatualidade.com/militar-morre-e-outros-tres-ficam-feridos-apos-acidente-em-atividade-dentro-de-quartel-em-santa-maria/">morte do sd breno/</a><p class="date">Jan 03, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20250103013604if_/http://radaraltovale.com/noticia/noticias/soldado-de-fraiburgo-comete-suicidio-no-quartel-do-exercito-e-deixa-carta-de-despedida-51071">Wennigkamp suicide/</a><p class="date">Jan 03, 2025</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241231005253if_/https://www.big-loser.site/Caso/014">014 - Memorial/</a><p class="date">Dec 31, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230181835if_/https://www.big-loser.site/M/Dec/sindicancia.html">sindicância/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230175328if_/https://www.big-loser.site/Caso/099">099 - infohazard/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230174901if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230172502if_/https://www.big-loser.site/Caso/017#expand">017 - quebrado/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230172113if_/https://www.big-loser.site/Caso/030">Expulsão das FAB/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230171719if_/https://www.big-loser.site/Caso/029">029 - estupro/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item">
<a href="https://web.archive.org/web/20241230171330if_/https://www.big-loser.site/Caso/028">028 - vereador/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230171106if_/https://www.big-loser.site/Caso/sobre.html">&copy;[...sobre/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230170808if_/https://www.big-loser.site/Caso/027">027 - Codes/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230170247if_/https://www.big-loser.site/Caso/026">Avenida026Liberdade/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230165713if_/https://www.big-loser.site/music">020/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241230164719if_/https://www.big-loser.site/Caso/001">001/</a><p class="date">Dec 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241207113247if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Dec 07, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241202051245if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Dec 02, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241202051049if_/https://www.big-loser.site/Caso/018">Caso 018/</a><p class="date">Dec 02, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241202051738if_/https://www.big-loser.site/Caso/015">Caso 015/</a><p class="date">Dec 02, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241117030251if_/https://3asyice.github.io/TALK-TO-ME/Frontend/index.html">Caso 016/</a><p class="date">Nov 17, 2024</p><hr></div>
<div class="link-item">
<a href="https://web.archive.org/web/20241117043440if_/https://www.big-loser.site/">big-loser.site/ </a><p class="date">Nov 17, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241106052953if_/https://www.big-loser.site/Caso/015">Caso 015/</a><p class="date">Nov 06, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241105070719if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/c/008">Caso 008/</a><p class="date">Nov 05, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241104184913if_/https://www.big-loser.site/">big-loser.site/ </a><p class="date">Nov 04, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241005085052if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/c/006">Caso 006/</a><p class="date">Oct 05, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241005085343if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/c/005">Caso 005/</a><p class="date">Oct 05, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241002050442if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/c/007">Caso 007/</a><p class="date">Oct 02, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241001200029if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/c/004">Caso 004/</a><p class="date">Oct 01, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241001133832if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/c/003">Caso 003/</a><p class="date">Oct 01, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241001131431if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/c/002">Caso 002/</a><p class="date">Oct 01, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241001131327if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/c/001">Caso 001/</a><p class="date">Oct 01, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241001131908if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/s/comandante">Soares, um Monstro?/</a><p class="date">Oct 01, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241001131830if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/s/assediado">Militar assediado/</a><p class="date">Oct 01, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241001131622if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/s/atropelado">Atropelamento/</a><p class="date">Oct 01, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241001131537if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/s/suicide">Suicídio do Sd 614/</a><p class="date">Oct 01, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241001131730if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/s/sindicancia">Expulsão do Sd 609/</a><p class="date">Oct 01, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20241001131146if_/https://jack-sbraincancer.github.io/NoticiasDelTomorrow/">NoticiasDelTomorrow/</a><p class="date">Oct 01, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240930040725if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Sep 30, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240920044105if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Sep 20, 2024</p><hr></div>
<div class="link-item"><a href="./badmgusm.html">BADMGUSM LINKS/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915113235if_/https://badmgusm.eb.mil.br/">BADMGUSM/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915200033if_/https://www.big-loser.site/Project_Apocalypse/comandante.html">big-loser - Soares/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915195902if_/https://www.big-loser.site/Project_Apocalypse/assedio.html">big-loser - assédio/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915195559if_/https://www.big-loser.site/Project_Apocalypse/expulso">big-loser expulsão/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915195338if_/https://www.big-loser.site/Project_Apocalypse/atropelamento">big-loser acidente/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915131558if_/https://www.big-loser.site/Project_Apocalypse/suicide">big-loser - suicide/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915130525if_/https://3asyice.github.io/big-loser.site/">big-loser.site test/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915122933if_/https://www.malditonatal.online/">malditonatal.online/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915121230if_/https://www.big-loser.site/Caso/004_4RCH1V3S">004&copy; archives/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915114109if_/https://badmgusm.eb.mil.br/index.php/todas-as-noticias/2253-palestra-sobre-valorizacao-da-vida-aos-soldados-do-efetivo-variavel">BADMGUSM - CVV?/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915115722if_/https://badmgusm.eb.mil.br/index.php/todas-as-noticias/2252-campo-do-periodo-basico-e-entrega-da-boina-preta-aos-soldados-do-efetivo-variavel">BADMGUSM - CAMPO/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240809042434if_/https://3asyice.github.io/Regulamento-Disciplinar-do-Ex-rcito-Brasileiro/">Artigo do RDE/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915115222if_/https://badmgusm.eb.mil.br/index.php/todas-as-noticias/2232-incorporacao-dos-novos-recrutas-do-ano-de-2024">Incorporação/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915114816if_/https://badmgusm.eb.mil.br/index.php/todas-as-noticias/2227-instrucao-basica-de-primeiros-socorros-3">BADMGUSM - EB F@cil/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915061856if_/https://www.big-loser.site/Caso/004_4RCH1V3S">004&copy; archives/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240915053759if_/https://www.malditonatal.online/daniele.html">malditonatal - dani/</a><p class="date">Sep 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240914144838if_/https://www.big-loser.site/Caso/004_4RCH1V3S">Con_Archives_&copy;_004/</a><p class="date">Sep 14, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240913031505if_/https://www.big-loser.site/Caso/004_4RCH1V3S">Con_Archives_&copy;_004/</a><p class="date">Sep 13, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240913045629if_/https://3asyice.github.io/MirrorNEWS/maio.html"/>maionews 2024/</a><p class="date">Sep 13, 2024 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20240913051401if_/https://3asyice.github.io/MirrorNEWS/junho.html"/>junhonews 2024/</a><p class="date">Sep 13, 2024 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20240913051624if_/https://3asyice.github.io/MirrorNEWS/julho.html"/>julhonews 2024/</a><p class="date">Sep 13, 2024 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20240913052319if_/https://3asyice.github.io/MirrorNEWS/chop-suey.html"/> as notas do suey/</a><p class="date">Sep 13, 2024 </p> <hr> </div>
<div class="link-item"><a href="https://web.archive.org/web/20240913045043if_/https://3asyice.github.io/MirrorNEWS/buttons.html"/> The Mirror News/</a><p class="date">Sep 13, 2024 </p> <hr> </div>
<div class="link-item"><a href="http://web.archive.org/web/20240913052319if_/https://3asyice.github.io/MirrorNEWS/chop-suey.html">MirrorNEWS - chop/</a><p class="date">Sep 13, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240913231132if_/https://3asyice.github.io/Regulamento-Disciplinar-do-Ex-rcito-Brasileiro/">Artigo do RDE/</a><p class="date">Sep 13, 2024</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20240913051624if_/https://3asyice.github.io/MirrorNEWS/julho.html">MirrorNEWS - julho/</a><p class="date">Sep 13, 2024</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20240913051401if_/https://3asyice.github.io/MirrorNEWS/junho.html">MirrorNEWS - junho/</a><p class="date">Sep 13, 2024</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20240913045629if_/https://3asyice.github.io/MirrorNEWS/maio.html">MirrorNEWS - maio/</a><p class="date">Sep 13, 2024</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20240913045043if_/https://3asyice.github.io/MirrorNEWS/buttons.html">MirrorNEWS - opções/</a><p class="date">Sep 13, 2024</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20240913044317if_/https://3asyice.github.io/MirrorNEWS/">MirrorNEWS/</a><p class="date">Sep 13, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240912021313if_/https://www.big-loser.site/Opinions/Relatos">relatos.html/</a><p class="date">Sep 12, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240912020831if_/https://www.big-loser.site/Project_Apocalypse/comandante">Soares.html/</a><p class="date">Sep 12, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240912020433if_/https://www.big-loser.site/Project_Apocalypse/assedio">rapeCase.html/</a><p class="date">Sep 12, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240911204454if_/https://www.big-loser.site/Caso/003">Caso - 003.html/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240911204122if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240912015343if_/https://www.big-loser.site/Caso/011">Caso - 011.html/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240912015131if_/https://www.big-loser.site/Caso/010">Caso - 010.html/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240911205320if_/https://www.big-loser.site/dark_web/avoid">Caso - 009 Risk/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240911205248if_/https://www.big-loser.site/dark_web/dados">Caso - 009 Data/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240911205206if_/https://www.big-loser.site/dark_web/vpn">Caso - 009.VPN/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240911205126if_/https://www.big-loser.site/dark_web/tor">Caso - 009.Tor/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240911205049if_/https://www.big-loser.site/dark_web/privacy">Caso - 009.DarkWeb/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20240911204817if_/https://www.big-loser.site/Project_Apocalypse/chat">Caso - 008.html/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240911204706if_/https://www.big-loser.site/Caso/007">Caso - 007.html/</a><p class="date">Sep 11, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827180613if_/https://www.big-loser.site/Opinions/horizon">horizon.html/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827173350if_/https://www.big-loser.site/Caso/004_4RCH1V3S">Con_Archives_&copy;_004/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827174003if_/https://www.big-loser.site/Project_Apocalypse/expulso">Expelled.html/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827173832if_/https://www.big-loser.site/Project_Apocalypse/atropelamento">Accident.html/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827173752if_/https://www.big-loser.site/Project_Apocalypse/suicide"> Suicide.html/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827173544if_/https://www.big-loser.site/Caso/006">Caso - 006.html/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827173428if_/https://www.big-loser.site/Caso/005">Caso - 005.html/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827213157if_/https://ponte.org/militar-do-exercito-e-encontrado-morto-com-indicios-de-suicidio-em-quartel-de-sp/">Antônio - Suicídio/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827173350if_/https://www.big-loser.site/Caso/004_4RCH1V3S">Caso - 004.html/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827173106if_/https://www.big-loser.site/Caso/003">Caso - 003.html/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827172634if_/https://www.big-loser.site/Opinions/002">Caso - 002.html/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827172504if_/https://www.big-loser.site/Caso/001">Caso - 001.html/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240827172322if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Aug 27, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240816165949if_/https://www.malditonatal.online/">malditonatal.online/</a><p class="date">Aug 16, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240809053055if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Aug 09, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240809042446if_/https://3asyice.github.io/military/">Diario Militar/</a><p class="date">Aug 09, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240809042409if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Aug 09, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240808173720if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Aug 08, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240806133333if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Aug 06, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240806234351if_/https://3asyice.github.io/Regulamento-Disciplinar-do-Ex-rcito-Brasileiro/">Artigo do RDE/</a><p class="date">Aug 06, 2024</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20240806234350if_/https://3asyice.github.io/military/">Diario Militar/</a><p class="date">Aug 06, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240802223609if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Aug 02, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240729201825if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 29, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240729201825if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 29, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240728211312if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 28, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240725213620if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 25, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240725062826if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 25, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240717022130if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 17, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240717005335if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 17, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240716211532if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 16, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240716083645if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 16, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240716015740if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 16, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240716004427if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 16, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240716005216if_/https://www.malditonatal.online/">malditonatal.online/</a><p class="date">Jul 16, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240715031605if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 15, 2024</p><hr></div>
<div class="link-item"><a href="http://web.archive.org/web/20240715034331if_/https://3asyice.github.io/military/">Diario Militar/</a><p class="date">Jul 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240715033139if_/https://www.malditonatal.online/">malditonatal.online/</a><p class="date">Jul 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240715124739if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jul 15, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240603235628if_/https://www.big-loser.site/">big-loser.site/</a><p class="date">Jun 03, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240603235628if_/https://www.big-loser.site/">big-loser.site old/</a><p class="date">Jun 03, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240418171838if_/https://www.malditonatal.online/">malditonatal.online/</a><p class="date">Apr 18, 2024</p><hr></div>
<div class="link-item"><a href="https://web.archive.org/web/20240418171838if_/https://www.malditonatal.online">malditonatal.online/</a><p class="date">Apr 18, 2024</p><hr></div>
`;
const recentAdditions = document.querySelector("h2");
const totalLinks = document.querySelectorAll("#linksScripted .link-item").length;

recentAdditions.textContent = `Recent Additions: ${totalLinks}`;