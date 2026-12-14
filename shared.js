/* Sonec shared helpers: language, money, brand art, totals, printing, photos. */
(function () {
const T = {
es: {
 client:'Cliente',contractor:'Contratista',thanks:'Gracias por confiar en nosotros',dream:'Tu sueño es nuestro sueño',enter:'Ver mi proyecto',skip:'Saltar',
 cgMoney:'Dinero',cgWork:'Obra',seeMore:'Ver más',seeLess:'Ver menos',overview:'Resumen',estimate:'Estimado',pays:'Pagos',changes:'Cambios',materials:'Materiales',steps:'Pasos',updates:'Avances',messages:'Mensajes',
 done:'completado',start:'Inicio',end:'Entrega estimada',st_estimate_sent:'Estimado enviado',st_estimate_accepted:'Estimado aceptado',st_progress:'En progreso',st_done:'Terminado',st_planning:'Estimado enviado',st_paused:'En progreso',
 total:'Total del proyecto',labor:'Mano de obra',subtotal:'Subtotal',taxMat:'Impuesto sobre materiales',desc:'Concepto',qty:'Cant.',price:'Precio',amount:'Importe',
 paidSoFar:'Has pagado',remaining:'Falta por pagar',paidPct:'del total pagado',history:'Historial de pagos',date:'Fecha',note:'Nota',amt:'Monto',
 schedule:'Calendario de pagos',ms_paid:'Pagado',ms_next:'Siguiente pago',ms_later:'Pendiente',ms_partial:'Pago parcial',coveredOf:'cubierto de',
 estSub:'Detalle del trabajo cotizado.',paySub:'Lo que has pagado y lo que falta por pagar.',matSub:'Todo lo necesario para tu proyecto y lo que ya compramos.',matSubG:'Nosotros compramos los materiales. Aquí ves cuánto llevamos.',matBought:'{a} de {b} materiales comprados',
 all:'Todos',pending:'Por comprar',purchased:'Comprado',stepsSub:'Lo que ya hicimos y lo que sigue.',taken:'Pasos realizados',next:'Pasos pendientes',
 updSub:'Notas del equipo sobre tu proyecto.',contact:'¿Preguntas? Contáctanos',none:'Nada por aquí todavía.',
 changesSub:'Trabajo extra o cambios al estimado. Los aprobados se suman al total.',co_draft:'Borrador',co_pending:'Esperando aprobación',co_approved:'Aprobado',co_declined:'Rechazado',
 approve:'Aprobar',decline:'Rechazar',yourName:'Tu nombre',nameNeeded:'Escribe tu nombre para firmar.',by:'por',
 msgSub:'Escríbenos aquí. Te contestamos lo antes posible.',send:'Enviar',writeMsg:'Escribe tu mensaje',you:'Tú',
 printEst:'Imprimir / PDF del estimado',signClient:'Firma del cliente',signContractor:'Firma del contratista',prepared:'Preparado para',estNo:'Estimado',
 noLink:'Usa el enlace que te mandó tu contratista para ver tu proyecto.',notFound:'No encontramos este proyecto. Revisa el enlace.',loading:'Cargando…',
 refresh:'Actualizar',error:'Algo salió mal',retry:'Intentar de nuevo',
 /* contractor */
 login:'Entrar',email:'Correo',password:'Contraseña',loginT:'Panel del contratista',loginS:'Entra con tu cuenta de Sonec.',pinS:'Escribe tu PIN de 6 números.',pinL:'PIN de 6 números',pinBusy:'Entrando…',pinShort:'El PIN tiene 6 números.',pinWrong:'PIN incorrecto. Inténtalo de nuevo.',pinLocked:'Demasiados intentos. Espera 15 minutos e inténtalo otra vez.',pinErr:'No se pudo entrar. Revisa tu conexión e inténtalo de nuevo.',useEmail:'Entrar con correo y contraseña',usePin:'Entrar con PIN',logout:'Salir',
 setupT:'Falta conectar la base de datos',setupS:'Abre config.js y pega la URL y la llave de tu proyecto de Supabase. Los pasos están en el README.',
 projects:'Proyectos',newProject:'+ Nuevo proyecto',sampleProject:'Crear proyecto de ejemplo',allProjects:'Todos los proyectos',
 contracts:'Contratos',collected:'Cobrado',receivable:'Por cobrar',spent:'Gastado',profit:'Ganancia estimada',budget:'Presupuesto de costos',left:'Queda del presupuesto',
 profitSub:'Contrato sin impuesto menos lo gastado',contract:'Contrato (cliente)',thisWeek:'Próximos 14 días',noUpcoming:'Sin pasos programados.',
 unread:'mensajes nuevos',settings:'Datos de la empresa',company:'Empresa',cname:'Contacto',phone:'Teléfono',
 dash:'Panel',money:'Presupuesto y gastos',progress:'Avance',project:'Proyecto',back:'← Proyectos',
 logBuy:'Registrar compra o gasto',logPay:'Registrar pago del cliente',store:'Tienda / a quién',cat:'Categoría',linkMat:'Marcar material como comprado',noMat:'Ninguno',register:'Registrar',
 buyOk:'Gasto registrado',payOk:'Pago registrado',addCat:'+ Agregar categoría',expLog:'Registro de gastos',of:'de',over:'Sobre presupuesto',byCat:'Presupuesto por categoría',recent:'Compras y gastos recientes',
 receipt:'Recibo',addReceipt:'Subir recibo',viewReceipt:'Ver recibo',
 addItem:'+ Agregar concepto',addMat:'+ Agregar material',addStep:'+ Agregar paso',addMs:'+ Agregar pago programado',addCo:'+ Nuevo cambio',
 postUpd:'Publicar avance',newUpd:'Escribe un avance para el cliente',addPhotos:'Agregar fotos',photosSel:'fotos listas',uploading:'Subiendo…',
 sendClient:'Enviar al cliente',coHint:'Los cambios en borrador no los ve el cliente. Al enviarlo, el cliente lo puede aprobar o rechazar.',
 msHint:'El estado de cada pago se calcula solo, con lo que el cliente ha pagado.',scheduleTotal:'Suma del calendario',
 reply:'Responder',
 projInfo:'Datos del proyecto',clientName:'Cliente',clientPhone:'Teléfono del cliente',clientEmail:'Correo del cliente',ptitle:'Proyecto',address:'Dirección',status:'Estado',taxp:'Impuesto % (materiales)',
 clientLink:'Enlace privado del cliente',copy:'Copiar',copied:'Copiado',open:'Abrir',whatsapp:'Enviar por WhatsApp',linkHint:'Cualquiera con este enlace puede ver el proyecto (no tus costos). Mándalo solo al cliente.',
 duplicate:'Duplicar como plantilla',dupOk:'Proyecto duplicado',deleteP:'Eliminar proyecto',deleteConfirm:'Escribe ELIMINAR para borrar este proyecto y todo su contenido.',
 saved:'Guardado',saving:'Guardando…',removed:'Eliminado',undo:'Deshacer',category:'Categoría',unit:'Unidad',datePaid:'Fecha de compra',
 sampleNote:'Proyecto de ejemplo: cámbialo o bórralo.',kind:'Tipo',copySuffix:'(copia)',matPriv:'El cliente solo ve cuántos materiales van comprados, no la lista ni el costo.',noCat:'Sin categoría',clientTab:'Cliente y proyecto',editClient:'Editar datos del cliente',npStep1:'Cliente',npStep2:'Proyecto',npStep3:'Detalles',fullName:'Nombre completo',phone1:'Teléfono',phone2:'Otro teléfono (opcional)',projAddress:'Dirección de la obra',service:'Tipo de trabajo',details:'Detalles del proyecto',detailsHint:'Qué quiere el cliente, medidas, materiales, colores, horarios de acceso. El cliente ve este texto en su página y aparece en el contrato.',detailsPh:'Ej. Deck de composite de 20 x 16 pies con escalones al jardín, color gris. Acceso por el portón del lado derecho.',required:'Obligatorio',errName:'Escribe el nombre completo del cliente.',errPhone:'Escribe un teléfono de 10 dígitos.',errEmail:'Escribe un correo válido, como nombre@gmail.com.',errTitle:'Escribe un nombre para el proyecto.',titleAuto:'Si lo dejas vacío, usamos el tipo de trabajo y el nombre del cliente.',clientCard:'Datos del cliente',clientCardSub:'Para llamarle, mandarle mensajes y correos, y para el contrato.',projCard:'Datos del proyecto',call:'Llamar',textMsg:'Texto',mail:'Correo',edit:'Editar',aboutProject:'Sobre tu proyecto',fixedField:'No se guardó: revisa el dato.',optional:'opcional',svc_basement:'Terminado de sótano',svc_roof:'Techo',svc_deck:'Deck y pérgola',svc_kitchen:'Cocina exterior',svc_remodel:'Remodelación interior',svc_framing:'Estructura y ampliación',svc_other:'Otro',shareT:'Compartir con el cliente',shareS:'El cliente ve su avance, estimado, pagos, avisos y documentos con este enlace. Las fotos y la lista de materiales quedan solo para ti.',sms:'Mensaje de texto',noPhone:'Agrega el teléfono del cliente en Cliente y proyecto para mandarlo directo.',shareMsg:'Hola {n}, aquí puedes ver el avance de tu proyecto con Sonec: ',upSigned:'Subir PDF firmado',dlSigned:'Descargar firmado',dlOriginal:'Descargar original',upDoc:'Subir un documento (PDF)',upDocHint:'Para un contrato o estimado firmado en papel o en DocuSign. Queda guardado aquí y el cliente lo puede descargar.',upKind:'Tipo de documento',signedFile:'PDF firmado guardado',uploadedDoc:'Documento subido',pdfOnly:'Sube un archivo PDF de máximo 20 MB.',savedSigned:'PDF firmado guardado. El cliente ya lo puede descargar.',share:'Comisión',shareOf:'del contrato sin impuesto',sharePct:'Comisión del socio %',shareHint:'Porcentaje del contrato final sin impuesto (materiales + mano de obra + cambios aprobados). Se gana conforme el cliente paga.',shareEarned:'Comisión ganada',shareEarnedSub:'según lo que el cliente ha pagado',sharePending:'Comisión por cobrar',profitAfter:'Ganancia después de comisión',shareByProject:'Comisión por proyecto',docs:'Documentos',docsSub:'Estimado, contrato y terminación del proyecto en PDF.',contractData:'Datos de la empresa para contratos',contractDataSub:'Utah pide el nombre legal, el número de licencia DOPL y la dirección en cada contrato con un propietario.',legalName:'Nombre legal de la empresa',licenseNo:'Número de licencia DOPL',bizAddress:'Dirección de la empresa',warranty:'Garantía (texto del contrato)',warrantyHint:'Ej. Garantizamos la mano de obra por 1 año desde la terminación. Si lo dejas vacío, el contrato deja una línea para llenarla.',extraTerms:'Condiciones adicionales (opcional)',docLang:'Idioma del documento',dlEstimate:'Descargar estimado (PDF)',mkContract:'Crear contrato',mkCompletion:'Crear documento de terminación',doc_estimate:'Estimado',doc_contract:'Contrato',doc_completion:'Terminación y estado de cuenta final',ds_draft:'Borrador',ds_sent:'Enviado al cliente',ds_signed:'Firmado',ds_void:'Anulado',signedBy:'Firmado por',signedOn:'Fecha de firma',download:'Descargar PDF',legalNote:'El contrato es una plantilla general, no asesoría legal. Revísalo con un abogado de Utah antes de usarlo, incluido el aviso de protección contra gravámenes (Utah Admin. Code R156-38a-108).',missingFor:'Para el contrato faltan',contractBanner:'El estimado fue aceptado. Crea el contrato para enviarlo a firmar.',goDocs:'Ir a documentos',docMade:'Documento creado y descargado',noContractYet:'Aún no hay contrato: la terminación usará el estimado actual como monto original.',docsClient:'Tus documentos del proyecto.',docsHint:'El cliente ve el documento en su página cuando lo marcas como Enviado o Firmado.',newProjectT:'Nuevo proyecto',ptitleEx:'Ej. Deck y pérgola, familia López',create:'Crear proyecto',cancel:'Cancelar',noneInStatus:'No hay proyectos con este estado.',leads:'Solicitudes de estimado',leadsSub:'Llegan desde el formulario del sitio web.',lead_new:'Nueva',lead_contacted:'Contactado',lead_won:'Proyecto creado',leadToProject:'Crear proyecto',archive:'Archivar',installT:'Ponlo en tu pantalla de inicio',installS:'En Safari toca Compartir y luego "Agregar a pantalla de inicio". Se abrirá como una app.',hide:'Ocultar',delete:'Eliminar',close:'Cerrar',f_description:'Concepto',f_qty:'Cantidad',f_price:'Precio',f_amount:'Monto',f_label:'Pago programado',f_title:'Título',f_category:'Categoría',f_name:'Material',f_unit:'Unidad',f_body:'Texto del avance',f_vendor:'Tienda',f_note:'Nota',f_spent_on:'Fecha',f_paid_on:'Fecha',f_due_date:'Fecha',f_purchased_on:'Fecha de compra',f_kind:'Tipo',f_status:'Estado',f_budget_id:'Categoría',f_details:'Detalles',f_done:'Hecho',f_purchased:'Comprado',f_tax_rate:'Impuesto',f_client_name:'Nombre completo',f_client_phone:'Teléfono',f_client_phone2:'Otro teléfono',f_client_email:'Correo',f_address:'Dirección de la obra',f_details:'Detalles del proyecto',f_service:'Tipo de trabajo',f_start_date:'Inicio',f_end_date:'Entrega estimada',f_share_pct:'Comisión %',rotate:'Crear enlace nuevo',rotateHint:'Si el enlace llegó a otra persona, crea uno nuevo. El anterior deja de funcionar.',rotated:'Enlace nuevo creado. Mándaselo al cliente.',tooMany:'Mandaste muchos mensajes seguidos. Intenta en unos minutos.',saveFail:'No se pudo guardar. Revisa tu conexión e intenta otra vez.'
},
en: {
 client:'Client',contractor:'Contractor',thanks:'Thank you for trusting us',dream:'Your dream is our dream',enter:'See my project',skip:'Skip',
 cgMoney:'Money',cgWork:'Work',seeMore:'See more',seeLess:'See less',overview:'Overview',estimate:'Estimate',pays:'Payments',changes:'Changes',materials:'Materials',steps:'Steps',updates:'Updates',messages:'Messages',
 done:'complete',start:'Start',end:'Estimated completion',st_estimate_sent:'Estimate sent',st_estimate_accepted:'Estimate accepted',st_progress:'In progress',st_done:'Completed',st_planning:'Estimate sent',st_paused:'In progress',
 total:'Project total',labor:'Labor',subtotal:'Subtotal',taxMat:'Tax on materials',desc:'Description',qty:'Qty',price:'Price',amount:'Amount',
 paidSoFar:'You have paid',remaining:'Still due',paidPct:'of the total paid',history:'Payment history',date:'Date',note:'Note',amt:'Amount',
 schedule:'Payment schedule',ms_paid:'Paid',ms_next:'Next payment',ms_later:'Upcoming',ms_partial:'Partly paid',coveredOf:'covered of',
 estSub:'Quoted work, line by line.',paySub:'What you have paid and what is still due.',matSub:'Everything your project needs and what we already bought.',matSubG:'We buy the materials. Here you see how far along we are.',matBought:'{a} of {b} materials bought',
 all:'All',pending:'To buy',purchased:'Purchased',stepsSub:'What we have done and what comes next.',taken:'Steps completed',next:'Steps remaining',
 updSub:'Notes from the crew about your project.',contact:'Questions? Contact us',none:'Nothing here yet.',
 changesSub:'Extra work or changes to the estimate. Approved ones are added to the total.',co_draft:'Draft',co_pending:'Waiting for approval',co_approved:'Approved',co_declined:'Declined',
 approve:'Approve',decline:'Decline',yourName:'Your name',nameNeeded:'Type your name to sign.',by:'by',
 msgSub:'Write to us here. We will answer as soon as we can.',send:'Send',writeMsg:'Write your message',you:'You',
 printEst:'Print / PDF estimate',signClient:'Client signature',signContractor:'Contractor signature',prepared:'Prepared for',estNo:'Estimate',
 noLink:'Use the link your contractor sent you to see your project.',notFound:'We could not find this project. Check the link.',loading:'Loading…',
 refresh:'Refresh',error:'Something went wrong',retry:'Try again',
 login:'Sign in',email:'Email',password:'Password',loginT:'Contractor panel',loginS:'Sign in with your Sonec account.',pinS:'Enter your 6-digit PIN.',pinL:'6-digit PIN',pinBusy:'Signing in…',pinShort:'The PIN has 6 digits.',pinWrong:'Wrong PIN. Try again.',pinLocked:'Too many attempts. Wait 15 minutes and try again.',pinErr:'Could not sign in. Check your connection and try again.',useEmail:'Sign in with email and password',usePin:'Sign in with PIN',logout:'Sign out',
 setupT:'The database is not connected yet',setupS:'Open config.js and paste your Supabase project URL and key. The steps are in the README.',
 projects:'Projects',newProject:'+ New project',sampleProject:'Create sample project',allProjects:'All projects',
 contracts:'Contracts',collected:'Collected',receivable:'Still to collect',spent:'Spent',profit:'Estimated profit',budget:'Cost budget',left:'Budget left',
 profitSub:'Contract before tax minus spending',contract:'Contract (client)',thisWeek:'Next 14 days',noUpcoming:'No steps scheduled.',
 unread:'new messages',settings:'Company details',company:'Company',cname:'Contact',phone:'Phone',
 dash:'Dashboard',money:'Budget and expenses',progress:'Progress',project:'Project',back:'← Projects',
 logBuy:'Log a purchase or expense',logPay:'Log a client payment',store:'Store / paid to',cat:'Category',linkMat:'Mark material as purchased',noMat:'None',register:'Log it',
 buyOk:'Expense logged',payOk:'Payment logged',addCat:'+ Add category',expLog:'Expense log',of:'of',over:'Over budget',byCat:'Budget by category',recent:'Recent purchases and expenses',
 receipt:'Receipt',addReceipt:'Upload receipt',viewReceipt:'View receipt',
 addItem:'+ Add line item',addMat:'+ Add material',addStep:'+ Add step',addMs:'+ Add scheduled payment',addCo:'+ New change',
 postUpd:'Post update',newUpd:'Write an update for the client',addPhotos:'Add photos',photosSel:'photos ready',uploading:'Uploading…',
 sendClient:'Send to client',coHint:'Drafts are hidden from the client. Once sent, the client can approve or decline it.',
 msHint:'Each payment status is worked out automatically from what the client has paid.',scheduleTotal:'Schedule total',
 reply:'Reply',
 projInfo:'Project details',clientName:'Client',clientPhone:'Client phone',clientEmail:'Client email',ptitle:'Project',address:'Address',status:'Status',taxp:'Tax % (materials)',
 clientLink:'Client private link',copy:'Copy',copied:'Copied',open:'Open',whatsapp:'Send on WhatsApp',linkHint:'Anyone with this link can see the project (not your costs). Send it only to the client.',
 duplicate:'Duplicate as template',dupOk:'Project duplicated',deleteP:'Delete project',deleteConfirm:'Type DELETE to erase this project and everything in it.',
 saved:'Saved',saving:'Saving…',removed:'Removed',undo:'Undo',category:'Category',unit:'Unit',datePaid:'Purchase date',
 sampleNote:'Sample project: change it or delete it.',kind:'Type',copySuffix:'(copy)',matPriv:'The client only sees how many materials are bought, not the list or the cost.',noCat:'No category',clientTab:'Client and project',editClient:'Edit client details',npStep1:'Client',npStep2:'Project',npStep3:'Details',fullName:'Full name',phone1:'Phone',phone2:'Other phone (optional)',projAddress:'Job site address',service:'Type of work',details:'Project details',detailsHint:'What the client wants, measurements, materials, colors, access times. The client sees this text on their page and it appears in the contract.',detailsPh:'E.g. 20 x 16 ft composite deck with steps to the yard, gray color. Access through the right side gate.',required:'Required',errName:'Type the client\'s full name.',errPhone:'Type a 10 digit phone number.',errEmail:'Type a valid email, like name@gmail.com.',errTitle:'Type a name for the project.',titleAuto:'If left empty, we use the type of work and the client name.',clientCard:'Client details',clientCardSub:'To call, text and email them, and for the contract.',projCard:'Project details',call:'Call',textMsg:'Text',mail:'Email',edit:'Edit',aboutProject:'About your project',fixedField:'Not saved: check the value.',optional:'optional',svc_basement:'Basement finishing',svc_roof:'Roofing',svc_deck:'Deck and pergola',svc_kitchen:'Outdoor kitchen',svc_remodel:'Interior remodel',svc_framing:'Framing and addition',svc_other:'Other',shareT:'Share with the client',shareS:'With this link the client sees their progress, estimate, payments, updates and documents. Photos and the materials list stay only with you.',sms:'Text message',noPhone:'Add the client phone in Client and project to send it directly.',shareMsg:'Hi {n}, here you can follow your project with Sonec: ',upSigned:'Upload signed PDF',dlSigned:'Download signed',dlOriginal:'Download original',upDoc:'Upload a document (PDF)',upDocHint:'For a contract or estimate signed on paper or in DocuSign. It is kept here and the client can download it.',upKind:'Document type',signedFile:'Signed PDF saved',uploadedDoc:'Uploaded document',pdfOnly:'Upload a PDF file of 20 MB at most.',savedSigned:'Signed PDF saved. The client can download it now.',share:'Commission',shareOf:'of the contract before tax',sharePct:'Partner commission %',shareHint:'Percent of the final contract before tax (materials + labor + approved changes). It is earned as the client pays.',shareEarned:'Commission earned',shareEarnedSub:'based on what the client has paid',sharePending:'Commission still to collect',profitAfter:'Profit after commission',shareByProject:'Commission by project',docs:'Documents',docsSub:'Estimate, contract and project completion as PDF.',contractData:'Company details for contracts',contractDataSub:'Utah requires the legal name, DOPL license number and address in every contract with a homeowner.',legalName:'Company legal name',licenseNo:'DOPL license number',bizAddress:'Company address',warranty:'Warranty (contract text)',warrantyHint:'E.g. We warranty our workmanship for 1 year from completion. If left empty, the contract leaves a line to fill in.',extraTerms:'Additional terms (optional)',docLang:'Document language',dlEstimate:'Download estimate (PDF)',mkContract:'Create contract',mkCompletion:'Create completion document',doc_estimate:'Estimate',doc_contract:'Contract',doc_completion:'Completion and final statement',ds_draft:'Draft',ds_sent:'Sent to client',ds_signed:'Signed',ds_void:'Void',signedBy:'Signed by',signedOn:'Signed on',download:'Download PDF',legalNote:'The contract is a general template, not legal advice. Have a Utah attorney review it before use, including the lien protection notice (Utah Admin. Code R156-38a-108).',missingFor:'Missing for the contract',contractBanner:'The estimate was accepted. Create the contract to send it for signature.',goDocs:'Go to documents',docMade:'Document created and downloaded',noContractYet:'No contract yet: the completion document will use the current estimate as the original amount.',docsClient:'Your project documents.',docsHint:'The client sees the document on their page once you mark it Sent or Signed.',newProjectT:'New project',ptitleEx:'E.g. Deck and pergola, López family',create:'Create project',cancel:'Cancel',noneInStatus:'No projects with this status.',leads:'Estimate requests',leadsSub:'They come from the website form.',lead_new:'New',lead_contacted:'Contacted',lead_won:'Project created',leadToProject:'Create project',archive:'Archive',installT:'Put it on your Home Screen',installS:'In Safari tap Share, then "Add to Home Screen". It will open like an app.',hide:'Hide',delete:'Delete',close:'Close',f_description:'Description',f_qty:'Quantity',f_price:'Price',f_amount:'Amount',f_label:'Scheduled payment',f_title:'Title',f_category:'Category',f_name:'Material',f_unit:'Unit',f_body:'Update text',f_vendor:'Store',f_note:'Note',f_spent_on:'Date',f_paid_on:'Date',f_due_date:'Date',f_purchased_on:'Purchase date',f_kind:'Type',f_status:'Status',f_budget_id:'Category',f_details:'Details',f_done:'Done',f_purchased:'Purchased',f_tax_rate:'Tax',f_client_name:'Full name',f_client_phone:'Phone',f_client_phone2:'Other phone',f_client_email:'Email',f_address:'Job site address',f_details:'Project details',f_service:'Type of work',f_start_date:'Start',f_end_date:'Estimated completion',f_share_pct:'Commission %',rotate:'Create a new link',rotateHint:'If the link reached someone else, create a new one. The old one stops working.',rotated:'New link created. Send it to the client.',tooMany:'You sent many messages in a row. Try again in a few minutes.',saveFail:'Could not save. Check your connection and try again.'
}};
Object.assign(T.es, { invoiceBtn: 'Factura', receiptBtn: 'Recibo', invoiceHint: 'Factura: PDF para cobrar una etapa del calendario. Recibo: PDF para entregar cuando el cliente paga. Ambos muestran el saldo del proyecto.',
  revT: 'Pide una reseña en Google', revS: 'El proyecto está terminado. Mándale al cliente el enlace para que deje su reseña: las reseñas son lo que más sube a Sonec en Google.',
  revNoLink: 'Para pedir reseñas, pega aquí el enlace de reseñas de tu Perfil de Empresa de Google. Solo se hace una vez.',
  revUrl: 'Enlace de reseñas de Google', revUrlHint: 'Lo encuentras en tu Perfil de Empresa de Google: "Pedir reseñas" y copiar enlace.', revUrlErr: 'Pega el enlace completo, empieza con https://',
  revCopy: 'Copiar enlace', revMsg: 'Hola {n}, gracias por confiar en Grupo Sonec. Si quedaste contento con el trabajo, nos ayudaría mucho una reseña en Google. Toma un minuto: ',
  revSubj: 'Gracias de parte de Grupo Sonec', revClientT: '¿Te gustó el trabajo?', revClientS: 'Una reseña en Google nos ayuda mucho a que más familias nos encuentren.', revClientBtn: 'Dejar una reseña',
  notifyEmail: 'Correo para avisos de solicitudes', notifyHint: 'Cuando alguien pide un estimado en el sitio, llega un correo a esta dirección.', f_review_url: 'Enlace de reseñas', f_notify_email: 'Correo para avisos' });
Object.assign(T.en, { invoiceBtn: 'Invoice', receiptBtn: 'Receipt', invoiceHint: 'Invoice: PDF to bill a stage of the schedule. Receipt: PDF to hand over when the client pays. Both show the project balance.',
  revT: 'Ask for a Google review', revS: 'The project is finished. Send the client the link to leave a review: reviews are what moves Sonec up on Google the most.',
  revNoLink: 'To ask for reviews, paste the review link from your Google Business Profile here. You only do this once.',
  revUrl: 'Google review link', revUrlHint: 'Find it in your Google Business Profile: "Ask for reviews" and copy the link.', revUrlErr: 'Paste the full link, it starts with https://',
  revCopy: 'Copy link', revMsg: 'Hi {n}, thank you for trusting Grupo Sonec. If you are happy with the work, a Google review would help us a lot. It takes a minute: ',
  revSubj: 'Thank you from Grupo Sonec', revClientT: 'Did you like the work?', revClientS: 'A Google review helps more families find us.', revClientBtn: 'Leave a review',
  notifyEmail: 'Email for request alerts', notifyHint: 'When someone asks for an estimate on the website, an email goes to this address.', f_review_url: 'Review link', f_notify_email: 'Alert email' });
let L = 'es';
try { L = localStorage.getItem('sonec-lang') || ((navigator.language || 'es').startsWith('es') ? 'es' : 'en'); } catch (_) {}
const S = window.SONEC = {
  T,
  get L() { return L; },
  setLang(x) { L = x; try { localStorage.setItem('sonec-lang', x); } catch (_) {} document.documentElement.lang = x; },
  t: k => T[L][k] || T.es[k] || k,
  esc: v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  money: n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(+n || 0),
  today() { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); },
  fdate(d) { if (!d) return ''; const x = new Date(String(d).length <= 10 ? d + 'T12:00' : d); return isNaN(x) ? d : x.toLocaleDateString(L === 'es' ? 'es-MX' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }); },
  uid: () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2))
};
const t = S.t;

