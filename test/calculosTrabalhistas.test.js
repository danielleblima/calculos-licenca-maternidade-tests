import { calcularLicenca } from '../src/calculosTrabalhistas.js';
import assert from 'node:assert';

describe('Testes de Calculos Trabalhistas', function () {

    it('Quando informar masculino deve retornar 2', function () {
        const semanaDeLicenca = calcularLicenca('masculino');
        assert.equal(semanaDeLicenca, 2);

    });

    it('Quando informar MASCULINO deve retornar 2', function () {
        const semanaDeLicenca = calcularLicenca('MASCULINO');
        assert.equal(semanaDeLicenca, 2);

    });

    it('Quando informar feminino deve retornar 12', function () {
        const semanaDeLicenca = calcularLicenca('feminino');
        assert.equal(semanaDeLicenca, 12);

    });

    it('Quando informar FEMININO deve retornar 12', function () {
        const semanaDeLicenca = calcularLicenca('FEMININO');
        assert.equal(semanaDeLicenca, 12);

    });

    it('Quando informar M deve lançar Erro', function () {
        assert.throws(
            function () { calcularLicenca('M') },
            { 
                name: 'Error',
                message: 'Sexo inválido. Por favor, insira "masculino" ou "feminino".'
            }

        );


    });

    it('Quando informar F deve lançar Erro', function () {
        assert.throws(
            function () { calcularLicenca('F') },
            { 
                name: 'Error',
                message: 'Sexo inválido. Por favor, insira "masculino" ou "feminino".'
            }

        );


    });


});
