/* ============================================================
   HASTA ENCONTRARTE · Historia completa
   Eres Zuleyka. Hablas por el Cristal de Luz con Joshua.
   Remitentes: N narración · S sistema · H título · C Joshua/Desconocido
               L Lumi · O El Olvido · T voz del lugar · K carta de Joshua
   Cada mensaje: [remitente, texto, condición opcional, nombre de voz opcional]
   ============================================================ */
const TOTAL=7;
const NAMES=['La primera sonrisa','La promesa en voz baja','Las veces que esperamos','Lo que nos hace fuertes','Lo que nunca dijimos','Lo que dimos sin pedir nada','Nuestro hogar'];
const CH_TITLES=['La noche que se apagaron las estrellas','El Bosque de las Dudas','El Río del Tiempo','La Ciudad de los Espejos','Las Montañas del Silencio','El Puente Roto','La Torre del Olvido'];
const CH_FIRST={1:'c1_a',2:'c2_a',3:'c3_a',4:'c4_a',5:'c5_a',6:'c6_a',7:'c7_a'};
const ITEMS={pluma:'Pluma plateada',hoja:'Hoja dorada',concha:'Concha del río',espejo:'Espejo de bolsillo',copo:'Copo que no se derrite',hilo:'Hilo de luz'};
const pactos=s=>Object.keys(s.flags).filter(k=>k.startsWith('pacto')).length;
const nItems=s=>Object.keys(s.flags).filter(k=>k.startsWith('item_')).length;
const ENDINGS={true:'Hasta encontrarte',bitter:'Lo que el tiempo no borró',wait:'La luz en la ventana',secret:'Para siempre'};

/* ---- Umbrales de los finales (se ajustan con la simulación) ---- */
const LAZO_OK=30;
const VAL_OK=12;

/* ---- Carta del final secreto: EDÍTALA con tus propias palabras ---- */
const MENSAJE_FINAL=[
 'Mi Zuly:',
 'Esta historia es un juego, pero cada pedacito de ella es verdad.',
 'Hay una niebla que a veces intenta borrarlo todo: la distancia, el cansancio, las dudas, los días difíciles.',
 'Pero tú y yo aprendimos algo: lo que se recuerda, se queda. Y yo te elijo todos los días, con todo y tormentas.',
 'Desde aquel 30 de septiembre de 2015, mi camino tiene tu nombre.',
 'Gracias por jugar hasta el final. Gracias por no soltarme.',
 'Te amo. Hoy, mañana y hasta encontrarte en cada vida que venga.',
 '— Joshua'
];

const F=k=>s=>!!s.flags[k];
const NF=k=>s=>!s.flags[k];
const FF=k=>s=>!!s.flags[k]&&!s.flags.pactoMensajes;
const MEM=n=>s=>s.mems.includes(n);

