const soap = require('soap');

const url = 'http://www.dneonline.com/calculator.asmx?WSDL';

// Crear cliente SOAP
soap.createClient(url, function(err, client) {
    if (err) {
        return console.error('Error al crear cliente SOAP:', err);
    }

    // Operación de suma
    client.Add({ intA: 5, intB: 3 }, function(err, result) {
        if (err) {
            return console.error('Error en suma:', err);
        }

        console.log('Resultado de la suma:', result.AddResult);
    });

    // Operación de multiplicación
    client.Multiply({ intA: 4, intB: 6 }, function(err, result) {
        if (err) {
            return console.error('Error en multiplicación:', err);
        }

        console.log('Resultado de la multiplicación:', result.MultiplyResult);
    });
});