/* phones: keep digits, show (801) 555-0134 for US numbers */
S.fmtPhone = v => { const d = String(v || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''); return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : String(v || '').trim(); };
S.phoneOk = v => /^1?\d{10}$/.test(String(v || '').replace(/\D/g, ''));
S.emailOk = v => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(v || '').trim());
S.intl = v => { const d = String(v || '').replace(/\D/g, ''); return d.length === 10 ? '1' + d : d; };
S.SERVICES = ['basement', 'roof', 'deck', 'kitchen', 'remodel', 'framing', 'other'];
S.MARK = (c = '') => `<svg class="mk ${c}" viewBox="-80 -80 160 160" aria-hidden="true"><defs><linearGradient id="cu${c}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3a26a"/><stop offset=".45" stop-color="#d06a2f"/><stop offset="1" stop-color="#8e3f17"/></linearGradient><linearGradient id="ag${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#b9bec5"/><stop offset=".55" stop-color="#8d939b"/><stop offset="1" stop-color="#e3e6ea"/></linearGradient></defs><path class="hex" d="M-60.6,30 V-35 L0,-70 L60.6,-35 V35 L0,70" fill="none" stroke="url(#ag${c})" stroke-width="12"/><path class="ess" d="M33,-30 H-18 L-30,-18 V-8 L-18,4 H18 L30,16 V26 L18,38 H-33" fill="none" stroke="url(#cu${c})" stroke-width="15"/><path class="tri" d="M-62,70 L-42,42 L-22,70 Z" fill="url(#ag${c})"/></svg>`;
S.WORD = (c = '') => `<svg class="wm" viewBox="-6 -22 340 92" aria-label="Grupo Sonec Remodelación"><defs><linearGradient id="wag${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#b9bec5"/><stop offset=".55" stop-color="#8d939b"/><stop offset="1" stop-color="#e3e6ea"/></linearGradient><linearGradient id="wcu${c}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3a26a"/><stop offset="1" stop-color="#a8501d"/></linearGradient><linearGradient id="gl${c}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="wc${c}"><rect x="-6" y="0" width="340" height="42"/></clipPath></defs><text x="164" y="-8" fill="#9aa0a7" font-family="Montserrat" font-weight="700" font-size="11" letter-spacing="8" text-anchor="middle">GRUPO</text><g fill="none" stroke="url(#wag${c})" stroke-width="8"><path d="M60,4 H12 L4,12 V14 L10,20 H54 L60,26 V28 L52,36 H4"/><path transform="translate(66,0)" d="M12,4 H52 L60,12 V28 L52,36 H12 L4,28 V12 Z" stroke="url(#wcu${c})"/><path transform="translate(132,0)" d="M4,40 V5 L60,35 V0"/><path transform="translate(198,0)" d="M60,4 H4 V36 H60 M4,20 H50"/><path transform="translate(264,0)" d="M60,4 H12 L4,12 V28 L12,36 H60"/></g><g clip-path="url(#wc${c})"><rect class="sh" x="-6" y="0" width="340" height="42" fill="url(#gl${c})" transform="translate(-400)"/></g><text x="164" y="64" fill="#d9874f" font-family="Montserrat" font-weight="700" font-size="13" letter-spacing="5" text-anchor="middle">REMODELACIÓN</text></svg>`;
S.langSeg = () => `<div class="seg" role="group" aria-label="Language"><button data-lang="es" aria-pressed="${L === 'es'}">ES</button><button data-lang="en" aria-pressed="${L === 'en'}">EN</button></div>`;
S.header = (extra = '', badge = '') => `<header class="top"><div class="wrap"><div class="brand">${S.MARK('h')}<div><b>SONEC</b>${badge}<small>${L === 'es' ? 'Remodelación' : 'Remodeling'}</small></div></div>${extra}${S.langSeg()}</div></header>`;

