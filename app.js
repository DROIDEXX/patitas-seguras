'use strict';
(function(){
  const raiz=document.documentElement;
  const botonTema=document.getElementById('tema');
  const temaGuardado=localStorage.getItem('patitas-tema');
  const preferenciaOscura=window.matchMedia('(prefers-color-scheme: dark)').matches;
  let oscuro=temaGuardado ? temaGuardado==='oscuro' : preferenciaOscura;
  function aplicarTema(){
    raiz.dataset.tema=oscuro?'oscuro':'claro';
    if(botonTema){botonTema.textContent=oscuro?'☀️ Modo claro':'🌙 Modo oscuro';botonTema.setAttribute('aria-pressed',String(oscuro));}
  }
  aplicarTema();
  botonTema?.addEventListener('click',()=>{oscuro=!oscuro;localStorage.setItem('patitas-tema',oscuro?'oscuro':'claro');aplicarTema();});
  const filtro=document.getElementById('especie');
  filtro?.addEventListener('change',()=>{
    let visibles=0;
    document.querySelectorAll('.mascota').forEach(tarjeta=>{
      const mostrar=filtro.value==='todos'||tarjeta.dataset.especie===filtro.value;
      tarjeta.hidden=!mostrar;
      if(mostrar)visibles++;
    });
    document.getElementById('resultado').textContent=`${visibles} ${visibles===1?'animal disponible':'animales disponibles'}.`;
  });
  const formulario=document.getElementById('formulario');
  if(!formulario)return;
  const animalURL=new URLSearchParams(location.search).get('mascota');
  if(['Luna','Milo','Max','Nala'].includes(animalURL))document.getElementById('mascota').value=animalURL;
  const campos=['nombre','correo','mascota','mensaje','acepta'];
  function mensajeError(el){
    const valor=el.type==='checkbox'?el.checked:el.value.trim();
    if(!valor)return el.id==='acepta'?'Debes confirmar que comprendes que es una demostración.':'Este campo es obligatorio.';
    if(el.id==='nombre'&&valor.length<3)return 'Escribe un nombre de al menos 3 caracteres.';
    if(el.id==='correo'&&!el.validity.valid)return 'Introduce un correo válido, por ejemplo nombre@correo.com.';
    if(el.id==='mensaje'&&valor.length<10)return 'Escribe al menos 10 caracteres para explicar tu interés.';
    return '';
  }
  function validar(el){
    const error=mensajeError(el);
    el.setAttribute('aria-invalid',String(Boolean(error)));
    document.getElementById('error-'+el.id).textContent=error;
    return !error;
  }
  campos.forEach(id=>{
    const campo=document.getElementById(id);
    campo.addEventListener(id==='acepta'||id==='mascota'?'change':'blur',()=>validar(campo));
    campo.addEventListener('input',()=>{if(campo.getAttribute('aria-invalid')==='true')validar(campo);});
  });
  formulario.addEventListener('submit',evento=>{
    evento.preventDefault();
    const malos=campos.map(id=>document.getElementById(id)).filter(el=>!validar(el));
    const resumen=document.getElementById('resumen-errores');
    const confirmado=document.getElementById('confirmacion');
    confirmado.hidden=true;
    if(malos.length){
      resumen.hidden=false;
      resumen.textContent=`Revisa ${malos.length} ${malos.length===1?'campo señalado':'campos señalados'} antes de continuar. Los mensajes indican cómo corregirlos.`;
      resumen.focus();
      return;
    }
    resumen.hidden=true;
    confirmado.hidden=false;
    confirmado.textContent=`¡Solicitud de demostración completada! Se registró en pantalla tu interés por ${document.getElementById('mascota').value}. No se enviaron ni almacenaron tus datos personales.`;
    confirmado.focus();
    formulario.reset();
    campos.forEach(id=>{const el=document.getElementById(id);el.removeAttribute('aria-invalid');document.getElementById('error-'+id).textContent='';});
  });
})();
