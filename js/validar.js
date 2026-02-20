const formulario = document.querySelector('#cpf');
console.log(formulario);
const cpfExr = /(?:\d{3}[.-\s]?)(?:\d{3}[.-\s]?)(?:\d{3}[.-\s]?)(?:\d{2})/g;

class validarCPF {
  constructor(element) {
    this.element = element;
  }
  limparCPF(cpf) {
    return cpf.replace(/\D/g, '');
  }
  construir(cpf) {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/g, '$1.$2.$3.$4');
  }
  formatar(cpf) {
    const cpfLimpo = this.limparCPF(cpf);

    return this.construir(cpfLimpo);
  }
  validarNumero(cpf) {
    const cpfExr = cpf.match(
      /(?:\d{3}[.-\s]?)(?:\d{3}[.-\s]?)(?:\d{3}[.-\s]?)(?:\d{2})/g,
    );
    return cpfExr && cpfExr[0] === cpf;
  }
  validarInChange(cpfElement) {
    if (this.validarNumero(cpfElement.value)) {
      cpfElement.value = this.formatar(cpfElement.value);
    } else {
      cpfElement.value = 'Coloque um valor válido';
    }
    console.log(this.validarNumero(cpfElement.value));
  }
  adicionarEventoFormulario() {
    this.element.addEventListener('change', () => {
      this.validarInChange(this.element);
    });
  }
  iniciar() {
    this.adicionarEventoFormulario();
    return this;
  }
}
const cpf = new validarCPF(formulario);
cpf.iniciar();