S.splash = function () {
  const d = document.createElement('div'); d.id = 'splash'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Sonec');
  d.innerHTML = `<button class="skip">${t('skip')}</button><div>${S.MARK('s')}<div>${S.WORD('s')}</div><h2>${t('thanks')}</h2><p>${t('dream')}</p><button class="primary enter">${t('enter')}</button></div>`;
  document.body.appendChild(d);
  d.setAttribute('aria-modal', 'true');
  const close = () => { removeEventListener('keydown', key); d.classList.add('out'); setTimeout(() => d.remove(), 700); document.querySelector('main, .tabs button, h1')?.focus?.(); };
  const key = e => { if (e.key === 'Escape') close(); };
  addEventListener('keydown', key);
  d.querySelector('.skip').onclick = close; d.querySelector('.enter').onclick = close; d.querySelector('.skip').focus();
};

/* totals: approved change orders join the estimate, tax only on materials */
S.calc = function (b) {
  const lt = i => (+i.qty || 0) * (+i.price || 0), p = b.project;
  const ok = (b.change_orders || []).filter(c => c.status === 'approved');
  const subM = b.items.filter(i => i.kind !== 'lab').reduce((a, i) => a + lt(i), 0) + ok.filter(c => c.kind !== 'lab').reduce((a, c) => a + (+c.amount || 0), 0);
  const subL = b.items.filter(i => i.kind === 'lab').reduce((a, i) => a + lt(i), 0) + ok.filter(c => c.kind === 'lab').reduce((a, c) => a + (+c.amount || 0), 0);
  const sub = subM + subL, tax = subM * (+p.tax_rate || 0) / 100, tot = sub + tax;
  const paid = b.payments.reduce((a, x) => a + (+x.amount || 0), 0);
  const sd = b.steps.filter(s => s.done).length, mb = b.materials.filter(m => m.purchased).length;
  const r = { lt, subM, subL, sub, tax, tot, paid, bal: tot - paid, sd, mb, pct: b.steps.length ? Math.round(sd / b.steps.length * 100) : 0, coOk: ok };
  if (b.budget) {
    r.bud = b.budget.reduce((a, x) => a + (+x.amount || 0), 0);
    r.spent = (b.expenses || []).reduce((a, x) => a + (+x.amount || 0), 0);
    r.left = r.bud - r.spent; r.profit = sub - r.spent;
    r.byCat = id => (b.expenses || []).filter(e => e.budget_id === id).reduce((a, e) => a + (+e.amount || 0), 0);
    r.noCat = r.byCat(null) + (b.expenses || []).filter(e => e.budget_id === undefined).reduce((a, e) => a + (+e.amount || 0), 0);
  }
  let cum = 0, nextSet = false;
  r.ms = (b.milestones || []).slice().sort((a, b) => (a.sort || 0) - (b.sort || 0)).map(m => {
    const before = cum; cum += +m.amount || 0;
    // lo pagado se aplica en orden: cada etapa queda pagada, parcial, siguiente o pendiente
    const covered = Math.max(0, Math.min(+m.amount || 0, paid - before)), left = Math.max(0, (+m.amount || 0) - covered);
    let st = 'later'; if (paid >= cum - 0.005) st = 'paid'; else if (!nextSet) { st = covered > 0.004 ? 'partial' : 'next'; nextSet = true; }
    return { ...m, st, covered, left, pays: (b.payments || []).filter(x => x.milestone_id === m.id) };
  });
  r.msTotal = cum;
  return r;
};

