const $=s=>document.querySelector(s);
const loginView=$("#loginView"),appView=$("#appView"),pageContent=$("#pageContent");
let role="";let activePage="";
const menus={
 student:[["home","⌂","Resumen"],["request","＋","Solicitar atención"],["status","◷","Mis solicitudes"]],
 psychologist:[["home","⌂","Resumen"],["requests","▤","Solicitudes recibidas"],["record","✚","Registrar atención"],["history","▥","Seguimiento de casos"]]
};
function showLogin(){appView.classList.add("hidden");loginView.classList.remove("hidden");$("#password").value="";$("#username").value="";$("#loginError").textContent="";}
function login(e){e.preventDefault();const u=$("#username").value.trim().toLowerCase(),p=$("#password").value;if(p!=="1234"||!["sidem","alumno"].includes(u)){$("#loginError").textContent="Usuario o contraseña incorrectos. Revisa las credenciales de demostración.";return;}role=u==="sidem"?"psychologist":"student";$("#sideName").textContent=role==="psychologist"?"Psicóloga":"Alumno";$("#sideRole").textContent=role==="psychologist"?"Personal de psicología":"Estudiante";$("#userAvatar").textContent=role==="psychologist"?"P":"A";$("#topRole").textContent=role==="psychologist"?"Sesión de psicóloga":"Sesión de alumno";loginView.classList.add("hidden");appView.classList.remove("hidden");renderMenu();go("home");}
function renderMenu(){const nav=$("#sideNav");nav.innerHTML=menus[role].map(([id,ico,label])=>'<button class="nav-item" data-page="'+id+'"><span>'+ico+'</span>'+label+'</button>').join("");nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));}
function go(page){activePage=page;$("#sideNav").querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.page===page));const titles={home:"Resumen",request:"Solicitar atención",status:"Mis solicitudes",requests:"Solicitudes recibidas",record:"Registrar atención",history:"Seguimiento de casos"};$("#pageTitle").textContent=titles[page]||"SIDEM";if(page==="home")renderHome();if(page==="request")renderRequest();if(page==="status")renderStatus();if(page==="requests")renderRequests();if(page==="record")renderRecord();if(page==="history")renderHistory();window.scrollTo({top:0,behavior:"smooth"});}
function renderHome(){const psych=role==="psychologist";const entries=JSON.parse(localStorage.getItem("sidemRecords")||"[]");pageContent.innerHTML='<section class="welcome-card"><div><span class="eyebrow">'+(psych?"PANEL PROFESIONAL":"ESPACIO DEL ESTUDIANTE")+'</span><h2>'+(psych?"Bienvenida al área de psicología.":"Tu bienestar merece atención.")+'</h2><p>'+(psych?"Administra las solicitudes, registra las atenciones y organiza el seguimiento de los estudiantes.":"Desde aquí puedes solicitar una cita y consultar el estado de tus solicitudes de atención.")+'</p></div><span class="welcome-tag">SIDEM · DEMO</span></section><div class="stats-grid"><article class="stat-card"><span>'+(psych?"Registros de atención":"Mis solicitudes")+'</span><strong>'+ (psych?entries.length:"0")+'</strong><small>Datos de esta demostración</small></article><article class="stat-card"><span>Perfil activo</span><strong>'+(psych?"Psicología":"Alumno")+'</strong><small>Acceso de prueba</small></article><article class="stat-card"><span>Estado del sistema</span><strong>Demo</strong><small>Sin base de datos privada</small></article></div><div class="section-heading"><div><h2>Accesos rápidos</h2><p>Continúa con la tarea que necesitas realizar.</p></div></div><section class="panel"><h3>'+(psych?"Gestión de atención":"Atención psicológica")+'</h3><p>'+(psych?"Revisa las solicitudes enviadas por los alumnos o registra una nueva atención.":"Completa la ficha oficial de solicitud. Se abrirá el formulario de Google que ya preparaste.")+'</p><div class="action-row">'+(psych?'<button class="secondary-btn" data-go="requests">Ver solicitudes</button><button class="primary-btn inline" data-go="record">Registrar atención →</button>':'<button class="primary-btn inline" data-go="request">Solicitar una cita →</button><button class="secondary-btn" data-go="status">Consultar mi proceso</button>')+'</div></section>'+(psych?'<div class="notice warning"><strong>Privacidad:</strong> los registros de demostración se guardan solo en este navegador. No ingreses datos clínicos reales.</div>':'<div class="notice"><strong>Confidencialidad:</strong> tus datos de solicitud se envían al formulario institucional. Las notas profesionales no se muestran en el perfil del alumno.</div>');pageContent.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));}
function renderRequest(){
  pageContent.innerHTML=`
    <div class="request-intro">
      <span class="eyebrow dark-eyebrow">SERVICIO DE BIENESTAR ESTUDIANTIL</span>
      <h2>Solicitud de atención psicológica</h2>
      <p>Completa la siguiente ficha para solicitar acompañamiento del área de psicología. La información será revisada por el personal responsable.</p>
    </div>
    <form id="studentRequestForm" class="panel data-form request-form">
      <div class="form-section-title"><span>01</span><div><h3>Datos personales</h3><p>Información para identificar y contactar al estudiante.</p></div></div>
      <div><label class="form-label" for="reqFullName">Nombres y apellidos</label><input id="reqFullName" name="fullName" required placeholder="Escribe tus nombres y apellidos"></div>
      <div><label class="form-label" for="reqBirthPlace">Lugar de nacimiento</label><input id="reqBirthPlace" name="birthPlace" required placeholder="Ciudad o distrito"></div>
      <div><label class="form-label" for="reqBirthDate">Fecha de nacimiento</label><input id="reqBirthDate" name="birthDate" type="date" required></div>
      <div><label class="form-label" for="reqAge">Edad</label><input id="reqAge" name="age" type="number" min="1" max="120" required placeholder="Edad actual"></div>
      <div class="form-section-title"><span>02</span><div><h3>Datos académicos y contacto</h3><p>Información académica y medios de comunicación.</p></div></div>
      <div><label class="form-label" for="reqProgram">Programa</label><input id="reqProgram" name="program" required placeholder="Nombre del programa académico"></div>
      <div><label class="form-label" for="reqCycle">Ciclo</label><input id="reqCycle" name="cycle" required placeholder="Ciclo que cursas"></div>
      <div class="wide"><label class="form-label" for="reqAddress">Dirección</label><input id="reqAddress" name="address" required placeholder="Dirección actual"></div>
      <div><label class="form-label" for="reqPhone">Teléfono</label><input id="reqPhone" name="phone" type="tel" required placeholder="Número de contacto"></div>
      <div class="wide">
        <label class="form-label">Procedencia de la solicitud</label>
        <div class="choice-grid">
          <label class="choice-card"><input type="radio" name="origin" value="Derivado" required><span><strong>Derivado</strong><small>Fui referido al área de psicología.</small></span></label>
          <label class="choice-card"><input type="radio" name="origin" value="Iniciativa propia" required><span><strong>Iniciativa propia</strong><small>Solicito atención por decisión propia.</small></span></label>
        </div>
      </div>
      <div class="form-section-title"><span>03</span><div><h3>Motivo de consulta</h3><p>Cuéntanos brevemente qué te gustaría conversar con el área de psicología.</p></div></div>
      <div class="wide"><label class="form-label" for="reqReason">Motivo de consulta</label><textarea id="reqReason" name="reason" required minlength="5" placeholder="Describe el motivo de tu solicitud..." rows="5"></textarea></div>
      <div class="wide request-consent"><span class="consent-mark">i</span><p>Al enviar esta ficha, confirmas que la información proporcionada es correcta y autorizas su revisión por el personal de psicología para gestionar tu solicitud.</p></div>
      <div class="form-actions wide"><button class="primary-btn inline" type="submit">Enviar solicitud <span>→</span></button><button class="secondary-btn" type="reset">Limpiar formulario</button></div>
      <p class="request-feedback wide" id="requestFeedback" role="status" aria-live="polite"></p>
    </form>
  `;
  $("#studentRequestForm").addEventListener("submit",submitStudentRequest);
}
function submitStudentRequest(e){
  e.preventDefault();
  const form=e.currentTarget;
  const feedback=$("#requestFeedback");
  const button=form.querySelector('button[type="submit"]');
  const data=Object.fromEntries(new FormData(form).entries());
  if(!data.fullName||!data.birthPlace||!data.birthDate||!data.age||!data.program||!data.cycle||!data.address||!data.phone||!data.origin||!data.reason){feedback.textContent="Completa todos los campos para continuar.";return;}
  let frame=document.getElementById("sidemStudentRequestFrame");
  if(!frame){frame=document.createElement("iframe");frame.name="sidemStudentRequestFrame";frame.id="sidemStudentRequestFrame";frame.style.display="none";document.body.appendChild(frame);}
  const payload=document.createElement("form");
  payload.method="POST";payload.action=SIDEM_REQUESTS_ENDPOINT;payload.target="sidemStudentRequestFrame";payload.style.display="none";
  payload.appendChild(Object.assign(document.createElement("input"),{type:"hidden",name:"action",value:"newStudentRequest"}));
  Object.entries(data).forEach(([key,value])=>{const input=document.createElement("input");input.type="hidden";input.name=key;input.value=value;payload.appendChild(input);});
  document.body.appendChild(payload);
  button.disabled=true;button.textContent="Enviando solicitud…";feedback.textContent="Enviando tu ficha al sistema…";
  payload.submit();
  setTimeout(()=>{payload.remove();button.disabled=false;button.innerHTML='Enviar solicitud <span>→</span>';feedback.textContent="La solicitud fue enviada. Puedes consultar su estado desde «Mis solicitudes» cuando el área de psicología la registre.";form.reset();},1800);
}
function renderStatus(){pageContent.innerHTML='<section class="panel"><h3>Mis solicitudes</h3><p>En esta versión de prueba, el formulario registra las solicitudes en Google Forms, pero el sitio todavía no puede consultar automáticamente las respuestas ni verificar qué registros pertenecen al alumno que inició sesión.</p><div class="notice warning">Para habilitar el historial privado y mostrar estados reales de cada alumno, necesitaremos conectar una base de datos con permisos por usuario. No publicaremos la hoja de respuestas.</div><div class="action-row"><button class="primary-btn inline" data-go="request">Realizar una solicitud →</button></div></section>';pageContent.querySelector("[data-go]").addEventListener("click",()=>go("request"));}
const SIDEM_REQUESTS_ENDPOINT="https://script.google.com/macros/s/AKfycbxiXOD1m58QcIeEOqgTnYodQxcrGOhkd9SGc317g7tG-QfmE89AG6UjV_6w1PJ2lG6o/exec";
function renderRequests(){
  pageContent.innerHTML='<section class="panel"><div class="section-heading"><div><h2>Solicitudes recibidas</h2><p>Revisa las solicitudes enviadas por los estudiantes y gestiona su estado.</p></div><button class="secondary-btn" id="refreshRequests">↻ Actualizar</button></div><div id="requestsResult"><p>Cargando solicitudes…</p></div></section>';
  $("#refreshRequests").addEventListener("click",loadSidemRequests);
  loadSidemRequests();
}
function loadSidemRequests(){
  const target=$("#requestsResult");
  if(!target)return;
  target.innerHTML='<p>Cargando solicitudes…</p>';
  const previous=document.getElementById("sidemRequestsJsonp");
  if(previous)previous.remove();
  window.sidemRequestsCallback=function(data){
    const box=$("#requestsResult");
    if(!box)return;
    if(!data||!data.success){box.innerHTML='<div class="notice warning">No se pudieron cargar las solicitudes. Revisa la implementación de Apps Script.</div>';return;}
    const rows=Array.isArray(data.solicitudes)?data.solicitudes:[];
    if(!rows.length){box.innerHTML='<div class="empty-state">Todavía no hay solicitudes registradas.</div>';return;}
    const statuses=JSON.parse(localStorage.getItem("sidemRequestStatuses")||"{}");
    box.innerHTML='<p><strong>'+rows.length+'</strong> solicitud(es) recibida(s).</p>'+rows.map((row,index)=>{
      const fields=Object.entries(row).filter(([key,value])=>key!=="id"&&String(value||"").trim()!=="");
      const status=statuses[row.id]||"Pendiente";
      const accepted=status==="Aceptada";
      return '<article class="panel" style="margin-top:14px"><div class="section-heading"><h3>Solicitud '+(index+1)+'</h3><span class="pill">'+status+'</span></div><div class="request-details">'+fields.map(([key,value])=>'<p><strong>'+escapeHtml(key)+':</strong> '+escapeHtml(value)+'</p>').join("")+'</div><div class="action-row"><button class="'+(accepted?"secondary-btn":"primary-btn inline")+'" data-accept="'+escapeHtml(row.id)+'" '+(accepted?"disabled":"")+'>'+(accepted?"Solicitud aceptada":"✓ Aceptar solicitud")+'</button></div></article>';
    }).join("");
    box.querySelectorAll("[data-accept]").forEach(button=>button.addEventListener("click",()=>{
      const current=JSON.parse(localStorage.getItem("sidemRequestStatuses")||"{}");
      current[button.dataset.accept]="Aceptada";
      localStorage.setItem("sidemRequestStatuses",JSON.stringify(current));
      loadSidemRequests();
    }));
  };
  const script=document.createElement("script");
  script.id="sidemRequestsJsonp";
  script.src=SIDEM_REQUESTS_ENDPOINT+"?callback=sidemRequestsCallback&t="+Date.now();
  script.onerror=()=>{const box=$("#requestsResult");if(box)box.innerHTML='<div class="notice warning">No se pudo conectar con Google Sheets. Comprueba que Apps Script esté implementado como aplicación web y que la URL /exec sea la versión actualizada.</div>';};
  document.body.appendChild(script);
}
function renderRecord(){pageContent.innerHTML='<div class="section-heading"><div><h2>Registro de atención psicológica</h2><p>Ficha profesional para documentar una sesión de atención.</p></div><span class="pill">Solo psicóloga</span></div><form id="recordForm" class="panel data-form"><div><label class="form-label">Nombre del estudiante</label><input name="student" required placeholder="Nombres y apellidos"></div><div><label class="form-label">DNI / código</label><input name="dni" placeholder="Identificador del estudiante"></div><div><label class="form-label">Fecha de atención</label><input name="date" type="date" required></div><div><label class="form-label">Hora</label><input name="time" type="time" required></div><div class="wide"><label class="form-label">Motivo de consulta</label><textarea name="reason" placeholder="Motivo referido por el estudiante"></textarea></div><div class="wide"><label class="form-label">Observaciones profesionales</label><textarea name="observations" placeholder="Observaciones de la atención"></textarea></div><div class="wide"><label class="form-label">Aspectos abordados</label><textarea name="aspects" placeholder="Temas trabajados durante la sesión"></textarea></div><div class="wide"><label class="form-label">Acciones, acuerdos y recomendaciones</label><textarea name="agreements" placeholder="Acuerdos y recomendaciones"></textarea></div><div><label class="form-label">Próxima cita</label><input name="next" type="text" placeholder="Fecha o acuerdo de próxima cita"></div><div><label class="form-label">Firma profesional</label><input name="signature" placeholder="Nombre de la psicóloga"></div><div class="form-actions"><button class="primary-btn inline" type="submit">Guardar registro →</button></div></form><div class="notice"><strong>Almacenamiento:</strong> al guardar, la ficha se envía a Google Forms en segundo plano. El formulario de Google no se muestra en esta página.</div><div class="notice warning"><strong>Demostración:</strong> el seguimiento visible en SIDEM se conserva en este navegador. La hoja de respuestas de Google debe mantenerse privada y accesible solo para personal autorizado.</div>';$("#recordForm").addEventListener("submit",saveRecord);}
function saveRecord(e){e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());const endpoint="https://docs.google.com/forms/d/e/1FAIpQLSfUlQpGJkjlL6YWEC9jXkihQkd2KKP1KDZoFRk_O-Gn67IS8A/formResponse";const fields={"student":"27493673","dni":"826144254","date":"822161286","time":"881311751","reason":"50674802","observations":"357195517","aspects":"2024320512","agreements":"441270490","next":"517256311","signature":"1645700157"};let frame=document.getElementById("sidemGoogleSubmit");if(!frame){frame=document.createElement("iframe");frame.name="sidemGoogleSubmit";frame.id="sidemGoogleSubmit";frame.style.display="none";document.body.appendChild(frame);}const form=document.createElement("form");form.method="POST";form.action=endpoint;form.target="sidemGoogleSubmit";form.style.display="none";Object.entries(fields).forEach(([key,id])=>{const input=document.createElement("input");input.type="hidden";input.name="entry."+id;input.value=data[key]||"";form.appendChild(input);});document.body.appendChild(form);form.submit();setTimeout(()=>form.remove(),3000);data.savedAt=new Date().toISOString();const records=JSON.parse(localStorage.getItem("sidemRecords")||"[]");records.unshift(data);localStorage.setItem("sidemRecords",JSON.stringify(records));alert("La ficha fue enviada a Google Forms. El seguimiento de esta demostración también se guardó en este navegador.");go("history");}
function renderHistory(){const records=JSON.parse(localStorage.getItem("sidemRecords")||"[]");pageContent.innerHTML='<div class="section-heading"><div><h2>Seguimiento de casos</h2><p>Registros creados en esta sesión de demostración.</p></div><button class="primary-btn inline" id="newRecord">＋ Nuevo registro</button></div>'+(records.length?'<div class="table-wrap"><table><thead><tr><th>Estudiante</th><th>Fecha</th><th>Hora</th><th>Próxima cita</th><th>Acción</th></tr></thead><tbody>'+records.map((r,i)=>'<tr><td>'+escapeHtml(r.student)+'</td><td>'+escapeHtml(r.date)+'</td><td>'+escapeHtml(r.time)+'</td><td>'+escapeHtml(r.next||"No definida")+'</td><td><button class="secondary-btn" data-detail="'+i+'">Ver ficha</button></td></tr>').join("")+'</tbody></table></div>':'<div class="panel empty-state">Todavía no hay registros. Cuando guardes una atención de prueba, aparecerá aquí.</div>')+'<div id="recordDetail"></div><div class="notice warning">Las respuestas completas se envían a Google Forms. El resumen de seguimiento de esta demostración solo existe en este navegador.</div>';$("#newRecord").addEventListener("click",()=>go("record"));pageContent.querySelectorAll("[data-detail]").forEach(b=>b.addEventListener("click",()=>{const r=records[Number(b.dataset.detail)];$("#recordDetail").innerHTML='<section class="panel"><h3>Ficha de '+escapeHtml(r.student)+'</h3><p><strong>Motivo:</strong> '+escapeHtml(r.reason||"Sin dato")+'</p><p><strong>Observaciones:</strong> '+escapeHtml(r.observations||"Sin dato")+'</p><p><strong>Aspectos abordados:</strong> '+escapeHtml(r.aspects||"Sin dato")+'</p><p><strong>Acuerdos:</strong> '+escapeHtml(r.agreements||"Sin dato")+'</p></section>';}));}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("#loginForm").addEventListener("submit",login);$("#logoutBtn").addEventListener("click",showLogin);$("#togglePass").addEventListener("click",()=>{const p=$("#password");p.type=p.type==="password"?"text":"password";$("#togglePass").textContent=p.type==="password"?"Ver":"Ocultar";});