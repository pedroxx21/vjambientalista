document.addEventListener('DOMContentLoaded', function(){
  const ano = new Date().getFullYear();
  document.querySelectorAll('#ano,#ano2').forEach(el=>el.textContent=ano);
  const cpf=document.getElementById('cpf'),tel=document.getElementById('telefone'),cep=document.getElementById('cep');
  function n(v){return v.replace(/\D/g,'');}
  function mCPF(v){v=n(v).slice(0,11);v=v.replace(/(\d{3})(\d)/,'$1.$2');v=v.replace(/(\d{3})(\d)/,'$1.$2');v=v.replace(/(\d{3})(\d{1,2})$/,'$1-$2');return v;}
  function mTel(v){v=n(v).slice(0,11);if(v.length<=10){v=v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3').replace(/-$/,'');}else{v=v.replace(/(\d{2})(\d{5})(\d{0,4})/,'($1) $2-$3').replace(/-$/,'');}return v;}
  function mCEP(v){v=n(v).slice(0,8);v=v.replace(/(\d{5})(\d{1,3})/,'$1-$2');return v;}
  if(cpf)cpf.addEventListener('input',()=>cpf.value=mCPF(cpf.value));
  if(tel)tel.addEventListener('input',()=>tel.value=mTel(tel.value));
  if(cep)cep.addEventListener('input',()=>cep.value=mCEP(cep.value));
  const form=document.getElementById('form-cadastro');
  if(form){form.addEventListener('submit',e=>{if(!form.checkValidity()){e.preventDefault();form.reportValidity();}else{e.preventDefault();alert('Formulário válido!');}});}
});