/* Smooth screen changes (crossfade) and one element that travels between screens (shared element).
   Falls back to an instant change when the browser has no View Transitions or the user prefers less motion. */
S.vt = function (fn, toSel, fromEl) {
  const ok = document.startViewTransition && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (!ok) return fn();
  if (fromEl) fromEl.style.viewTransitionName = 'hero-title';
  let to = null;
  const tr = document.startViewTransition(() => {
    if (fromEl) fromEl.style.viewTransitionName = '';
    fn();
    to = toSel ? document.querySelector(toSel) : null;
    if (to) to.style.viewTransitionName = 'hero-title';
  });
  tr.finished.finally(() => { if (to) to.style.viewTransitionName = ''; });
};
S.toast = function (msg, undo) {
  document.querySelector('.toast')?.remove();
  const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status');
  d.innerHTML = `<span>${S.esc(msg)}</span>${undo ? `<button>${t('undo')}</button>` : ''}`;
  document.body.appendChild(d);
  if (undo) d.querySelector('button').onclick = () => { d.remove(); undo(); };
  clearTimeout(S._tt); S._tt = setTimeout(() => d.remove(), 5000);
};

/* a field with an error shakes once so the eye goes straight to it (off with reduced motion) */
S.shake = function (n) {
  if (!n || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake');
  n.addEventListener('animationend', () => n.classList.remove('shake'), { once: true });
};
/* a money figure that counts from one value to another in about 450 ms */
S.countTo = function (el, from, to, fmt, ms = 450) {
  if (!el) return;
  if (from === to || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = now => { if (!el.isConnected) return; const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
  el.textContent = fmt(from); requestAnimationFrame(step);
};

/* shrink phone photos before uploading */
S.compress = function (file, max = 1600, q = .82) {
  return new Promise((res) => {
    if (!/^image\//.test(file.type) || /gif|svg/.test(file.type)) return res(file);
    const img = new Image(), u = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      c.toBlob(b => res(b || file), 'image/jpeg', q);
    };
    img.onerror = () => { URL.revokeObjectURL(u); res(file); };
    img.src = u;
  });
};

/* skeleton shown while data loads: grey blocks with a soft shimmer, text kept for screen readers */
S.skeleton = (rows = 3) => `<div class="wrap skel-wrap" aria-busy="true"><span class="sr" role="status">${t('loading')}</span><div class="skel skel-title"></div>${Array.from({ length: rows }, () => '<div class="skel skel-card"><div class="skel-line w60"></div><div class="skel-line w90"></div><div class="skel-line w40"></div></div>').join('')}</div>`;
S.photos = (paths) => paths && paths.length ? `<div class="photos">${paths.map(p => { const u = API.photoUrl(p); return `<button class="ph" data-photo="${S.esc(u)}" aria-label="${t('open')}"><img src="${S.esc(u)}" alt="" loading="lazy"></button>`; }).join('')}</div>` : '';
S.lightbox = function (url) {
  const d = document.createElement('div'); d.className = 'lb'; d.setAttribute('role', 'dialog');
  const back = document.activeElement;
  d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', t('updates'));
  d.innerHTML = `<img src="${S.esc(url)}" alt=""><button class="ghost" aria-label="${t('close')}">✕</button>`;
  const close = () => { d.remove(); removeEventListener('keydown', key); back && back.focus && back.focus(); };
  const key = e => { if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); if (e.key === 'Escape') close(); } };
  d.onclick = close; addEventListener('keydown', key); document.body.appendChild(d); d.querySelector('button').focus();
};

/* printable estimate (browser print dialog saves it as PDF) */
S.printEstimate = function (b, contact) {
  const c = S.calc(b), p = b.project, e = S.esc, m = S.money;
  const rows = k => b.items.filter(i => (i.kind === 'lab') === (k === 'lab')).map(i => `<tr><td>${e(i.description)}</td><td class="n">${e(i.qty)}</td><td class="n">${m(i.price)}</td><td class="n">${m(c.lt(i))}</td></tr>`).join('');
  const k = contact || {};
  const html = `<div class="pv-head">${S.MARK('p')}<div>${S.WORD('p')}</div><div class="pv-co"><b>${e(k.company || 'Grupo Sonec')}</b><br>${e(k.name || k.contact_name || '')}<br>${e(k.phone || '')}<br>${e(k.email || '')}</div></div>
  <h1>${t('estNo')}: ${e(p.title)}</h1><p>${t('prepared')}: <b>${e(p.client_name)}</b><br>${e(p.address)}<br>${t('date')}: ${S.fdate(S.today())}</p>
  <h2>${t('materials')}</h2><table><thead><tr><th>${t('desc')}</th><th class="n">${t('qty')}</th><th class="n">${t('price')}</th><th class="n">${t('amount')}</th></tr></thead><tbody>${rows('mat') || `<tr><td colspan="4">${t('none')}</td></tr>`}</tbody></table>
  <h2>${t('labor')}</h2><table><thead><tr><th>${t('desc')}</th><th class="n">${t('qty')}</th><th class="n">${t('price')}</th><th class="n">${t('amount')}</th></tr></thead><tbody>${rows('lab') || `<tr><td colspan="4">${t('none')}</td></tr>`}</tbody></table>
  ${c.coOk.length ? `<h2>${t('changes')}</h2><table><tbody>${c.coOk.map(x => `<tr><td>${e(x.title)} (${x.kind === 'lab' ? t('labor') : t('materials')})</td><td class="n">${m(x.amount)}</td></tr>`).join('')}</tbody></table>` : ''}
  <table class="tots"><tr><td>${t('materials')}</td><td class="n">${m(c.subM)}</td></tr><tr><td>${t('labor')}</td><td class="n">${m(c.subL)}</td></tr><tr><td>${t('taxMat')} (${e(p.tax_rate)}%)</td><td class="n">${m(c.tax)}</td></tr><tr class="g"><td>${t('total')}</td><td class="n">${m(c.tot)}</td></tr><tr><td>${t('paidSoFar')}</td><td class="n">${m(c.paid)}</td></tr><tr class="g"><td>${t('remaining')}</td><td class="n">${m(c.bal)}</td></tr></table>
  ${c.ms.length ? `<h2>${t('schedule')}</h2><table><tbody>${c.ms.map(x => `<tr><td>${e(x.label)}</td><td>${t('ms_' + x.st)}</td><td class="n">${m(x.amount)}</td></tr>`).join('')}</tbody></table>` : ''}
  <div class="sig"><div>${t('signClient')}</div><div>${t('signContractor')}</div></div>`;
  let pv = document.getElementById('pv'); if (!pv) { pv = document.createElement('div'); pv.id = 'pv'; document.body.appendChild(pv); }
  pv.innerHTML = html; document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); removeEventListener('afterprint', done); };
  addEventListener('afterprint', done);
  setTimeout(() => { try { print(); } catch (_) { done(); } }, 60);
};
})();