const story={


/* ================= PRÓLOGO ================= */
c0_a:{msgs:[
 ['H','Antes de empezar'],
 ['P','Joshua y Zuleyka',null,'together'],
 ['N','Hace mucho, en el Reino de Aurora, vivían una princesa llamada Zuleyka y su caballero, Joshua.'],
 ['N','Una noche, una niebla llamada El Olvido apagó las estrellas del reino y se llevó a Zuleyka a una torre lejana. Esa niebla borra los recuerdos de quien se queda mucho tiempo dentro.'],
 ['N','Joshua salió a buscarla. Pero el camino es largo, y solo podrá lograrlo con tu ayuda.'],
 ['S','🔮 El Cristal de Luz es tu celular mágico: por él hablas con Joshua y ves lo que él ve.'],
 ['N','Tú eres Zuleyka. Responderás sus mensajes, y tus decisiones cambiarán el camino, los recuerdos que recuperes y el final.'],
 ['S','✦ Cada recuerdo recuperado enciende una estrella. Son 7 capítulos y 4 finales posibles.'],
 ['S','👆 Si quieres que los mensajes lleguen más rápido, toca el chat.']],
 choices:[{t:'Estoy lista. Empezar ✦',to:'c1_a'}]},

/* ================= CAPÍTULO 1 ================= */
c1_a:{chapter:1,scene:'tower',msgs:[
 ['H','Capítulo 1 · La noche que se apagaron las estrellas'],
 ['S','🎯 Objetivo: descubrir quién te habla por el cristal y resistir a la niebla.'],
 ['P','Tu habitación en la Torre del Olvido',null,'tower'],
 ['N','Despiertas en lo más alto de una torre sin estrellas. No recuerdas cómo llegaste. Solo hay un anillo de hilo plateado en tu dedo.'],
 ['N','Bajo la almohada, algo tibio parpadea: un pequeño cristal. De pronto se enciende.'],
 ['S','🔮 Cristal de Luz · conexión establecida'],
 ['C','¿Hola? ¿Me escuchas?'],
 ['C','Por favor, di algo. Llevo toda la noche intentando llegar a ti.']],
 choices:[
 {t:'¿Quién eres?',to:'c1_b1'},
 {t:'No te conozco. Déjame en paz.',fx:{val:1},to:'c1_b2'},
 {t:'...Tu voz me suena.',fx:{lazo:1},to:'c1_b3'}]},
c1_b1:{msgs:[['C','Alguien que cruzaría el mundo por ti. Aunque ahora no lo recuerdes.']],next:'c1_c'},
c1_b2:{msgs:[['C','Está bien. Tienes derecho a desconfiar. Pero no voy a irme.'],['C','Puedes apagar el cristal cuando quieras. Yo seguiré aquí, intentándolo.']],next:'c1_c'},
c1_b3:{msgs:[['C','¿De verdad? Entonces aún queda algo. Aunque sea un eco.']],next:'c1_c'},

c1_c:{reveal:true,msgs:[
 ['S','El contacto «Desconocido» ahora se muestra como «Joshua»'],
 ['C','Me llamo Joshua. Soy tu caballero. Y voy a sacarte de esa torre.'],
 ['C','Estás en la Torre del Olvido. Una niebla te quitó muchos recuerdos, pero yo voy en camino a buscarte.'],
 ['C','No puedo hacerlo solo: desde ahí tú me guías con este cristal. Cada recuerdo que recuperes encenderá una estrella.'],
 ['C','Antes de nada, dime una cosa: ¿qué ves por la ventana?']],
 choices:[
 {t:'Nada. Una oscuridad total.',to:'c1_d1'},
 {t:'Una niebla gris que se mueve como si respirara.',fx:{val:1},to:'c1_d2'},
 {t:'Una lucecita dorada, muy lejos.',fx:{lazo:1},flag:'luz',to:'c1_d3'}]},
c1_d1:{msgs:[['C','Entonces las estrellas siguen apagadas. No importa: yo llevo mi propia luz.']],next:'c1_fog'},
c1_d2:{msgs:[['C','Esa niebla es El Olvido. Se alimenta de lo que dejamos de recordar... y de lo que dejamos de decir. Ten cuidado.']],next:'c1_fog'},
c1_d3:{msgs:[['L','¡Esa soy yo! Soy Lumi, la luciérnaga de Joshua. Estoy contigo aunque no me veas.'],['C','Si ves a Lumi, es que aún estás recordando cosas importantes.']],next:'c1_fog'},

c1_fog:{fogging:true,msgs:[
 ['P','La niebla entra en tu habitación',null,'tower_fog'],
 ['N','Bajo la puerta, una niebla gris empieza a deslizarse por el suelo de la torre.'],
 ['O','Duerme, princesa. Es más fácil olvidar que esperar.'],
 ['O','Nadie te espera. Nadie te ha esperado jamás.'],
 ['C','¡No la escuches! ¡Usa el cristal! ¡Resiste!']],
 mini:{type:'tap',need:12,ms:6000,text:'¡Toca el cristal rápido para resistir!',win:'c1_win',lose:'c1_lose'}},
c1_win:{fx:{val:1},msgs:[
 ['N','Sostienes el cristal con ambas manos. Su luz crece y la niebla retrocede, gruñendo.'],
 ['C','¡Lo lograste! Eres más fuerte de lo que recuerdas.']],branch:()=>'c1_name_ok'},
c1_lose:{flag:'olvidoGano',msgs:[
 ['N','La niebla te envuelve un instante. El mundo se vuelve gris y silencioso... hasta que el cristal vuelve a brillar, tibio.'],
 ['C','¡Zuleyka! ¡Zuleyka, vuelve!'],
 ['N','Algo se ha borrado de tu mente. No sabes qué.']],branch:()=>'c1_name_lost'},

c1_name_ok:{msgs:[['C','Dime tu nombre. Tu nombre completo. Quiero oírtelo decir.']],
 choices:[
 {t:'Zuleyka.',fx:{lazo:1},to:'c1_story'},
 {t:'Aún me cuesta... pero creo que es Zuleyka.',fx:{lazo:1},to:'c1_story'},
 {t:'No se lo digo a cualquiera.',fx:{val:1},to:'c1_cold'}]},
c1_cold:{msgs:[['C','Tienes razón en cuidarlo. Algún día me lo dirás sin miedo.']],next:'c1_story'},
c1_name_lost:{msgs:[['C','Dime tu nombre.'],['N','Abres la boca... y no hay nada. Ni una letra.']],
 choices:[
 {t:'No lo recuerdo.',fx:{lazo:1},to:'c1_lost1'},
 {t:'¿Por qué debería creerte?',fx:{val:1},to:'c1_lost2'}]},
c1_lost1:{msgs:[['C','No pasa nada. Te llamas Zuleyka. Es el nombre más bonito que conozco.'],['C','Lo repetiré hasta que vuelva a ser tuyo.']],next:'c1_story'},
c1_lost2:{msgs:[['C','Porque cada vez que digo tu nombre, el cristal brilla más. Mira.'],['N','Es verdad: el cristal se enciende con cada letra. Zu-ley-ka.']],next:'c1_story'},

c1_story:{msgs:[['C','Quiero que tengas algo mío en esa torre, algo que la niebla no pueda quitarte.']],
 choices:[
 {t:'Cuéntame cómo nos conocimos.',fx:{lazo:1},mem:'La primera sonrisa',to:'c1_tell'},
 {t:'Ahora no. Solo quiero que me encuentres.',fx:{val:1},to:'c1_end'}]},
c1_tell:{msgs:[
 ['C','Fue un 30 de septiembre. Tú sonreíste, y yo ya no tuve forma de volver a ser el de antes.'],
 ['S','✧ Una estrella se enciende en el cielo']],next:'c1_end'},
c1_end:{gate:1,msgs:[
 ['C','Me voy al Bosque de las Dudas. Será largo, pero iré.'],
 ['C','Repite mi nombre cada vez que la niebla se acerque. Joshua. Joshua.'],
 ['L','Y yo te mando luz. ¡Hasta pronto, princesa!'],
 ['N','El cristal se apaga, pero su calor se queda en tus manos.'],
 ['S','✦ Fin del capítulo 1']],next:'i1_a'},

/* ================= CAPÍTULO 2 · El Bosque de las Dudas ================= */
c2_a:{chapter:2,scene:'forest',msgs:[
 ['H','Capítulo 2 · El Bosque de las Dudas'],
 ['S','🎯 Objetivo: ayudar a Joshua a no rendirse y a encontrar el camino.'],
 ['P','Joshua en el Bosque de las Dudas',null,'forest'],
 ['S','🔮 El cristal te muestra lo que Joshua ve'],
 ['N','Entre la niebla del cristal aparece Joshua, caminando por un bosque tan oscuro que ni Lumi alcanza a iluminarlo todo.'],
 ['C','Zuly, ¿me ves? Estoy en el bosque. Los árboles... hablan.'],
 ['L','Hablan MUCHO. Y ninguno dice cosas bonitas.'],
 ['T','¿Y si ella ya no te espera?',null,'Los árboles'],
 ['T','Llevas mucho caminando. Nadie camina tanto por alguien que no lo recuerda.',null,'Los árboles'],
 ['T','Da la vuelta, caballero. Es tan fácil.',null,'Los árboles'],
 ['C','Perdona. A veces me cuesta no escucharlos.'],
 ['C','Dime algo, lo que sea. Tu voz es lo único que no suena a duda.']],
 choices:[
 {t:'Yo te espero. Aunque no recuerde por qué.',fx:{lazo:2},to:'c2_b1'},
 {t:'Dime qué sientes, Joshua. Te escucho.',fx:{lazo:1},to:'c2_b2'},
 {t:'Quizás deberías volver. No quiero que sufras.',fx:{lazo:-1},flag:'dudaste',to:'c2_b3'}]},
c2_b1:{msgs:[
 ['C','Eso... eso es todo lo que necesitaba oír.'],
 ['N','Algunos árboles se estremecen y callan.'],
 ['L','¡Punto para el equipo del amor!']],next:'c2_t'},
c2_b2:{msgs:[
 ['C','Tengo miedo, Zuly. No de los árboles ni de la niebla. Tengo miedo de llegar y que me mires como a un extraño.'],
 ['C','Pero decirlo en voz alta lo hace pesar menos.'],
 ['N','Aprietas el cristal tibio entre las manos. Algo en ti sabe exactamente lo que se siente eso.']],next:'c2_t'},
c2_b3:{msgs:[
 ['C','No voy a volver, ni aunque tú me lo pidas.'],
 ['C','Pero gracias por ser sincera. Y por pensar en mí.'],
 ['T','Ya lo oíste: hasta ella dice que te vayas...',null,'Los árboles'],
 ['C','No te lo tomo en cuenta. Esa no eras tú: eran ellos.']],next:'c2_t'},
c2_t:{msgs:[
 ['S','☁ Mientras Joshua lucha con los árboles, algo se mueve en tu habitación...'],
 ['P','La niebla en tu habitación',null,'room_fog'],
 ['O','Pobre princesa. Tanto esperar... duele, ¿verdad?'],
 ['O','Puedo quitarte ese dolor. Solo tienes que olvidar cuánto lo extrañas. Una noche.'],
 ['O','Sin dolor no hay miedo. Sin miedo, no hay dudas. ¿No quieres dormir tranquila?']],
 choices:[
 {t:'Aceptar. Quiero descansar de este dolor.',fx:{val:1},flag:'pactoEspera',to:'c2_t1'},
 {t:'No. Prefiero sentirlo, porque es amor.',fx:{lazo:1,val:1},to:'c2_t0'}]},
c2_t1:{msgs:[
 ['N','La niebla te toca la frente. El peso en el pecho desaparece. Se siente fácil. Demasiado fácil.'],
 ['S','☁ Pacto con El Olvido: olvidaste cómo se sentía esperar.'],
 ['C','¿Zuly? ¿Sigues ahí? Te noto... lejana.']],next:'c2_c'},
c2_t0:{msgs:[
 ['N','La niebla se retira, gruñendo. El dolor sigue ahí, pero también el amor que lo hace pesar.'],
 ['O','Ya volveré.']],next:'c2_c'},
c2_c:{msgs:[
 ['N','De pronto, el sendero de luciérnagas que guiaba a Joshua empieza a apagarse, una por una.'],
 ['L','¡El camino se está yendo! ¡Necesitamos luz!'],
 ['C','Zuly, el cristal te conecta con las luciérnagas. Si tocas las que quedan, el camino se enciende.']],
 mini:{type:'catch',need:8,ms:9000,text:'¡Toca las luciérnagas para encender el camino!',win:'c2_win',lose:'c2_lose'}},
c2_win:{fx:{val:1},msgs:[
 ['N','El sendero se enciende, dorado y firme. Los árboles se apartan como si tuvieran vergüenza.'],
 ['C','¡Lo lograste! Pude ver todo el camino.']],next:'c2_d'},
c2_lose:{flag:'perdidoBosque',msgs:[
 ['N','El sendero se apaga del todo. Joshua tropieza en la oscuridad y camina en círculos durante horas.'],
 ['C','Estoy bien. Perdido, pero bien. Lumi me guió por el camino largo.'],
 ['L','Te dije que giráramos a la izquierda. ¡Dije izquierda!']],next:'c2_d'},
c2_d:{msgs:[
 ['N','Al fin, en un claro, Joshua se detiene. Hay una piedra con una frase tallada, medio cubierta de musgo.'],
 ['C','Aquí dice: «Aquí se hizo una promesa en voz baja».'],
 ['C','Yo la recuerdo, o casi. Fue una noche, tú y yo, hablando bajito para que nadie más lo oyera.'],
 ['C','Pero la niebla me borró la última parte. ¿Tú la recuerdas? ¿Qué nos prometimos?']],
 choices:[
 {t:'Prometimos no soltarnos nunca.',fx:{lazo:2},mem:'La promesa en voz baja',flag:'promesaMano',to:'c2_e'},
 {t:'Prometimos esperarnos siempre.',fx:{lazo:2},mem:'La promesa en voz baja',flag:'promesaEspera',to:'c2_e'},
 {t:'No lo recuerdo... perdóname.',fx:{lazo:1},to:'c2_e0'}]},
c2_e:{msgs:[
 ['C','¡Sí! ¡Eso era! Las palabras vuelven como estrellas.'],
 ['S','✧ Una estrella se enciende en el cielo'],
 ['C','Gracias, Zuly. Ahora yo también la guardo.']],next:'c2_end'},
c2_e0:{msgs:[
 ['C','No tienes que pedir perdón. La promesa sigue ahí, aunque no tenga palabras.'],
 ['C','La guardaré yo por los dos.']],next:'c2_end'},
c2_end:{gate:2,msgs:[
 ['N','Joshua sale del bosque. Atrás, los árboles callan por primera vez.'],
 ['C','Sigo, Zuly. El camino lleva a un río. Descansa un poco.'],
 ['S','✦ Fin del capítulo 2']],next:'i2_a'},

/* ================= CAPÍTULO 3 · El Río del Tiempo ================= */
c3_a:{chapter:3,scene:'river',msgs:[
 ['H','Capítulo 3 · El Río del Tiempo'],
 ['S','🎯 Objetivo: ayudar a Joshua a cruzar el río.'],
 ['P','El Río del Tiempo',null,'river'],
 ['N','El cristal vibra. Esta vez te muestra una orilla enorme y un río que corre en direcciones imposibles.'],
 ['C','Llegué al Río del Tiempo. El agua corre hacia adelante y hacia atrás a la vez.'],
 ['C','Y mira: cada vez que miro la otra orilla, está un poco más lejos.'],
 ['L','Eso se llama distancia, Joshua. Se hace la difícil.'],
 ['O','Hay distancias que ni siquiera el amor puede cruzar.'],
 ['C','A veces me pregunto cuánto tiempo más tendré que esperar para volver a verte.']],
 choices:[
 {t:'El tiempo no es nuestro enemigo. Nos hizo más fuertes.',fx:{lazo:1,val:1},to:'c3_b1'},
 {t:'Cuéntame alguna vez en que esperamos juntos.',fx:{lazo:2},to:'c3_b2'},
 {t:'¿Cuánto falta? Ya quiero salir de aquí.',fx:{val:1},flag:'impaciente',to:'c3_b3'}]},
c3_b1:{msgs:[['C','Tienes razón. Cada día de espera también fue un día de quererte.']],next:'c3_t'},
c3_b2:{msgs:[
 ['C','Hubo muchas. Pero una vez esperé horas solo para escucharte decir «ya llegué».'],
 ['C','Y esas horas valieron cada segundo.']],next:'c3_t'},
c3_b3:{msgs:[
 ['C','Ja... tranquila, princesa. Ya falta menos que ayer.'],
 ['L','Lo dijo la que lleva horas encerrada en una torre. Con todo respeto.']],next:'c3_t'},
c3_t:{msgs:[
 ['N','Mientras el río corre en dos direcciones, tu cristal se empaña. Una voz fría te susurra desde la ventana.'],
 ['O','Tan lejos están... Puedo acortar ese río por ti. Solo tienes que olvidar cuánto falta.'],
 ['O','El tiempo no duele si no lo cuentas. Dame ese conteo y él cruzará sin esfuerzo.']],
 choices:[
 {t:'Aceptar. Que el río se cruce solo.',flag:'pactoTiempo',to:'c3_t1'},
 {t:'No. Cada hora que esperamos también es nuestra.',fx:{lazo:1},to:'c3_c'}]},
c3_t1:{msgs:[
 ['N','Algo se afloja en tu pecho. Ya no sabes cuánto tiempo llevas esperando. Y por un instante, no importa.'],
 ['S','☁ Pacto con El Olvido: perdiste la cuenta del tiempo.']],next:'c3_skip'},
c3_skip:{msgs:[
 ['N','El río se aquieta por completo. Joshua camina sobre el agua como si fuera cristal.'],
 ['C','Qué raro... el río cruzó solo. No entiendo, pero no me quejo.'],
 ['L','Cuando algo sale tan fácil, huele a trampa.']],next:'c3_d'},
c3_c:{msgs:[
 ['N','En medio del río surgen piedras brillantes, cada una con un símbolo. Se iluminan en cierto orden y se apagan.'],
 ['C','Son las piedras del tiempo. Hay que pisarlas en el mismo orden en que se encendieron.'],
 ['C','Tú ves el cristal mejor que yo, Zuly. Dime el orden.']],
 mini:{type:'seq',len:4,text:'Memoriza las piedras y repite el orden',win:'c3_win',lose:'c3_lose'}},
c3_win:{fx:{val:1},msgs:[
 ['N','Joshua cruza saltando de piedra en piedra, sin mojarse ni un pie.'],
 ['C','Magia pura. ¡Ni una gota!'],
 ['L','Yo solo vine por el espectáculo.']],next:'c3_d'},
c3_lose:{flag:'caidaRio',msgs:[
 ['N','Joshua pisa mal. ¡Splash! La corriente lo arrastra unos metros antes de que Lumi logre sacarlo.'],
 ['C','Estoy bien. Empapado. Muy empapado.'],
 ['L','Al menos el agua le sentó bien al olor.'],
 ['C','Lumi.']],next:'c3_d'},
c3_d:{msgs:[
 ['N','En la otra orilla, Joshua se sienta a secarse junto a un fuego pequeño.'],
 ['C','Mientras esperaba aquí recordé algo: las veces que esperamos. Horas, días, kilómetros.'],
 ['C','¿Cuál de esas esperas fue la que más te marcó?'],
 ['N','Intentas recordar... pero no sientes nada. El Olvido se llevó ese dolor, y con él, el recuerdo.',F('pactoEspera')]],
 choices:[
 {t:'Las llamadas de madrugada, solo para escucharnos.',fx:{lazo:2},mem:'Las veces que esperamos',flag:'esperaLlamadas',to:'c3_e',if:NF('pactoEspera')},
 {t:'Los días en que nos extrañamos sin decirlo.',fx:{lazo:2},mem:'Las veces que esperamos',flag:'esperaExtrano',to:'c3_e',if:NF('pactoEspera')},
 {t:'Esperar duele. Prefiero no recordarlo.',fx:{val:1},to:'c3_e0'}]},
c3_e:{msgs:[
 ['C','Sí. Esa. Qué suerte tenerte para recordarla.'],
 ['S','✧ Una estrella se enciende en el cielo'],
 ['C','Valió cada segundo, Zuly. Todos.']],next:'c3_end'},
c3_e0:{msgs:[
 ['C','Lo entiendo. A veces el dolor pesa más que lo bonito.'],
 ['C','Pero yo sí lo guardo: esperar por ti nunca fue perder el tiempo.']],next:'c3_end'},
c3_end:{gate:3,msgs:[
 ['C','Seguimos. Dicen que más allá hay una ciudad hecha de espejos.'],
 ['L','Y yo odio los espejos. Me hacen parecer pequeña.'],
 ['C','Eres pequeña, Lumi.'],
 ['L','Cállate.'],
 ['S','✦ Fin del capítulo 3']],next:'i3_a'},

/* ================= CAPÍTULO 4 · La Ciudad de los Espejos ================= */
c4_a:{chapter:4,scene:'mirrors',msgs:[
 ['H','Capítulo 4 · La Ciudad de los Espejos'],
 ['S','🎯 Objetivo: ayudar a Joshua a atravesar la ciudad sin perderse en sus reflejos.'],
 ['P','La Ciudad de los Espejos',null,'mirrors'],
 ['N','El cristal ahora muestra una ciudad entera hecha de espejos. Cada calle devuelve un reflejo distinto de Joshua.'],
 ['C','Zuly, esto es incómodo. Cada espejo me muestra algo que preferiría olvidar.'],
 ['T','Aquel que llegó tarde cuando ella más lo necesitaba.',null,'Los espejos'],
 ['T','Aquel que dijo lo que no debía en el momento equivocado.',null,'Los espejos'],
 ['T','Aquel que no supo qué decir cuando ella lo necesitaba.',null,'Los espejos'],
 ['C','Es verdad. Cometí errores. Muchos.'],
 ['C','Y por primera vez no sé si merezco llegar a la torre.']],
 choices:[
 {t:'Todos nos equivocamos. Yo también.',fx:{lazo:2},flag:'ellaErro',to:'c4_b1'},
 {t:'Te veo con tus errores y aun así te elijo.',fx:{lazo:2},to:'c4_b2'},
 {t:'Es verdad que fallaste. Pero llegaste.',fx:{lazo:1,val:1},to:'c4_b3'}]},
c4_b1:{msgs:[
 ['C','¿Tú? Tú nunca...'],
 ['C','Ah. Sí. Hubo veces. Y nunca importaron.'],
 ['N','Un espejo se agrieta. Dentro, una versión de ti aparece dudando, callándose, mirando hacia otro lado.'],
 ['N','La miras. Y no apartas la vista.']],next:'c4_t'},
c4_b2:{msgs:[
 ['C','Zuly... eso es lo más valiente que alguien me ha dicho.'],
 ['N','El espejo más cercano se empaña como si respirara. Al limpiarse, Joshua se ve a sí mismo, con una media sonrisa.']],next:'c4_t'},
c4_b3:{msgs:[['C','Eso es verdad. Y eso me alcanza.']],next:'c4_t'},
c4_t:{msgs:[
 ['N','Los espejos se oscurecen un segundo. En uno de ellos ya no ves a Joshua: ves a la niebla.'],
 ['O','Qué cargada de culpa estás, princesa. Cada vez que fallaste, cada silencio, cada mal día...'],
 ['O','Puedo quitártela. Un parpadeo y no recordarás ninguna de tus equivocaciones.']],
 choices:[
 {t:'Aceptar. Ya no quiero cargar con eso.',fx:{val:1},flag:'pactoCulpa',to:'c4_t1'},
 {t:'No. Mis errores también son parte de nosotros.',fx:{lazo:1,val:1},to:'c4_t0'}]},
c4_t1:{msgs:[
 ['N','La culpa se evapora. Qué ligera te sientes. Pero también... más vacía.'],
 ['S','☁ Pacto con El Olvido: ya no cargas con tus errores.'],
 ['C','Zuly... en ese espejo no te veo reflejada.']],next:'c4_c'},
c4_t0:{msgs:[
 ['N','Los espejos vuelven a mostrar a Joshua. La niebla se retira.'],
 ['O','No me daré por vencido.']],next:'c4_c'},
c4_c:{msgs:[
 ['N','De un espejo sale un reflejo de Joshua: impecable, brillante, sin un solo rasguño.'],
 ['T','Yo nunca llego tarde. Nunca fallo. Ven conmigo, princesa. Conmigo no hay dolor.',null,'Joshua perfecto'],
 ['C','Zuly, eso dice ser yo. Dime tú: ¿con quién quieres quedarte?']],
 choices:[
 {t:'Con el Joshua que se equivoca pero nunca se va.',fx:{lazo:2},to:'c4_d'},
 {t:'Con el perfecto. Nunca me haría daño.',fx:{lazo:-2},flag:'espejoFalso',to:'c4_wrong'}]},
c4_wrong:{msgs:[
 ['T','Sabía que elegirías bien. Ven.',null,'Joshua perfecto'],
 ['N','El reflejo extiende una mano. Pero el cristal, siempre tibio, se vuelve helado entre tus dedos.'],
 ['L','Eso no tiene calor. ¡Zuly, algo anda mal! ¡No tiene luz!'],
 ['C','Esa cosa no soy yo. No pasa nada. Piénsalo otra vez: ¿quién te hace sentir en casa?']],
 choices:[{t:'Contigo, Joshua. El de verdad.',fx:{lazo:1},to:'c4_d'}]},
c4_d:{msgs:[
 ['N','El reflejo perfecto se resquebraja y se deshace como humo de vela.'],
 ['C','Prefiero ser real. Aunque duela.'],
 ['L','Eso, y que yo siga siendo la más brillante.'],
 ['N','Los espejos se calman. Ahora solo devuelven una imagen: ustedes dos, juntos, hace mucho tiempo.'],
 ['C','Mira eso, Zuly. Ningún espejo pudo romperlo.'],
 ['C','Dime: de todo lo que hemos vivido, ¿qué es lo que nos hace fuertes?']],
 choices:[
 {t:'Que nunca dejamos de elegirnos.',fx:{lazo:2},mem:'Lo que nos hace fuertes',flag:'fuerteElegir',to:'c4_f'},
 {t:'Que hemos pasado cosas difíciles y seguimos juntos.',fx:{lazo:1,val:1},mem:'Lo que nos hace fuertes',flag:'fuerteDificil',to:'c4_f'},
 {t:'Que nos reímos incluso en los días malos.',fx:{lazo:2},mem:'Lo que nos hace fuertes',flag:'fuerteRisa',to:'c4_f'},
 {t:'Todavía no lo tengo claro.',fx:{val:1},to:'c4_f0'}]},
c4_f:{msgs:[
 ['C','Eso es lo que ningún reflejo puede copiar.'],
 ['S','✧ Una estrella se enciende en el cielo'],
 ['N','Los espejos de la ciudad brillan al mismo tiempo, y por un instante todos devuelven la misma imagen: dos personas, de la mano.']],next:'c4_end'},
c4_f0:{msgs:[
 ['C','No pasa nada. Lo irás descubriendo mientras avanzamos.'],
 ['N','Los espejos guardan silencio, respetuosos.']],next:'c4_end'},
c4_end:{gate:4,msgs:[
 ['C','Sigamos. Más adelante, dicen, hay montañas donde el viento se lleva las palabras.'],
 ['S','✦ Fin del capítulo 4']],next:'i4_a'},

/* ================= CAPÍTULO 5 · Las Montañas del Silencio ================= */
c5_a:{chapter:5,scene:'mountain',msgs:[
 ['H','Capítulo 5 · Las Montañas del Silencio'],
 ['S','🎯 Objetivo: decirle a Joshua lo que nunca le dijiste.'],
 ['P','Las Montañas del Silencio',null,'mountain'],
 ['N','Nieve, rocas, y un silencio tan grande que el cristal casi se apaga.'],
 ['C','Zuly, el viento se lleva las palabras. Aquí no se oye nada.'],
 ['T','Lo que no se dijo a tiempo, aquí se queda para siempre.',null,'El viento'],
 ['S','📶 Señal débil...'],
 ['C','Si me escuchas, no podré respon...'],
 ['S','📶 Sin señal · tus mensajes llegarán igual'],
 ['N','Puedes escribirle aunque no pueda contestarte. Lo que digas, él lo recibirá cuando vuelva la señal.'],
 ['N','Es el momento de decir lo que nunca dijiste.']],
 choices:[
 {t:'Gracias por no rendirte nunca.',fx:{lazo:1},mem:'Lo que nunca dijimos',flag:'dijoGracias',to:'c5_b'},
 {t:'A veces tuve miedo de que te cansaras de mí.',fx:{lazo:1,val:1},mem:'Lo que nunca dijimos',flag:'dijoMiedo',to:'c5_b',if:NF('pactoCulpa')},
 {t:'Te extraño tanto que duele.',fx:{lazo:2},mem:'Lo que nunca dijimos',flag:'dijoExtrano',to:'c5_b'},
 {t:'(Quedarme callada.)',fx:{lazo:-1},flag:'callo1',to:'c5_b'}]},
c5_b:{msgs:[
 ['S','✓ Mensaje enviado · pendiente de entrega'],
 ['N','Hay más cosas que callaste. El viento espera.']],
 choices:[
 {t:'Siempre fuiste mi lugar seguro.',fx:{lazo:2},mem:'Lo que nunca dijimos',flag:'dijoSeguro',to:'c5_t'},
 {t:'Perdón por los silencios.',fx:{lazo:1,val:1},mem:'Lo que nunca dijimos',flag:'dijoPerdon',to:'c5_t',if:NF('pactoCulpa')},
 {t:'Quiero volver a casa, contigo.',fx:{lazo:2},mem:'Lo que nunca dijimos',flag:'dijoCasa',to:'c5_t'},
 {t:'(Seguir callada.)',fx:{lazo:-1},flag:'callo2',to:'c5_t'}]},
c5_t:{msgs:[
 ['N','Los mensajes siguen flotando en el aire, esperando a que Joshua recupere la señal.'],
 ['O','Todo eso que escribiste... ¿de verdad quieres que lo lea? Puedo borrarlo antes de que llegue.'],
 ['O','Nadie sabría que lo dijiste.']],
 choices:[
 {t:'Tienes razón. Bórralos.',fx:{lazo:-2},loseMem:'Lo que nunca dijimos',flag:'pactoMensajes',to:'c5_t1'},
 {t:'No. Quiero que los lea.',fx:{lazo:1,val:1},to:'c5_c'}]},
c5_t1:{msgs:[
 ['N','Las palabras se deshacen en el aire como humo. Ya no están.'],
 ['S','☁ Pacto con El Olvido: tus mensajes se borraron.']],next:'c5_c'},
c5_c:{msgs:[
 ['S','✓ Mensaje enviado · pendiente de entrega'],
 ['N','Mientras tanto, el cristal te muestra a Joshua escalando una pared helada, con la nieve en las pestañas.'],
 ['L','¡Está resbalando! ¡Necesita ánimo!']],
 mini:{type:'tap',need:18,ms:8000,text:'¡Anímalo! Toca rápido para darle fuerzas a Joshua',win:'c5_win',lose:'c5_lose'}},
c5_win:{fx:{val:1},msgs:[
 ['N','Joshua alcanza la cima con las manos entumecidas y una sonrisa enorme.']],next:'c5_d'},
c5_lose:{flag:'resbalo',msgs:[
 ['N','Joshua resbala y rueda un buen tramo. Se levanta, se sacude la nieve y sigue.'],
 ['L','Nadie sube así por gusto. Esto lo hace por ti.']],next:'c5_d'},
c5_d:{msgs:[
 ['S','📶 Señal recuperada'],
 ['C','¡Zuly! ¿Me oyes? Llegaron tus mensajes.',NF('pactoMensajes')],
 ['C','¡Zuly! ¿Me oyes? Volvió la señal, pero no llegó nada. Solo silencio.',F('pactoMensajes')],
 ['C','Algo se llevó tus palabras, ¿verdad? No pasa nada. Dímelas cuando puedas.',F('pactoMensajes')],
 ['C','«Gracias por no rendirte nunca». Zuly, yo no podría rendirme aunque quisiera.',FF('dijoGracias')],
 ['C','Tuviste miedo de que me cansara. Nunca, ¿me oyes? Cada día contigo es el que más he querido.',FF('dijoMiedo')],
 ['C','Dices que me extrañas tanto que duele. Yo cargo esa misma herida. Pero es una herida que abraza.',FF('dijoExtrano')],
 ['C','La primera vez no escribiste nada. Está bien. A veces callar también es sostenerse.',FF('callo1')],
 ['C','«Mi lugar seguro». Qué palabras tan grandes para alguien tan simple como yo.',FF('dijoSeguro')],
 ['C','Los silencios... a mí también se me escaparon palabras. Estamos a mano, y a salvo.',FF('dijoPerdon')],
 ['C','Casa. Esa palabra tiene tu nombre desde hace años.',FF('dijoCasa')],
 ['C','Tampoco hace falta decirlo todo. Yo sé muchas cosas de ti sin que las digas.',FF('callo2')],
 ['C','Los dos callamos en la montaña, y aun así el eco nos devolvió algo. Hablaré yo por los dos.',s=>s.flags.callo1&&s.flags.callo2&&!s.flags.pactoMensajes],
 ['C','Gracias por hablarme.',s=>!(s.flags.callo1&&s.flags.callo2)&&!s.flags.pactoMensajes],
 ['N','Una parte de la niebla de la montaña se aparta mientras hablas. Tus palabras la hacen retroceder.',s=>s.mems.includes('Lo que nunca dijimos')]],next:'c5_end'},
c5_end:{gate:5,msgs:[
 ['C','Falta poco. El último tramo es un puente, dicen... de antes del Olvido.'],
 ['L','Mi parte favorita: la parte donde alguien cae.'],
 ['C','Lumi, ni una palabra más.'],
 ['S','✦ Fin del capítulo 5']],next:'i5_a'},

/* ================= CAPÍTULO 6 · El Puente Roto ================= */
c6_a:{chapter:6,scene:'bridge',msgs:[
 ['H','Capítulo 6 · El Puente Roto'],
 ['S','🎯 Objetivo: decidir qué se entrega para reconstruir el puente.'],
 ['P','El Puente Roto',null,'bridge'],
 ['L','Joshua, espera. Hay una lucecita junto a Zuleyka. Una muy pequeña. No puede ser...'],
 ['C','¿Lumi? ¿Qué pasa?'],
 ['L','La conozco. Es mi hermana pequeña. Se perdió cuando El Olvido empezó a crecer, hace años. Creí que ya no existía.'],
 ['T','✨ ✨ ✨ · ✨ ✨',null,'Chispita'],
 ['L','...Chispita. Estás bien. Estás viva.'],
 ['C','Entonces tenemos otra razón para cruzar este puente.'],
 ['N','Joshua llega al borde de un abismo que parece no tener fondo. Del otro lado, a lo lejos, la torre.'],
 ['N','Un puente de piedra y madera cruza la nada... o lo que queda de él. Le falta la mitad.'],
 ['C','Zuly, mira. Ahí está. Tu torre.'],
 ['C','Pero el puente está roto.'],
 ['T','Un puente se levanta con aquello que se da sin pedir nada a cambio.',null,'El puente'],
 ['T','Entrega algo valioso, caballero. Algo que te pese.',null,'El puente'],
 ['O','Dame un recuerdo, princesa. Uno solo, el más pequeño. Y el puente se levantará solo, sin sacrificios ni riesgos.'],
 ['C','Tengo mi espada. Mi capa. Y tú puedes dar algo desde tu lado.'],
 ['C','No quiero decidir solo. ¿Qué entrego?']],
 choices:[
 {t:'Entrega tu espada. No la necesitas para quererme.',fx:{lazo:1,val:1},mem:'Lo que dimos sin pedir nada',flag:'sinEspada',to:'c6_b'},
 {t:'Entrega tu capa. Te la devolveré algún día.',fx:{lazo:1,val:1},mem:'Lo que dimos sin pedir nada',flag:'sinCapa',to:'c6_b'},
 {t:'Yo daré la mitad de la luz de mi cristal.',fx:{lazo:3},mem:'Lo que dimos sin pedir nada',flag:'luzMitad',to:'c6_b'},
 {t:'No entregues nada. Busquemos otro camino.',fx:{val:1},flag:'rodeo',to:'c6_rodeo'},
 {t:'Aceptar el trato del Olvido: darle un recuerdo.',loseMem:'last',flag:'pactoPuente',to:'c6_skip'}]},
c6_skip:{msgs:[
 ['N','El Olvido toma un recuerdo de tu mente. No sabes cuál. Solo sabes que ahora hay un hueco donde antes había calor.'],
 ['S','☁ Pacto con El Olvido: un recuerdo se apagó.'],
 ['T','El puente se levanta solo, sin nadie que lo ofrende.',null,'El puente'],
 ['L','Eso no fue gratis. Nada con El Olvido es gratis.'],
 ['C','Zuly... el puente se arregló solo. ¿Qué hiciste? Da igual. Crucemos antes de que cambie de opinión.']],next:'c6_end'},
c6_rodeo:{msgs:[
 ['C','Otro camino... tienes razón, mejor no apresurarse.'],
 ['N','Joshua busca durante horas un camino que no existe. El día sin sol pasa. Y llega el cansancio.'],
 ['C','Zuly, no hay otro camino. Tenemos que hacer lo que pide el puente.'],
 ['L','Te lo dije. Bueno, no, pero lo pensé.']],
 choices:[
 {t:'Entonces entrega tu espada.',fx:{val:1},mem:'Lo que dimos sin pedir nada',flag:'sinEspada',to:'c6_b'},
 {t:'Entonces entrega tu capa.',fx:{val:1},mem:'Lo que dimos sin pedir nada',flag:'sinCapa',to:'c6_b'},
 {t:'Entonces yo daré la mitad de mi luz.',fx:{lazo:2},mem:'Lo que dimos sin pedir nada',flag:'luzMitad',to:'c6_b'}]},
c6_b:{msgs:[
 ['N','Joshua desenvaina la espada y la deja caer en el abismo. No se oye el golpe: solo una luz que sube.',F('sinEspada')],
 ['N','Joshua se desata la capa roja y la deja flotar en el aire. El viento la vuelve cuerda de luz.',F('sinCapa')],
 ['N','El cristal pierde la mitad de su brillo entre tus manos. Y en el abismo aparece un tablón de luz.',F('luzMitad')],
 ['C','Zuly, ¿qué hiciste? Tu cristal se está apagando...',F('luzMitad')],
 ['C','Lo hiciste por mí. Algún día lo haré yo también.',F('luzMitad')],
 ['T','El puente acepta tu ofrenda.',null,'El puente'],
 ['S','✧ Una estrella se enciende en el cielo',MEM('Lo que dimos sin pedir nada')],
 ['N','Pero en cuanto el puente empieza a reconstruirse, la niebla se levanta del abismo, buscando derrumbarlo todo.'],
 ['O','No pueden cruzar. Nadie cruza lo que ya se olvidó.'],
 ['C','¡Hay que cruzar rápido!']],
 mini:{type:'tap',need:16,ms:7000,text:'¡Toca rápido para sostener el puente mientras Joshua cruza!',win:'c6_win',lose:'c6_lose'}},
c6_win:{fx:{val:1},msgs:[
 ['N','El puente se estabiliza. Joshua cruza corriendo mientras la niebla ruge detrás.'],
 ['C','¡Estoy del otro lado!']],next:'c6_end'},
c6_lose:{flag:'puenteTemblo',msgs:[
 ['N','El puente tiembla y se agrieta. Joshua salta en el último momento y queda colgando del borde.'],
 ['L','¡Lo tengo! ¡Lo tengo! ...No, no lo tengo. ¡Pesa mucho!'],
 ['N','Con un último esfuerzo, Joshua se impulsa y cae sobre la piedra del otro lado, sin aliento.'],
 ['C','Vivo. Cansado. Vivo.']],next:'c6_end'},
c6_end:{gate:6,msgs:[
 ['N','Frente a Joshua, ya sin sendero ni puente, se alza la Torre del Olvido. Es enorme, de piedra gris, sin una sola ventana iluminada.'],
 ['C','Zuly. Estoy aquí.'],
 ['C','Estoy justo aquí.'],
 ['S','✦ Fin del capítulo 6']],next:'i6_a'},

/* ================= CAPÍTULO 7 · La Torre del Olvido ================= */
c7_a:{chapter:7,scene:'final',msgs:[
 ['H','Capítulo 7 · La Torre del Olvido'],
 ['S','🎯 Objetivo: defender tus recuerdos y abrir la puerta de la torre.'],
 ['P','Joshua, frente a la torre',null,'final_fog'],
 ['N','La torre se alza como un recuerdo que se resiste a morir. Y tú estás dentro, a pocos pasos de la puerta.'],
 ['C','Estoy en la puerta. Puedo sentir que estás justo al otro lado.'],
 ['N','La niebla se levanta de las paredes, de los escalones, del aire mismo. Esta vez no se desliza: ruge.'],
 ['O','Han llegado lejos. Demasiado lejos.'],
 ['O','Pero ahora vamos a dejar algo muy claro: lo que se olvida deja de existir.'],
 ['O','Y ustedes ya casi están olvidados.'],
 ['O','Me diste tu dolor de esperar. Me gustó tanto.',F('pactoEspera')],
 ['O','Me diste el tiempo que faltaba. Ahora el río es mío.',F('pactoTiempo')],
 ['O','Me diste tu culpa. Pesa menos que tu miedo.',F('pactoCulpa')],
 ['O','Me diste tus palabras sin decir. Qué dulces.',F('pactoMensajes')],
 ['O','Me diste un recuerdo. ¿Cuál era? No lo recuerdas, ¿verdad?',F('pactoPuente')],
 ['N','Antes de que la niebla te alcance, buscas en tu bolsillo lo que has ido reuniendo.'],
 ['N','La pluma plateada traza tu nombre en el aire: Zuleyka. La niebla retrocede, incómoda con las letras.',F('item_pluma')],
 ['N','La hoja dorada ilumina la habitación con la luz de un bosque entero.',F('item_hoja')],
 ['N','La concha del río susurra el nombre de Joshua, una y otra vez, como un latido.',F('item_concha')],
 ['N','El espejito te devuelve tu cara, sin miedo.',F('item_espejo')],
 ['N','El copo que no se derrite te enfría las manos y te aclara la mente.',F('item_copo')],
 ['N','El hilo de luz se enrolla alrededor de tu anillo como si siempre hubiera pertenecido ahí.',F('item_hilo')],
 ['N','Chispita se coloca sobre tu hombro, lista.'],
 ['S','🎒 Tus objetos debilitan a la niebla.',s=>nItems(s)>0],
 ['C','¡No la escuches, Zuly! ¡Resiste!']],
 mini:{type:'tap',need:s=>Math.max(6,24-2*s.mems.length-nItems(s)+2*pactos(s)+(s.flags.rodeo?4:0)),ms:8000,text:'¡Defiende tus recuerdos! Toca el cristal sin parar',win:'c7_win',lose:'c7_lose'}},
c7_win:{fx:{val:1},msgs:[
 ['N','Tus recuerdos se encienden a tu alrededor, uno por uno, como luciérnagas. La niebla retrocede aullando hasta pegarse a la puerta.'],
 ['L','¡Eso es! ¡Más brillo, más brillo!']],next:'c7_twist'},
c7_lose:{flag:'olvidoFuerte',msgs:[
 ['N','La niebla casi te alcanza. Por un instante, el cristal se queda sin luz.'],
 ['C','¡Zuly, no! ¡No me sueltes!'],
 ['N','Pero un último destello, pequeño, aguanta. Es suficiente.']],next:'c7_twist'},
c7_twist:{msgs:[
 ['N','Entonces entiendes algo. La niebla no viene de afuera. Está hecha de otra cosa.'],
 ['N','Sacas el espejito de bolsillo y lo apuntas hacia la niebla. En él no ves un monstruo: ves palabras. Miles. Frases cortadas a la mitad.',F('item_espejo')],
 ['N','Son frases como «te lo digo mañana», «ya habrá tiempo» o «no quiero preocuparla».',F('item_espejo')],
 ['O','Sí... Soy cada «te lo digo después» que nunca llegó.',NF('item_espejo')],
 ['O','Soy lo que callaron. Cada silencio los hace más míos.'],
 ['C','Zuly... entonces solo hay una forma de vencerla: decir lo que no se dijo.']],
 choices:[
 {t:'Decírselo todo a la niebla, en voz alta.',fx:{val:2},to:'c7_tw1'},
 {t:'Decírselo a Joshua, para que lo escuche él.',fx:{lazo:2},to:'c7_tw2'},
 {t:'Callar. No quiero que nadie lo oiga.',fx:{lazo:-2},flag:'olvidoFuerte',to:'c7_tw3'}]},
c7_tw1:{msgs:[
 ['N','Respiras hondo y, por primera vez, hablas en voz alta ante la niebla. Todo lo que callaste: lo que sentiste, lo que temiste, lo que nunca agradeciste.'],
 ['N','Cada palabra le arranca un pedazo a El Olvido. La niebla se encoge, gruñendo.'],
 ['O','No... no... eso no se hace...']],next:'c7_b'},
c7_tw2:{msgs:[
 ['N','Te acercas al cristal y le dices a Joshua lo que nunca le dijiste. En voz baja, sin adornos.'],
 ['C','Zuly... yo también tenía cosas guardadas. Escucha.'],
 ['C','Gracias. Te necesito. Te admiro. Todo eso, siempre.'],
 ['N','La niebla pierde la mitad de su cuerpo: ya no tiene a qué aferrarse.']],next:'c7_b'},
c7_tw3:{msgs:[
 ['N','Aprietas los labios. No dices nada.'],
 ['O','Eso... eso es lo que me alimenta.'],
 ['N','La niebla crece, espesa, hasta cubrir la ventana.'],
 ['C','Zuly, no la dejes ganar. Habla, aunque sea una palabra.'],
 ['N','Una palabra. Una sola. Y algo, muy pequeño, se mueve dentro de ti.']],next:'c7_b'},
c7_b:{msgs:[
 ['O','Dime, caballero... ¿por qué sigues? ¿Qué ganas con esto?'],
 ['C','...'],
 ['C','Zuly, ¿qué le digo?']],
 choices:[
 {t:'Dile que no vienes a ganar. Vienes a encontrarme.',fx:{lazo:2},to:'c7_c1'},
 {t:'Dile que no tienes miedo: ya cruzaste de todo.',fx:{val:2},to:'c7_c2'},
 {t:'Dile que sin mí no sabrías a dónde ir, ni yo sin ti.',fx:{lazo:1,val:1},to:'c7_c3'}]},
c7_c1:{msgs:[['C','No vengo a ganar nada. Vengo a encontrarla.'],['O','Qué simple...']],next:'c7_home'},
c7_c2:{msgs:[['C','Crucé un bosque, un río, una ciudad de espejos, montañas y un puente roto. Ya no te tengo miedo.'],['O','Eso crees...']],next:'c7_home'},
c7_c3:{msgs:[['C','Sin ella no sé a dónde ir. Y ella sin mí tampoco. Por eso llegamos aquí.'],['O','Dependencia... qué débil.'],['C','No. Se llama amor.']],next:'c7_home'},
c7_home:{msgs:[
 ['N','La niebla se retuerce. Por primera vez, calla.'],
 ['C','Una última pregunta antes de abrir, Zuly.'],
 ['C','Cuando salgamos de aquí... ¿cómo es nuestro hogar?']],
 choices:[
 {t:'Pequeño, cálido, y con música.',fx:{lazo:2},mem:'Nuestro hogar',flag:'hogarMusica',to:'c7_d'},
 {t:'Donde estemos tú y yo, sin importar el lugar.',fx:{lazo:2},mem:'Nuestro hogar',flag:'hogarContigo',to:'c7_d'},
 {t:'Con un jardín lleno de luciérnagas.',fx:{lazo:1,val:1},mem:'Nuestro hogar',flag:'hogarJardin',to:'c7_d'},
 {t:'Aún no lo sé. Quiero descubrirlo contigo.',fx:{lazo:1,val:1},to:'c7_d0'}]},
c7_d0:{msgs:[['C','Entonces lo descubriremos juntos. Eso también es un hogar.']],next:'c7_d'},
c7_d:{msgs:[
 ['S','✧ Una estrella se enciende en el cielo',MEM('Nuestro hogar')],
 ['C','Zuly... la puerta solo se abre desde dentro, con tu nombre verdadero y el de quien te busca.'],
 ['C','Tienes que abrirla tú. Yo estoy aquí, pegado a la madera, esperando.'],
 ['N','Te acercas a la puerta. Está fría. En la madera hay una cerradura con un hueco en forma de anillo.'],
 ['N','Tu anillo de hilo plateado cabe justo.'],
 ['N','Y tienes que decidir cómo abrirla.']],
 choices:[
 {t:'Abrirla yo misma, aunque tenga miedo.',fx:{val:3},to:'c7_e1'},
 {t:'Pedirle a Joshua que me diga mi nombre, y abrir con él.',fx:{lazo:3},to:'c7_e2'},
 {t:'Abrir juntos: yo giro por dentro, él empuja por fuera.',fx:{lazo:2,val:2},to:'c7_e3'}]},
c7_e1:{msgs:[['N','Pones el anillo en la cerradura. Te tiembla la mano. Pero giras.'],
 ['N','Chispita vuela hasta la cerradura y brilla con todas sus fuerzas. Esa luz diminuta termina de girar el anillo.'],
 ['N','Con la pluma plateada escribes tu nombre sobre la madera, y las letras brillan.',F('item_pluma')]],next:'c7_f'},
c7_e2:{msgs:[
 ['C','Zuleyka. Te llamas Zuleyka. Eres la persona más valiente que conozco.'],
 ['N','Su voz, a través de la madera, te abraza. El anillo gira solo.'],
 ['N','Chispita vuela hasta la cerradura y brilla con todas sus fuerzas. La puerta cede un poco más.'],
 ['N','La concha del río repite su voz, y la madera tiembla.',F('item_concha')]],next:'c7_f'},
c7_e3:{msgs:[
 ['C','Contamos hasta tres, ¿sí? Uno... dos...'],
 ['N','Giras. Él empuja. La madera cruje.'],
 ['N','Chispita vuela hasta la cerradura y brilla con todas sus fuerzas. Entre los tres, la puerta cede.'],
 ['N','El hilo de luz une tu mano con la suya, atravesando la puerta.',F('item_hilo')]],next:'c7_f'},
c7_f:{msgs:[],branch:s=>{
  if(s.lazo>=LAZO_OK){
    if(s.val>=VAL_OK)return s.mems.length>=TOTAL?'c7_secret':'c7_true';
    return 'c7_wait';
  }
  return 'c7_bitter';
}},


/* ================= INTERLUDIOS · Cartas desde la torre ================= */
i1_a:{clear:true,scene:'tower',msgs:[
 ['H','Cartas desde la torre · 1'],
 ['P','Tu habitación, de noche',null,'room'],
 ['N','El cristal se apaga. La torre vuelve a quedar en silencio. Pero algo se mueve en la esquina de la habitación.'],
 ['N','Una lucecita diminuta forcejea, atrapada en una telaraña polvorienta.'],
 ['Z','¿Qué haces ahí, pequeña?']],
 choices:[
 {t:'Liberarla con cuidado.',fx:{lazo:1},to:'i1_b'},
 {t:'Dejarla: puede ser un truco del Olvido.',fx:{val:1},to:'i1_c'}]},
i1_b:{msgs:[
 ['N','Con las yemas de los dedos deshaces la telaraña. La lucecita se sacude y flota hasta tu mano. Es una luciérnaga diminuta, más pequeña que una lágrima.'],
 ['T','✨ · · ✨',null,'Chispita'],
 ['N','Parpadea tres veces, como si dijera gracias.']],next:'i1_d'},
i1_c:{msgs:[
 ['N','La observas un momento. La lucecita deja de luchar y te mira. No hay niebla en ella. Solo miedo.'],
 ['Z','Perdona. Tenía que estar segura.'],
 ['N','La liberas. Ella parpadea despacio, sin rencor.']],next:'i1_d'},
i1_d:{item:'pluma',msgs:[
 ['N','Baja volando hasta el borde de la cama y deja caer algo: una pluma plateada, seca, pero todavía suave.'],
 ['T','✨ ✨ · ✨',null,'Chispita'],
 ['S','🎒 Objeto encontrado: Pluma plateada'],
 ['Z','Te llamaré Chispita.'],
 ['N','Chispita da una vuelta de felicidad en el aire. Ya no estás sola en la torre.']],next:'c2_a'},

i2_a:{clear:true,scene:'tower',msgs:[
 ['H','Cartas desde la torre · 2'],
 ['P','Chispita vuelve al amanecer',null,'room'],
 ['N','Esa noche, mientras duermes, Chispita sale por una grieta de la ventana y vuela hacia el horizonte. Vuelve al amanecer, agotada, con algo entre las patitas.'],
 ['N','Una hoja dorada que brilla suavemente, con olor a bosque y a lluvia.'],
 ['T','✨ ✨ ✨ · ✨',null,'Chispita'],
 ['N','Parece decir: «Es de él».'],
 ['Z','Del bosque donde camina Joshua...']],
 choices:[
 {t:'Acariciar la hoja y susurrarle: «Estoy contigo».',fx:{lazo:1},to:'i2_b'},
 {t:'Esconderla bajo la almohada para que la niebla no la vea.',fx:{val:1},to:'i2_c'}]},
i2_b:{msgs:[['N','La hoja se ilumina un poco más, como si alguien, muy lejos, hubiera oído.']],next:'i2_d'},
i2_c:{msgs:[['N','La guardas bajo la almohada. Es pequeña, pero pesa como una promesa.']],next:'i2_d'},
i2_d:{item:'hoja',msgs:[
 ['S','🎒 Objeto encontrado: Hoja dorada'],
 ['N','Chispita se acurruca junto a ella y se queda dormida.']],next:'c3_a'},

i3_a:{clear:true,scene:'tower',msgs:[
 ['H','Cartas desde la torre · 3'],
 ['P','La concha susurra',null,'room'],
 ['N','Chispita regresa de otro viaje, empapada y orgullosa. Trae una concha blanca del tamaño de una moneda.'],
 ['N','Al acercarla al oído oyes agua que corre... y una voz lejana que repite tu nombre.'],
 ['Z','Es Joshua.']],
 choices:[
 {t:'Responderle bajito a la concha.',fx:{lazo:1},to:'i3_b'},
 {t:'Escuchar en silencio, sin respirar.',fx:{val:1},to:'i3_c'}]},
i3_b:{msgs:[['N','Le dices «aquí estoy». La concha vibra, como una risa pequeñita.']],next:'i3_d'},
i3_c:{msgs:[['N','Cierras los ojos y escuchas su voz, una y otra vez. Cada «Zuleyka» te devuelve una letra de ti.']],next:'i3_d'},
i3_d:{item:'concha',msgs:[
 ['S','🎒 Objeto encontrado: Concha del río'],
 ['N','Chispita parpadea feliz. Afuera, la niebla se aparta un poco.']],next:'c4_a'},

i4_a:{clear:true,scene:'tower',msgs:[
 ['H','Cartas desde la torre · 4'],
 ['P','Un espejito en tu regazo',null,'room'],
 ['N','Esta vez Chispita trae un espejito de bolsillo con el marco agrietado. Lo deja caer sobre tu falda y se esconde detrás de tu hombro, tímida.'],
 ['N','Te miras. Por primera vez desde que despertaste ves tu cara con claridad. No hay niebla en tus ojos.']],
 choices:[
 {t:'Sonreírte a ti misma.',fx:{lazo:1},to:'i4_b'},
 {t:'Prometerte no olvidar quién eres.',fx:{val:1},to:'i4_c'}]},
i4_b:{msgs:[['N','La chica del espejo te devuelve la sonrisa. Chispita revolotea alrededor, contenta.']],next:'i4_d'},
i4_c:{msgs:[['N','Lo dices en voz baja. En el espejo, tus ojos brillan con una fuerza que no recordabas.']],next:'i4_d'},
i4_d:{item:'espejo',msgs:[
 ['S','🎒 Objeto encontrado: Espejo de bolsillo'],
 ['N','Lo guardas junto al anillo. Algo te dice que servirá para ver lo que otros no pueden ver.']],next:'c5_a'},

i5_a:{clear:true,scene:'tower',msgs:[
 ['H','Cartas desde la torre · 5'],
 ['P','Un copo que no se derrite',null,'room'],
 ['N','Un copo de nieve atraviesa la ventana y no se derrite en tu mano. Chispita lo mira con ojos enormes.'],
 ['N','Es un pedacito de las Montañas del Silencio. Dentro de él se oye un eco: todo lo que dijiste y todo lo que no.']],
 choices:[
 {t:'Apretarlo contra el pecho.',fx:{lazo:1},to:'i5_b'},
 {t:'Dejar que el eco se oiga en toda la torre.',fx:{val:1},to:'i5_c'}]},
i5_b:{msgs:[['N','El copo no se derrite. Su frío se vuelve calma.']],next:'i5_d'},
i5_c:{msgs:[['N','El eco llena la habitación: «gracias», «te extraño», «casa». La niebla no se atreve a entrar.']],next:'i5_d'},
i5_d:{item:'copo',msgs:[
 ['S','🎒 Objeto encontrado: Copo que no se derrite'],
 ['N','Chispita se frota contra tu mejilla, como una caricia.']],next:'c6_a'},

i6_a:{clear:true,scene:'tower',msgs:[
 ['H','Cartas desde la torre · 6'],
 ['P','Un hilo de luz en la ventana',null,'room'],
 ['N','El cristal brilla con fuerza esa noche. Chispita está inquieta: sabe que Joshua ya está cerca.'],
 ['N','De la ventana cuelga un hilo de luz, fino como un cabello. Viene desde el puente: es lo que quedó de la ofrenda.'],
 ['Z','Es el puente... se hizo hilo.']],
 choices:[
 {t:'Atar el hilo a tu anillo de hilo plateado.',fx:{lazo:2},to:'i6_b'},
 {t:'Dejarlo colgado de la ventana, como señal.',fx:{val:1},to:'i6_c'}]},
i6_b:{msgs:[['N','El hilo se enlaza con el plateado y brilla un instante. Dos luces, una sola cuerda.']],next:'i6_d'},
i6_c:{msgs:[['N','Afuera, el hilo se mece con el viento. Una señal que Joshua podría ver desde lejos.']],next:'i6_d'},
i6_d:{item:'hilo',msgs:[
 ['S','🎒 Objeto encontrado: Hilo de luz'],
 ['N','Chispita se posa sobre tu hombro. Mañana todo se decide.']],next:'c7_a'},

/* ================= FINALES ================= */
c7_true:{ending:'true',msgs:[
 ['H','Final · Hasta encontrarte'],
 ['P','Se encontraron',null,'together'],
 ['N','La puerta se abre. La niebla, vencida, se desvanece como si nunca hubiera existido.'],
 ['N','Joshua está ahí, con la ropa rota, días de cansancio en la cara y los ojos llenos de lágrimas.'],
 ['C','Zuleyka.'],
 ['C','Hasta encontrarte.'],
 ['C','Prometimos no soltarnos. Y no pienso soltarte.',F('promesaMano')],
 ['C','Prometimos esperarnos siempre. Ya no hace falta esperar más.',F('promesaEspera')],
 ['C','Perdí mi espada, pero conservo la mano con la que la sostenía. Esa es para ti.',F('sinEspada')],
 ['L','Ah, y la capa se quedó en el abismo. Qué desperdicio de buen color.',F('sinCapa')],
 ['C','Tu cristal perdió la mitad de su luz por mí. Te debo media vida.',F('luzMitad')],
 ['N','Corres. O corre él. Ya no importa quién.'],
 ['N','Arriba, las estrellas del reino se encienden una tras otra.'],
 ['L','Y esto, damas y caballeros, se llama final feliz.'],
 ['L','Un momento... esa lucecita pequeña... ¿Chispita?'],
 ['T','✨ ✨ ✨ ✨ ✨',null,'Chispita'],
 ['L','¡HERMANITA!'],
 ['N','Dos lucecitas dan vueltas una alrededor de la otra, felices, mientras la torre entera se llena de luz.'],
 ['N','En el castillo, las lámparas vuelven a arder. El Olvido no tiene nada que tocar donde hay tanto recuerdo.'],
 ['C','Prometí volver siempre a esa luz.'],
 ['C','Esta vez, la luz eres tú.']],
 end:{title:'Final · Hasta encontrarte',text:'Se encontraron. El reino despertó y las estrellas volvieron a su lugar.\n\nAún hay un final secreto: solo aparece si recuperas los siete recuerdos y llegas con el lazo y la valentía muy altos.'}},

c7_secret:{ending:'secret',msgs:[
 ['H','Final secreto · Para siempre'],
 ['P','Para siempre',null,'together'],
 ['N','La puerta se abre. La niebla, vencida, se desvanece como si nunca hubiera existido.'],
 ['N','Joshua está ahí, con la ropa rota, días de cansancio en la cara y los ojos llenos de lágrimas.'],
 ['C','Zuleyka.'],
 ['C','Hasta encontrarte.'],
 ['C','Prometimos no soltarnos. Y no pienso soltarte.',F('promesaMano')],
 ['C','Prometimos esperarnos siempre. Ya no hace falta esperar más.',F('promesaEspera')],
 ['C','Perdí mi espada, pero conservo la mano con la que la sostenía. Esa es para ti.',F('sinEspada')],
 ['L','Ah, y la capa se quedó en el abismo. Qué desperdicio de buen color.',F('sinCapa')],
 ['C','Tu cristal perdió la mitad de su luz por mí. Te debo media vida.',F('luzMitad')],
 ['N','Corres. O corre él. Ya no importa quién.'],
 ['N','Arriba, las siete estrellas del reino se encienden juntas, como nunca antes.'],
 ['S','✧ Siete recuerdos recuperados · Final secreto desbloqueado'],
 ['L','Pensé que no llegarían nunca. Qué bueno que me equivoqué.'],
 ['L','Un momento... esa lucecita pequeña... ¿Chispita?'],
 ['T','✨ ✨ ✨ ✨ ✨',null,'Chispita'],
 ['L','¡HERMANITA!'],
 ['N','Dos lucecitas dan vueltas una alrededor de la otra, felices, mientras la torre entera se llena de luz.'],
 ['C','Zuly... antes de que termine esto, hay algo que quiero que leas.'],
 ['K','']],
 carta:true,
 end:{title:'Final secreto · Para siempre',text:'Recuperaste los siete recuerdos y llegaste con todo el corazón.\n\nGracias por jugar hasta el final.'}},

c7_wait:{ending:'wait',msgs:[
 ['H','Final · La luz en la ventana'],
 ['P','Una luz en la ventana',null,'window'],
 ['N','La cerradura gira, pero la puerta solo se abre un poco. La niebla empuja desde fuera con toda su fuerza.'],
 ['C','¡Aguanta, Zuly! ¡No puedo... no puedo empujar más!'],
 ['L','Esto no se va a abrir hoy.'],
 ['N','Joshua apoya la frente en la madera. A través de ella, escuchas su respiración.'],
 ['C','Escúchame. Hoy no se abrió. Pero ya sé dónde estás. Y la niebla nunca más podrá esconderte.'],
 ['C','Voy a dejar a Lumi contigo, en la ventana. Cada noche, su luz será mi señal.'],
 ['L','O sea que me quedo de lámpara. Qué honor.'],
 ['N','Pasan los días. Tú aguantas. Cada noche, Lumi brilla en la ventana y, a lo lejos, una luz dorada le responde.'],
 ['N','Una noche, sin saber cómo, recuerdas su nombre sin que nadie te lo diga.'],
 ['N','Y esa noche, la puerta se abre sola.'],
 ['L','Un momento... esa lucecita pequeña... ¿Chispita?'],
 ['T','✨ ✨ ✨ ✨ ✨',null,'Chispita'],
 ['L','¡HERMANITA!'],
 ['N','Dos lucecitas dan vueltas una alrededor de la otra, felices, mientras la torre entera se llena de luz.'],
 ['C','Zuleyka.'],
 ['C','Te dije que iba a volver siempre.']],
 end:{title:'Final · La luz en la ventana',text:'No fue rápido, pero fue seguro: la espera también es una forma de amor.\n\nHay otros finales: prueba con más valentía para abrir la puerta de una vez.'}},

c7_bitter:{ending:'bitter',msgs:[
 ['H','Final · Lo que el tiempo no borró'],
 ['P','Empezar de nuevo',null,'together'],
 ['N','La puerta se abre. La niebla se aparta, cansada, y se retira como una marea.'],
 ['N','Joshua está ahí, agotado, con la mirada llena de esperanza y de miedo.'],
 ['C','Hola, Zuleyka.'],
 ['N','Lo miras. Algo en ti lo reconoce. Pero no sabes qué.'],
 ['N','Tu mente aún está llena de niebla. Y su cara es la de alguien que has querido... sin recordar por qué.'],
 ['C','No te preocupes. No tienes que recordarlo todo hoy.'],
 ['C','Me llamo Joshua. Y tengo toda una vida para contarte nuestra historia.'],
 ['L','Y yo, para contar las partes graciosas.'],
 ['L','Un momento... esa lucecita pequeña... ¿Chispita?'],
 ['T','✨ ✨ ✨ ✨ ✨',null,'Chispita'],
 ['L','¡HERMANITA!'],
 ['N','Dos lucecitas dan vueltas una alrededor de la otra, felices, mientras la torre entera se llena de luz.'],
 ['N','Esa noche caminan juntos, sin prisa, de regreso al castillo. Poco a poco, algo vuelve: una risa, un gesto, una canción.'],
 ['N','Hay cosas que la niebla se llevó. Pero otras, las más profundas, sobrevivieron.'],
 ['C','Empecemos de nuevo. Tantas veces como haga falta.']],
 end:{title:'Final · Lo que el tiempo no borró',text:'No lo recordabas todo, pero lo esencial permaneció.\n\nPrueba otro camino si quieres un reencuentro más luminoso: el lazo con Joshua era lo que faltaba.'}}
};
