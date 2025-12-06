const corpoTabela = document.getElementById('corpo-tabela-registros');
const formulario = document.querySelector('form');

function formatarData(data) {
    if (!data) return 'Pendente';
    return data.split('-').reverse().join('/');
}

function adicionarRegistro(event) {
    event.preventDefault();

    const destinatario = document.getElementById('destinatario').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const endereco = document.getElementById('endereco').value.trim();
    const tipo = document.getElementById('tipo').value;
    const dataEntrega = document.getElementById('data-entrega').value;
    const horario = document.getElementById('horario').value;
    const obs = document.getElementById('obs').value.trim();

    if (!destinatario || !telefone || !endereco || !dataEntrega || tipo === 'Pendente' || horario === 'Pendente') {
        alert('Por favor, preencha Destinatário, Telefone, Endereço, Data, e selecione o Tipo e Horário.');
        return false;
    }

    const novoId = (corpoTabela.children.length + 1).toString().padStart(3, '0');

    const dataFormatada = formatarData(dataEntrega);

    const status = 'Pendente';
    const responsavel = 'A Definir';

    const novaLinha = corpoTabela.insertRow(); 

    const dadosRegistro = [
        novoId,
        destinatario,
        telefone,
        endereco,
        tipo,
        dataFormatada,
        horario,
        status,
        responsavel,
        obs || 'N/A'
    ];

    dadosRegistro.forEach((dado, index) => {
        const novaCelula = novaLinha.insertCell(index);
        novaCelula.textContent = dado;
    });

    formulario.reset();
    alert(`Registro ${novoId} de ${destinatario} adicionado com sucesso!`);

    return false; 
}

formulario.addEventListener('submit', adicionarRegistro);

document.querySelector('input[type="reset"]').addEventListener('click', function() {
});