Object.assign(SONEC.T.es, { visitBtn: 'Agendar visita', visitChange: 'Cambiar visita', visitWhen: 'Día y hora de la visita', visitNote: 'Nota', visitNotePh: 'Ej. Traer muestras de piso', visitSave: 'Guardar visita', visitDel: 'Quitar visita', visitOn: 'Visita:', visitCal: 'Agregar a Google Calendar', visitTell: 'Avisar al cliente', visitSaved: 'Visita guardada. Agrégala a tu calendario y avísale al cliente.', visitRemoved: 'Visita quitada', staleMsg: 'Lleva {d} días sin respuesta.', followBtn: 'Mandar seguimiento', followDone: 'Seguimiento marcado. Te volvemos a recordar en 3 días si no contesta.',
  signT: 'Firmar', signHint: 'Escribe tu nombre completo y firma con el dedo o el mouse.', signName: 'Nombre completo', signHere: 'Firma aquí', signClear: 'Borrar firma', signConsent: 'Acepto firmar este documento de forma electrónica y que mi firma electrónica vale igual que una firma en papel.', signBtn: 'Firmar documento', signApprove: 'Firmar y aprobar', signNeed: 'Dibuja tu firma en el recuadro.', consentNeed: 'Marca la casilla para aceptar la firma electrónica.', signedOk: 'Documento firmado. Gracias.', signedAt: 'Firmado electrónicamente', readFirst: 'Descarga y revisa el documento antes de firmar.' });
Object.assign(SONEC.T.en, { visitBtn: 'Schedule visit', visitChange: 'Change visit', visitWhen: 'Visit day and time', visitNote: 'Note', visitNotePh: 'E.g. Bring flooring samples', visitSave: 'Save visit', visitDel: 'Remove visit', visitOn: 'Visit:', visitCal: 'Add to Google Calendar', visitTell: 'Tell the client', visitSaved: 'Visit saved. Add it to your calendar and let the client know.', visitRemoved: 'Visit removed', staleMsg: 'No reply for {d} days.', followBtn: 'Send follow-up', followDone: 'Follow-up marked. We will remind you again in 3 days if they do not reply.',
  signT: 'Sign', signHint: 'Type your full name and sign with your finger or mouse.', signName: 'Full name', signHere: 'Sign here', signClear: 'Clear signature', signConsent: 'I agree to sign this document electronically and that my electronic signature is as valid as a signature on paper.', signBtn: 'Sign document', signApprove: 'Sign and approve', signNeed: 'Draw your signature in the box.', consentNeed: 'Check the box to accept the electronic signature.', signedOk: 'Document signed. Thank you.', signedAt: 'Signed electronically', readFirst: 'Download and review the document before signing.' });
/* signature pad: finger, pen or mouse on a canvas; returns a small PNG */
SONEC.sigPad = function (cv) {
  const ctx = cv.getContext('2d'), r = window.devicePixelRatio || 1;
  const fit = () => { const w = cv.clientWidth, h = cv.clientHeight; cv.width = w * r; cv.height = h * r; ctx.setTransform(r, 0, 0, r, 0, 0); ctx.lineWidth = 2.4; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = '#17171a'; };
  fit();
  let drawing = false, last = null, ink = 0;
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); drawing = true; last = pos(e); ctx.beginPath(); ctx.arc(last[0], last[1], 1.1, 0, 7); ctx.fill(); });
  cv.addEventListener('pointermove', e => { if (!drawing) return; e.preventDefault(); const p = pos(e); ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ink += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; });
  const end = () => { drawing = false; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  return {
    empty: () => ink < 25,
    clear() { ctx.clearRect(0, 0, cv.width, cv.height); ink = 0; },
    data() { const o = document.createElement('canvas'); o.width = 600; o.height = Math.round(600 * cv.height / cv.width); const c = o.getContext('2d'); c.drawImage(cv, 0, 0, o.width, o.height); return o.toDataURL('image/png'); }
  };
};
Object.assign(SONEC.T.es, { lead_quoted: 'Cotizado', lead_lost: 'Perdido', lMarkQuoted: 'Marcar como cotizado', lMarkLost: 'Se perdió', lOpenQuoted: 'Cotizado abierto', lQuote: 'Monto cotizado', lNotes: 'Notas', lQuoteNotes: 'Monto y notas', lNotesPh: 'Lo que hablaron, medidas, cuándo volver a llamar' });
Object.assign(SONEC.T.en, { lead_quoted: 'Quoted', lead_lost: 'Lost', lMarkQuoted: 'Mark as quoted', lMarkLost: 'Lost it', lOpenQuoted: 'Open quotes', lQuote: 'Quoted amount', lNotes: 'Notes', lQuoteNotes: 'Amount and notes', lNotesPh: 'What you talked about, measurements, when to call back' });
/* Mi negocio, impuestos y lectura de recibos */
Object.assign(SONEC.T.es, { bizBtn: 'Mi negocio', bizT: 'Mi negocio', bizPeriod: 'Periodo', bizThisMonth: 'Este mes', bizLastMonth: 'Mes pasado', bizThisYear: 'Este año', bizAll: 'Todo', bizNet: 'Neto (cobrado menos gastado)', bizAllProjects: 'de todos los proyectos', bizExpProfit: 'Ganancia esperada', bizActive: 'proyectos activos', bizAttention: 'Necesita tu atención', bizAllGood: 'Todo en orden. Nada pendiente por ahora.', bizMonths: 'Últimos 6 meses', bizChart: 'Cobrado contra gastado por mes', bizNetUnder: 'El número de abajo es el neto del mes', bizNext: 'Próximos cobros', bizNextSub: 'El siguiente pago programado de cada proyecto activo.', bizBySvc: 'Ganancia por tipo de trabajo', bizBySvcSub: 'Contrato sin impuesto menos lo gastado, por tipo de trabajo.', bizJob: 'proyecto', bizJobs: 'proyectos', bizMargin: 'de margen', bizBalance: 'Saldo pendiente', bizTotal: 'Total', bizOverBud: '{n}: se pasó del presupuesto por {x}', bizCashNeg: '{n}: llevas {x} gastados más de lo que te han pagado', bizDoneOwed: '{n}: terminado, pero falta cobrar {x}', bizUnsigned: '{n}: el {d} lleva más de 5 días sin firmar', bizCoPend: '{n}: {x} cambio(s) esperando al cliente', bizUnread: '{n}: {x} mensaje(s) del cliente sin leer', bizNoRcpt: '{n}: {x} gasto(s) de $50 o más sin foto del recibo', bizStale: '{x} cliente(s) nuevo(s) sin respuesta hace 3 días o más', bizWholeYear: 'Todo {y}',
  taxT: 'Gastos para impuestos', taxSub: 'Para tu contador: todos los gastos y cobros del periodo, con sus recibos.', taxExpenses: 'Gastos', taxIncome: 'Cobrado', taxNoRc: 'Gastos sin foto del recibo', taxPdf: 'Resumen en PDF', taxCsv: 'Excel (CSV)', taxZip: 'Fotos de recibos (ZIP)', taxHint: 'El Excel trae cada gasto y cada cobro. El ZIP trae las fotos con el mismo número que en el PDF. Tu contador decide qué se deduce.', taxType: 'Tipo', taxExpense: 'Gasto', taxPayment: 'Cobro', taxNoReceipts: 'No hay fotos de recibos en este periodo.', taxZipping: 'Preparando recibos {x} de {y}...', taxZipMiss: 'No se pudieron bajar {x} recibo(s).', taxMade: 'hecho el', taxSummary: 'Resumen', taxByCat: 'Gastos por categoría', taxByMonth: 'Gastos por mes', taxDetail: 'Detalle de gastos', taxPdfNote: 'Hecho con la app de Sonec a partir de lo registrado. Las categorías son las del presupuesto de cada proyecto. No es una declaración de impuestos: revísalo con tu contador.',
  rcHint: 'Toma foto del recibo y llenamos la tienda, el total y la fecha por ti.', rcPdf: 'PDF guardado. Escribe los datos a mano.', rcLoading: 'Preparando el lector (solo la primera vez)...', rcReading: 'Leyendo el recibo...', rcDone: 'Listo: llenamos {x}. Revísalo antes de guardar.', rcNone: 'No pudimos leer el recibo. Escribe los datos a mano.' });
Object.assign(SONEC.T.en, { bizBtn: 'My business', bizT: 'My business', bizPeriod: 'Period', bizThisMonth: 'This month', bizLastMonth: 'Last month', bizThisYear: 'This year', bizAll: 'All time', bizNet: 'Net (collected minus spent)', bizAllProjects: 'across all projects', bizExpProfit: 'Expected profit', bizActive: 'active projects', bizAttention: 'Needs your attention', bizAllGood: 'All good. Nothing pending right now.', bizMonths: 'Last 6 months', bizChart: 'Collected versus spent by month', bizNetUnder: 'The number below is the month net', bizNext: 'Upcoming payments', bizNextSub: 'The next scheduled payment of each active project.', bizBySvc: 'Profit by type of work', bizBySvcSub: 'Contract before tax minus what was spent, by type of work.', bizJob: 'project', bizJobs: 'projects', bizMargin: 'margin', bizBalance: 'Balance due', bizTotal: 'Total', bizOverBud: '{n}: over budget by {x}', bizCashNeg: '{n}: you have spent {x} more than you have been paid', bizDoneOwed: '{n}: finished, but {x} still to collect', bizUnsigned: '{n}: the {d} has waited more than 5 days for a signature', bizCoPend: '{n}: {x} change(s) waiting on the client', bizUnread: '{n}: {x} unread client message(s)', bizNoRcpt: '{n}: {x} expense(s) of $50 or more without a receipt photo', bizStale: '{x} new client(s) with no reply for 3 days or more', bizWholeYear: 'All of {y}',
  taxT: 'Expenses for taxes', taxSub: 'For your accountant: every expense and payment in the period, with receipts.', taxExpenses: 'Expenses', taxIncome: 'Collected', taxNoRc: 'Expenses without a receipt photo', taxPdf: 'PDF summary', taxCsv: 'Excel (CSV)', taxZip: 'Receipt photos (ZIP)', taxHint: 'The Excel file lists every expense and payment. The ZIP has the photos numbered as in the PDF. Your accountant decides what is deductible.', taxType: 'Type', taxExpense: 'Expense', taxPayment: 'Payment', taxNoReceipts: 'No receipt photos in this period.', taxZipping: 'Preparing receipts {x} of {y}...', taxZipMiss: 'Could not download {x} receipt(s).', taxMade: 'made on', taxSummary: 'Summary', taxByCat: 'Expenses by category', taxByMonth: 'Expenses by month', taxDetail: 'Expense detail', taxPdfNote: 'Made with the Sonec app from what was recorded. Categories are each project budget categories. This is not a tax return: review it with your accountant.',
  rcHint: 'Take a photo of the receipt and we fill in the store, total and date for you.', rcPdf: 'PDF saved. Type the details by hand.', rcLoading: 'Getting the reader ready (first time only)...', rcReading: 'Reading the receipt...', rcDone: 'Done: we filled in {x}. Check it before saving.', rcNone: 'We could not read the receipt. Type the details by hand.' });
