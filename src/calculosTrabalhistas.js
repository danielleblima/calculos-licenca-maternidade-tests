/* Desafio de Lógica e Programação: 
Crie um programa que me ajude a saber quantas semanas de licença devo conceder aos meus funcionários 
quando seu filho nasce. O sistema precisa ser capaz de lidar com funcionários homens e mulheres.

Entrada:
Sexo

Processamento:
Se for homem, conceder 2 semanas de licença
Se for mulher, conceder 12 semanas de licença

Saída:
Quantidade de semanas de licença a ser concedida

*/

export function calcularLicenca(sexo) {
    if (sexo.toLowerCase() === 'masculino') {
        return 2;
    }
    else if (sexo.toLowerCase() === 'feminino') {
        return 12;
    } else {
        throw new Error('Sexo inválido. Por favor, insira "masculino" ou "feminino".');
    }
}