Object.assign(SONEC.T.es, { privT: 'Privacidad', privUsage: 'Compartir datos de uso para mejorar la app', privUsageS: 'Solo qué botones y pantallas se usan, nunca nombres, teléfonos, montos ni mensajes. Puedes apagarlo cuando quieras.', refreshing: 'Actualizando...', offline: 'Sin señal. Estás viendo la copia del {t}; los cambios no se guardan hasta que vuelva la señal.', offlineSave: 'Sin señal: no se guardó. Inténtalo cuando vuelva la señal.', backOnline: 'Volvió la señal. Datos al día.', pushT: 'Recibe avisos en tu celular', pushS: 'Te avisamos al momento cuando llega un cliente nuevo, te escribe un cliente, firma un documento o aprueba un cambio, y cada lunes con tu resumen.', pushOn: 'Activar avisos', pushNo: 'Este teléfono no puede recibir avisos. En iPhone primero agrega la app a la pantalla de inicio.', pushDone: 'Listo. Te llegarán los avisos a este teléfono.', pushDenied: 'Los avisos están bloqueados. Actívalos en los ajustes del navegador para esta página.', installApp: 'Instalar la app' });
Object.assign(SONEC.T.en, { privT: 'Privacy', privUsage: 'Share usage data to improve the app', privUsageS: 'Only which buttons and screens are used, never names, phone numbers, amounts or messages. You can turn it off anytime.', refreshing: 'Updating...', offline: 'No signal. You are seeing the copy from {t}; changes are not saved until the signal returns.', offlineSave: 'No signal: not saved. Try again when the signal returns.', backOnline: 'Signal is back. Data is up to date.', pushT: 'Get alerts on your phone', pushS: 'We let you know right away when a new client comes in, a client writes to you, signs a document or approves a change, and every Monday with your summary.', pushOn: 'Turn on alerts', pushNo: 'This phone cannot receive alerts. On iPhone, add the app to the Home Screen first.', pushDone: 'Done. Alerts will arrive on this phone.', pushDenied: 'Alerts are blocked. Turn them on in the browser settings for this page.', installApp: 'Install the app' });
Object.assign(SONEC.T.es, { navMain: 'Menú principal', navLeads: 'Clientes', navLeadsT: 'Clientes nuevos', navSettings: 'Ajustes', hLeadsT: 'Clientes que esperan respuesta', hNew: '{x} nuevos', hStale: '{x} sin respuesta', hVisits: '{x} visitas esta semana', noLeadsT: 'Todo al día', noLeadsS: 'Cuando alguien pida un estimado en la página web, aparece aquí y te avisamos.', setPhone: 'Tu celular', pushIsOn: 'Los avisos están activados en este teléfono.', setMore: 'Más' });
Object.assign(SONEC.T.en, { navMain: 'Main menu', navLeads: 'Leads', navLeadsT: 'New leads', navSettings: 'Settings', hLeadsT: 'Leads waiting for an answer', hNew: '{x} new', hStale: '{x} with no reply', hVisits: '{x} visits this week', noLeadsT: 'All caught up', noLeadsS: 'When someone asks for an estimate on the website, it shows up here and we let you know.', setPhone: 'Your phone', pushIsOn: 'Notifications are on for this phone.', setMore: 'More' });
Object.assign(SONEC.T.es, { hubAll: 'Todos mis proyectos', hubHello: 'Hola, {n}', hubT: 'Sus proyectos con Sonec', hubCount: '{n} proyectos', hubTotal: 'Total de los proyectos', hubNeeds: 'Necesita su respuesta', hubSign: 'Documento para firmar', hubProjects: 'Proyectos', hubAction: 'Requiere respuesta', hubNextPay: 'Próximo pago', hubPaidAll: 'Pagado', hubOpen: 'Ver proyecto', grpT: 'Mismo cliente', grpS: 'Une este proyecto con otro del mismo cliente. Con cualquiera de sus links, el cliente ve todos sus proyectos en una sola página.', grpNone: 'Solo este proyecto', grpWith: 'El cliente también ve: {x}', grpPick: 'Unir con…' });
Object.assign(SONEC.T.en, { hubAll: 'All my projects', hubHello: 'Hi, {n}', hubT: 'Your projects with Sonec', hubCount: '{n} projects', hubTotal: 'Total for all projects', hubNeeds: 'Needs your answer', hubSign: 'Document to sign', hubProjects: 'Projects', hubAction: 'Needs answer', hubNextPay: 'Next payment', hubPaidAll: 'Paid', hubOpen: 'View project', grpT: 'Same client', grpS: 'Link this project with another one for the same client. With any of their links, the client sees all their projects on one page.', grpNone: 'Only this project', grpWith: 'The client also sees: {x}', grpPick: 'Link with…' });
(function () {
const S = window.SONEC, t = k => S.t(k);
// Document path: what is done, what is waiting and what comes later, for admin and client.
S.docPath = function (b) {
  const docs = (b.documents || []).filter(x => x.status !== 'void'), c = S.calc(b);
  const signed = x => x.status === 'signed' || !!x.file || !!x.signature;
  const of = k => docs.filter(x => x.kind === k).sort((x, y) => String(y.created_at).localeCompare(String(x.created_at)));
  const pick = k => of(k).find(signed) || of(k).find(x => x.status === 'sent') || null;
  const st = ['estimate_sent','estimate_accepted','progress','done'].includes(b.project.status) ? b.project.status : 'progress';
  const step = (key, x, laterTxt) => x ? (signed(x) ? { key, state: 'done', doc: x, when: x.signed_on || x.signed_at } : { key, state: 'wait', doc: x }) : { key, state: 'later', when: laterTxt };
  const out = [{ key: 'pEst', state: 'done' }];
  out.push(step('pCon', pick('contract'), st === 'estimate_sent' ? 'pConLater' : 'pConNow'));
  const cos = (b.change_orders || []).filter(x => x.status !== 'draft');
  if (cos.length) { const pend = cos.filter(x => x.status === 'pending').length; out.push({ key: 'pCos', state: pend ? 'wait' : 'done', n: cos.length, pend }); }
  out.push(step('pDone', pick('completion'), 'pDoneLater'));
  out.push({ key: 'pPay', state: c.tot > 0 && c.paid >= c.tot - 0.5 ? 'done' : 'later', when: 'pPayLater' });
  return out;
};
S.docPathHtml = function (b, opts) {
  const o = opts || {}, L = S.docPath(b), ic = { done: '<path d="M5 12.5l4.2 4.2L19 7"/>', wait: '<circle cx="12" cy="12" r="3.2"/>', later: '' };
  const done = L.filter(x => x.state === 'done').length;
  return `<div class="card dpath"><div class="dp-head"><h2>${t('pT')}</h2><span class="dp-count">${done} / ${L.length}</span></div><p class="sub">${t(o.client ? 'pSubC' : 'pSubA')}</p><ol>${L.map(x => {
    const note = x.state === 'done' ? (x.key === 'pCos' ? t('pCosDone').replace('{n}', x.n) : x.when ? t('pDoneOn').replace('{d}', S.fdate(String(x.when).slice(0, 10))) : t('pDoneOk'))
      : x.state === 'wait' ? (x.key === 'pCos' ? t('pCosWait').replace('{n}', x.pend) : t(o.client ? 'pWaitC' : 'pWaitA')) : t(x.when);
    const act = x.doc && o.act ? o.act(x) : '';
    return `<li class="dp-${x.state}"><span class="dp-dot" aria-hidden="true"><svg viewBox="0 0 24 24">${ic[x.state]}</svg></span><div><b>${t(x.key)}</b><small>${note}</small>${act}</div></li>`; }).join('')}</ol></div>`;
};
})();
Object.assign(SONEC.T.es, { pT: 'Documentos del proyecto', pSubA: 'Lo que ya está completo y lo que falta. Cuando el cliente firme en DocuSign, sube el PDF firmado al contrato y queda como completado.', pSubC: 'Lo que ya está completo y lo que sigue en su proyecto.', pEst: 'Estimado', pCon: 'Contrato firmado', pCos: 'Órdenes de cambio', pDone: 'Acta de terminación firmada', pPay: 'Pago final', pDoneOn: 'Completado el {d}', pDoneOk: 'Completado', pWaitA: 'Enviado, esperando la firma del cliente', pWaitC: 'Listo para su firma', pConLater: 'Cuando se acepte el estimado', pConNow: 'Siguiente paso', pDoneLater: 'Al terminar la obra', pPayLater: 'Con la entrega del trabajo', pCosDone: '{n} aprobadas', pCosWait: '{n} esperando respuesta', pDocs: 'Documentos' });
Object.assign(SONEC.T.en, { pT: 'Project documents', pSubA: 'What is complete and what is still needed. When the client signs in DocuSign, upload the signed PDF to the contract and it shows as complete.', pSubC: 'What is complete and what comes next in your project.', pEst: 'Estimate', pCon: 'Signed contract', pCos: 'Change orders', pDone: 'Signed completion certificate', pPay: 'Final payment', pDoneOn: 'Completed {d}', pDoneOk: 'Completed', pWaitA: 'Sent, waiting for the client to sign', pWaitC: 'Ready for your signature', pConLater: 'Once the estimate is accepted', pConNow: 'Next step', pDoneLater: 'When the work is finished', pPayLater: 'At delivery of the work', pCosDone: '{n} approved', pCosWait: '{n} waiting for an answer', pDocs: 'Documents' });
Object.assign(SONEC.T.es, { upSignedPdf: 'Subir PDF firmado' });
Object.assign(SONEC.T.en, { upSignedPdf: 'Upload signed PDF' });
Object.assign(SONEC.T.es, { pDocuSign: 'Le enviamos este documento por DocuSign a su correo. Fírmelo desde ese correo y aquí aparecerá como completado.', pDocuSignA: 'Enviado por DocuSign. Cuando llegue el correo de "Completado", sube aquí el PDF firmado.' });
Object.assign(SONEC.T.en, { pDocuSign: 'We sent this document to your email through DocuSign. Sign it from that email and it will show here as complete.', pDocuSignA: 'Sent through DocuSign. When the "Completed" email arrives, upload the signed PDF here.' });
// DocuSign live tracker: steps read from documents.snapshot.ds (synced from DocuSign).
(function () {
const S = window.SONEC, t = k => S.t(k), esc = S.esc;
const when = d => { if (!d) return ''; const x = new Date(d); return isNaN(x) ? '' : x.toLocaleString(S.L === 'en' ? 'en-US' : 'es-MX', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); };
S.dsTrack = function (doc, o) {
  const ds = doc && doc.snapshot && doc.snapshot.ds; if (!ds) return '';
  const sg = ds.signers || [], con = sg.find(x => x.role === 'contractor') || {}, cli = sg.find(x => x.role === 'client') || {};
  const first = n => esc(String(n || '').split(' ')[0]);
  const L = [
    { txt: t('dsSent'), at: ds.sent_at },
    { txt: t('dsConSigned').replace('{n}', first(con.name) || 'Victor'), at: con.signed_at },
    { txt: t('dsSentTo').replace('{n}', first(cli.name)), at: cli.sent_at },
    { txt: t('dsOpened').replace('{n}', first(cli.name)), at: cli.delivered_at || cli.signed_at },
    { txt: t('dsCliSigned').replace('{n}', first(cli.name)), at: cli.signed_at },
    { txt: t('dsDone'), at: ds.completed_at }];
  const cur = L.findIndex(x => !x.at);
  const declined = ds.status === 'declined' || ds.status === 'voided';
  return `<div class="dstrack"><div class="dst-head"><span class="dst-logo">DocuSign</span>${ds.synced_at ? `<small>${t('dsSynced').replace('{d}', when(ds.synced_at))}</small>` : ''}</div>
  ${declined ? `<p class="dst-bad">${t(ds.status === 'declined' ? 'dsDeclined' : 'dsVoided')}</p>` : ''}
  <ol>${L.map((x, i) => `<li class="${x.at ? 'ok' : i === cur && !declined ? 'now' : ''}"><span aria-hidden="true"></span><b>${x.txt}</b>${x.at ? `<small>${when(x.at)}</small>` : i === cur && !declined ? `<small>${t('dsWaiting')}</small>` : ''}</li>`).join('')}</ol>
  ${o && o.client && !ds.completed_at && !declined ? `<p class="dst-help">${t('dsWhere').replace('{e}', esc(cli.email || '')).replace('{s}', esc(ds.subject || ''))}</p><button class="btn2 dp-btn" data-dsresend="${doc.id}">${t('dsResend')}</button>` : ''}
  ${o && !o.client && !ds.completed_at && !declined && cli.email ? `<p class="dst-help">${t('dsSentA').replace('{e}', esc(cli.email))}</p>` : ''}</div>`;
};
})();
Object.assign(SONEC.T.es, { dsSent: 'Enviado por DocuSign', dsConSigned: '{n} firmó', dsSentTo: 'Enviado a {n}', dsOpened: '{n} lo abrió', dsCliSigned: '{n} firmó', dsDone: 'Completado', dsWaiting: 'En espera', dsSynced: 'Actualizado {d}', dsDeclined: 'El cliente rechazó el documento en DocuSign.', dsVoided: 'Este envío de DocuSign se canceló.', dsWhere: 'Busque en {e} el correo de DocuSign con el asunto "{s}" y toque "Revisar documento". Si no lo ve, revise la carpeta de spam.', dsResend: 'No encuentro el correo', dsResendMsg: 'No encuentro el correo de DocuSign para firmar. ¿Me lo pueden reenviar?', dsResendOk: 'Listo, le avisamos a Victor para reenviarlo.', dsSentA: 'El cliente firma desde el correo que le llegó a {e}. Los pasos se actualizan cada hora.' });
Object.assign(SONEC.T.en, { dsSent: 'Sent through DocuSign', dsConSigned: '{n} signed', dsSentTo: 'Sent to {n}', dsOpened: '{n} opened it', dsCliSigned: '{n} signed', dsDone: 'Completed', dsWaiting: 'Waiting', dsSynced: 'Updated {d}', dsDeclined: 'The client declined the document in DocuSign.', dsVoided: 'This DocuSign envelope was canceled.', dsWhere: 'Look in {e} for the DocuSign email with the subject "{s}" and tap "Review document". If you do not see it, check your spam folder.', dsResend: 'I can\'t find the email', dsResendMsg: 'I can\'t find the DocuSign email to sign. Can you resend it?', dsResendOk: 'Done, we let Victor know so he can resend it.', dsSentA: 'The client signs from the email sent to {e}. Steps update every hour.' });
Object.assign(SONEC.T.es, { payOnline: 'Puede pagar cada etapa aquí mismo, con su banco o con tarjeta. El pago va directo a la cuenta de Sonec.', payBtn: 'Pagar {a}', payHow: '¿Cómo quiere pagar {a}?', payAch: 'Con mi banco (recomendado)', payCard: 'Con tarjeta', payNote: 'Con banco se confirma en unos 4 días hábiles. Con tarjeta es al instante. El pago lo procesa Stripe de forma segura.', payGoing: 'Abriendo pago seguro...', payProc: 'Pago en proceso', payProcS: 'Su banco está procesando el pago. Se marca como pagado cuando se confirme.', payNothing: 'Esta etapa ya está cubierta.', payOff: 'Los pagos en línea no están disponibles en este momento. Contacte a Sonec.', payThanks: 'Gracias, recibimos su pago. Si pagó con banco, se confirma en unos días.', payCanceled: 'No se hizo ningún cobro.', payGo: 'Pagar', stT: 'Cobros en línea', stS: 'Tus clientes pagan cada etapa desde su portal, con banco o tarjeta, y el dinero llega a tu cuenta de Stripe. La app marca el pago sola.', stConnect: 'Conectar mi cuenta con Stripe', stContinue: 'Terminar mi registro en Stripe', stOn: 'Listo: tus clientes ya pueden pagar en línea.', stPending: 'Stripe está revisando tus datos. Te avisamos cuando puedas cobrar.', stNoPayout: 'Falta tu banco para recibir depósitos.', stOpen: 'Abrir Stripe', stOff: 'Los cobros en línea todavía no están activados.', stTest: 'Modo de prueba', stLoading: 'Revisando Stripe...', stFeeNote: 'Cada cobro incluye la comisión de la plataforma acordada. Stripe cobra 0.8% (máximo $5) por pago con banco y 2.9% + 30¢ con tarjeta.' });
Object.assign(SONEC.T.en, { payOnline: 'You can pay each stage right here, with your bank or a card. The payment goes straight to Sonec\'s account.', payBtn: 'Pay {a}', payHow: 'How would you like to pay {a}?', payAch: 'With my bank (recommended)', payCard: 'With a card', payNote: 'Bank payments confirm in about 4 business days. Card payments are instant. Stripe processes the payment securely.', payGoing: 'Opening secure payment...', payProc: 'Payment processing', payProcS: 'Your bank is processing the payment. It shows as paid once it clears.', payNothing: 'This stage is already covered.', payOff: 'Online payments are not available right now. Please contact Sonec.', payThanks: 'Thank you, we received your payment. Bank payments confirm in a few days.', payCanceled: 'No charge was made.', payGo: 'Pay', stT: 'Online payments', stS: 'Your clients pay each stage from their portal, by bank or card, and the money goes to your Stripe account. The app marks the payment automatically.', stConnect: 'Connect my account with Stripe', stContinue: 'Finish my Stripe sign-up', stOn: 'Ready: your clients can pay online.', stPending: 'Stripe is reviewing your details. We will let you know when you can get paid.', stNoPayout: 'Add your bank to receive payouts.', stOpen: 'Open Stripe', stOff: 'Online payments are not turned on yet.', stTest: 'Test mode', stLoading: 'Checking Stripe...', stFeeNote: 'Each charge includes the agreed platform fee. Stripe charges 0.8% (max $5) per bank payment and 2.9% + 30¢ per card payment.' });

/* ---- Guardar en la pantalla de inicio: hoja con pasos para iPhone y Android ---- */
Object.assign(SONEC.T.es, { inT: 'Ponla en tu pantalla de inicio', inS: 'Se abre como una app, sin buscar el link.', inSAdmin: 'Se abre como una app y en el iPhone es la única forma de recibir los avisos.', inSClient: 'Guarda tu proyecto en tu teléfono y ábrelo como una app.', inIos1: 'Toca el botón Compartir', inIos1b: 'abajo en Safari (en Chrome está arriba a la derecha).', inIos2: 'Baja y toca "Agregar a pantalla de inicio".', inIos3: 'Toca "Agregar". Listo.', inAnd1: 'Toca el menú ⋮ arriba a la derecha.', inAnd2: 'Toca "Instalar app" o "Agregar a pantalla principal".', inAnd3: 'Confirma. Listo.', inInstall: 'Instalar', inLater: 'Ahora no', inDone: 'Ya lo hice', inHow: 'Cómo hacerlo', inCardT: 'Guarda tu proyecto en tu teléfono' });
Object.assign(SONEC.T.en, { inT: 'Put it on your home screen', inS: 'It opens like an app, no need to find the link.', inSAdmin: 'It opens like an app, and on iPhone it is the only way to get notifications.', inSClient: 'Save your project on your phone and open it like an app.', inIos1: 'Tap the Share button', inIos1b: 'at the bottom in Safari (top right in Chrome).', inIos2: 'Scroll down and tap "Add to Home Screen".', inIos3: 'Tap "Add". Done.', inAnd1: 'Tap the ⋮ menu at the top right.', inAnd2: 'Tap "Install app" or "Add to Home screen".', inAnd3: 'Confirm. Done.', inInstall: 'Install', inLater: 'Not now', inDone: 'I did it', inHow: 'How to do it', inCardT: 'Save your project on your phone' });
(function () {
  const S = SONEC, t = k => S.t(k), ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const isAnd = /Android/.test(ua);
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const get = k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  const SHARE = '<svg class="in-share" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  S.canInstall = () => (isIOS || isAnd) && !standalone();
  // who: 'admin' o 'client'. force: abrir aunque se haya pospuesto (desde un boton).
  S.installSheet = function (who, force) {
    if (!S.canInstall() || document.querySelector('.insheet')) return false;
    const key = 'sonec-inst-' + who, st = get(key);
    if (!force && st && (st === 'never' || Date.now() - +st < 7 * 864e5)) return false;
    const can = isAnd && window.PWAKit && PWAKit.canPrompt && PWAKit.canPrompt();
    const steps = isIOS ? [`${t('inIos1')} ${SHARE} ${t('inIos1b')}`, t('inIos2'), t('inIos3')] : [t('inAnd1'), t('inAnd2'), t('inAnd3')];
    const el = document.createElement('div'); el.className = 'insheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-labelledby', 'in-t');
    el.innerHTML = `<div class="in-box"><img src="icon-180.png" alt="" width="56" height="56"><h2 id="in-t">${t('inT')}</h2><p>${t(who === 'admin' ? (isIOS ? 'inSAdmin' : 'inS') : 'inSClient')}</p>
      ${can ? '' : `<ol>${steps.map(x => `<li>${x}</li>`).join('')}</ol>`}
      <div class="in-acts">${can ? `<button class="primary" data-in="install">${t('inInstall')}</button>` : `<button class="primary" data-in="done">${t('inDone')}</button>`}<button class="btn2" data-in="later">${t('inLater')}</button></div></div>`;
    const close = v => { if (v) set(key, v); el.classList.add('out'); setTimeout(() => el.remove(), 200); document.removeEventListener('keydown', esc); };
    const esc = e => { if (e.key === 'Escape') close(String(Date.now())); };
    el.addEventListener('click', async e => {
      const b = e.target.closest('[data-in]'); if (!b && e.target !== el) return;
      const a = b ? b.dataset.in : 'later';
      if (a === 'install') { const pb = document.querySelector('[data-pwa-install]') || Object.assign(document.createElement('button'), { hidden: true }); pb.setAttribute('data-pwa-install', ''); if (!pb.isConnected) document.body.appendChild(pb); pb.click(); return close('never'); }
      close(a === 'done' ? 'never' : String(Date.now()));
    });
    document.addEventListener('keydown', esc);
    document.body.appendChild(el); setTimeout(() => { const f = el.querySelector('.primary'); f && f.focus(); }, 50);
    return true;
  };
  S.installCardOk = who => S.canInstall() && get('sonec-inst-' + who) !== 'never';
  S.installCardHide = who => set('sonec-inst-' + who, 'never');
})();

/* ---- "Lo que sigue": que falta en un proyecto, para el dueno o para el cliente ----
   Devuelve una lista ordenada por importancia: { k, txt, sub, btn, go: {tab, sel, act} }.
   La usan la tarjeta del Resumen, los Pendientes de hoy del inicio y el portal del cliente. */
Object.assign(SONEC.T.es, { nxSign: 'Falta que {c} firme', nxSignSub: 'El contrato está enviado por DocuSign.', nxSignBtn: 'Ver estado', nxMsg: '{c} te escribió', nxMsgSub: '{n} sin leer', nxMsgBtn: 'Responder', nxCo: 'Cambio esperando aprobación', nxCoSub: '{t} · {a}', nxCoBtn: 'Ver cambio', nxPay: 'Toca cobrar {a}', nxPayBtn: 'Registrar pago', nxStep: 'Paso actual: {s}', nxStepLate: 'Atrasado: {s}', nxStepSub: '{d} de {n} pasos hechos', nxStepBtn: 'Marcar terminado', nxEst: 'Arma el estimado', nxEstSub: 'Todavía no tiene conceptos ni precio.', nxEstBtn: 'Ir al estimado', nxDone: 'Todo al día', nxDoneSub: 'No hay nada pendiente en este proyecto.', ncSign: 'Firma tu contrato', ncSignSub: 'Te llegó un correo de DocuSign. Revísalo y fírmalo desde ahí.', ncSignBtn: 'Ver cómo', ncCo: 'Revisa un cambio', ncCoSub: '{t} · {a}', ncCoBtn: 'Revisar y aprobar', ncPay: 'Paga la siguiente etapa', ncPaySub: '{l} · {a}', ncPayBtn: 'Pagar ahora', ncPayInfo: 'Próximo pago: {a}', ncPayInfoSub: '{l}', ncDone: 'Todo al día', ncDoneSub: 'Tu obra va al {p}%. Te avisamos cuando haya algo que necesitemos de ti.', ncT: 'Lo que necesitamos de ti', nxT: 'Lo que sigue', rcptView: 'Ver recibo' });
Object.assign(SONEC.T.en, { nxSign: '{c} still needs to sign', nxSignSub: 'The contract was sent through DocuSign.', nxSignBtn: 'See status', nxMsg: '{c} wrote to you', nxMsgSub: '{n} unread', nxMsgBtn: 'Reply', nxCo: 'Change waiting for approval', nxCoSub: '{t} · {a}', nxCoBtn: 'See change', nxPay: 'Time to collect {a}', nxPayBtn: 'Log payment', nxStep: 'Current step: {s}', nxStepLate: 'Late: {s}', nxStepSub: '{d} of {n} steps done', nxStepBtn: 'Mark done', nxEst: 'Build the estimate', nxEstSub: 'It has no items or price yet.', nxEstBtn: 'Go to estimate', nxDone: 'All caught up', nxDoneSub: 'Nothing pending on this project.', ncSign: 'Sign your contract', ncSignSub: 'You got an email from DocuSign. Review and sign it there.', ncSignBtn: 'See how', ncCo: 'Review a change', ncCoSub: '{t} · {a}', ncCoBtn: 'Review and approve', ncPay: 'Pay the next stage', ncPaySub: '{l} · {a}', ncPayBtn: 'Pay now', ncPayInfo: 'Next payment: {a}', ncPayInfoSub: '{l}', ncDone: 'All caught up', ncDoneSub: 'Your project is {p}% done. We will let you know when we need something from you.', ncT: 'What we need from you', nxT: 'What\'s next', rcptView: 'View receipt' });
(function () {
  const S = SONEC, t = k => S.t(k), f = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k] != null ? o[k] : '');
  const usd = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(+n || 0);
  const first = n => String(n || '').replace(/\s*\(.*\)\s*$/, '').split(' ')[0] || '';
  S.todo = function (b, who, opt) {
    opt = opt || {}; const p = b.project, c = S.calc(b), out = [], st = p.status, today = S.today();
    const docsWaiting = (b.documents || []).filter(d => d.status === 'sent' && d.snapshot && d.snapshot.ds && !['completed', 'voided', 'declined'].includes(d.snapshot.ds.status));
    const coPend = (b.change_orders || []).filter(x => x.status === 'pending');
    const msn = c.ms.find(m => m.st === 'next' || m.st === 'partial');
    const active = st === 'estimate_accepted' || st === 'progress' || st === 'done';
    if (who === 'client') {
      if (docsWaiting.length) out.push({ k: 'sign', txt: t('ncSign'), sub: t('ncSignSub'), btn: t('ncSignBtn'), go: { tab: 'docs' } });
      coPend.forEach(x => out.push({ k: 'co', txt: t('ncCo'), sub: f(t('ncCoSub'), { t: x.title || '', a: usd(x.amount) }), btn: t('ncCoBtn'), go: { tab: 'changes' } }));
      if (msn && active) out.push(opt.payOn ? { k: 'pay', txt: t('ncPay'), sub: f(t('ncPaySub'), { l: msn.label || '', a: usd(msn.left) }), btn: t('ncPayBtn'), go: { tab: 'pays', act: 'pay', id: msn.id } } : { k: 'payinfo', info: 1, txt: f(t('ncPayInfo'), { a: usd(msn.left) }), sub: f(t('ncPayInfoSub'), { l: msn.label || '' }), btn: '', go: { tab: 'pays' } });
      if (!out.filter(x => !x.info).length) out.unshift({ k: 'done', ok: 1, txt: t('ncDone'), sub: f(t('ncDoneSub'), { p: c.pct }) });
      return out;
    }
    const cl = first(p.client_name) || '·';
    const un = (b.comments || []).filter(x => x.author === 'client' && !x.seen).length;
    if (un) out.push({ k: 'msg', txt: f(t('nxMsg'), { c: cl }), sub: f(t('nxMsgSub'), { n: un }), btn: t('nxMsgBtn'), go: { tab: 'messages', sel: 'textarea' } });
    if (docsWaiting.length) out.push({ k: 'sign', txt: f(t('nxSign'), { c: cl }), sub: t('nxSignSub'), btn: t('nxSignBtn'), go: { tab: 'docs' } });
    coPend.forEach(x => out.push({ k: 'co', txt: t('nxCo'), sub: f(t('nxCoSub'), { t: x.title || '', a: usd(x.amount) }), btn: t('nxCoBtn'), go: { tab: 'changes' } }));
    if (!(b.items || []).length) out.push({ k: 'est', txt: t('nxEst'), sub: t('nxEstSub'), btn: t('nxEstBtn'), go: { tab: 'estimate' } });
    if (msn && active) out.push({ k: 'pay', txt: f(t('nxPay'), { a: usd(msn.left) }), sub: msn.label || '', btn: t('nxPayBtn'), go: { tab: 'pays', act: 'pay', id: msn.id } });
    const steps = (b.steps || []).slice().sort((x, y) => (x.sort || 0) - (y.sort || 0)), cs = steps.find(s => !s.done);
    if (cs && (st === 'progress' || st === 'estimate_accepted')) { const late = cs.due_date && cs.due_date < today; out.push({ k: 'step', late, txt: f(t(late ? 'nxStepLate' : 'nxStep'), { s: cs.title || '' }), sub: f(t('nxStepSub'), { d: steps.filter(s => s.done).length, n: steps.length }), btn: t('nxStepBtn'), go: { tab: 'progress', act: 'step', id: cs.id } }); }
    if (!out.length) out.push({ k: 'done', ok: 1, txt: t('nxDone'), sub: t('nxDoneSub') });
    return out;
  };
})();

Object.assign(SONEC.T.es, { edBarT: 'Editando datos', edBarS: 'Cada cambio se guarda solo.', edCancel: 'Cancelar cambios', edDone: 'Listo', edUndone: 'Cambios deshechos' });
Object.assign(SONEC.T.en, { edBarT: 'Editing details', edBarS: 'Each change saves by itself.', edCancel: 'Cancel changes', edDone: 'Done', edUndone: 'Changes undone' });
