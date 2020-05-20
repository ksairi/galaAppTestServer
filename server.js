const express = require("express"),
	bodyParser = require("body-parser"),
	{ accessToken } = require("./apiAccessToken");

app = express();

const STATUS_OK = "ok",
	STATUS_ERROR = "err",
	TOKEN = accessToken;
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post("/register", (req, res) => {
	var response = { status: "", message: "", data: {} };
	const parameters = req.body,
		fullName = parameters.fullName,
		userId = parameters.userId,
		password = parameters.password,
		notificationsToken = parameters.notificationsToken;

	console.log(
		"token:" + parameters.authorization,
		"fullName:" + fullName,
		"userId:" + userId,
		"password:",
		password,
		"notificationsToken:",
		notificationsToken
	);

	response = checkApiAccessToken(response, parameters.authorization);
	if (response.status) {
		res.send(response);
		return;
	}

	response = checkPassword(response, password);
	if (!response.status) {
		response.status = STATUS_OK;
		response.data.userData = { name: "Mariano Ksairi" };
		response.data.newMemberData = {};
		response.data.newMemberData.freeEntryData = {};
		response.data.newMemberData.freeEntryData.code = "CodigoPromo 1234";
		response.data.routines = getRoutinesData();
	}
	res.send(response);
});

app.post("/login", (req, res) => {
	var response = { status: "", message: "", data: {} };
	const parameters = req.body,
		userId = parameters.userId,
		password = parameters.password;
	notificationsToken = parameters.notificationsToken;

	console.log(
		"token:" + parameters.authorization,
		"userId:" + userId,
		"password:" + password,
		"notificationsToken:" + notificationsToken
	);

	response = checkApiAccessToken(response, parameters.authorization);
	if (response.status) {
		res.send(response);
		return;
	}

		response.status = STATUS_OK;
		if (userId == "12" && password == "12") {
			response.data.userData = {
				name: "Mariano Ksairi",
				mail: "marianoksairi@gmail.com",
				phoneNumber: "48253453",
				receivePushNotifications: true
			};
		}
		if (userId == "11" && password == "11") {
			response.status = STATUS_OK;
			response.data.userData = {
				name: "Mariano Chahab",
				mail: "marianochahb@gmail.com",
				phoneNumber: "49219188",
				receivePushNotifications: true
			};
		}
		response.data.routines = getRoutinesData();
		response.data.hasResetFirstPassword = true;
	res.send(response);
});

app.post("/resetPassword", (req, res) => {
	var response = { status: "", message: "", data: {} };
	const parameters = req.body,
		userId = parameters.userId,
		password = parameters.password;

	console.log(
		"token:" + parameters.authorization,
		"userId:" + userId,
		"password:",
		password
	);

	response = checkApiAccessToken(response, parameters.authorization);

	if (response.status) {
		res.send(response);
		return;
	}

	response = checkPassword(response, password);
	if (!response.status) {
		response.status = STATUS_OK;
	}
	res.send(response);
});

app.post("/fetchUserData", (req, res) => {
	var response = { status: "", message: "", data: {} };
	const parameters = req.body,
		userId = parameters.userId;

	console.log("function:fetchUserData, userId: " + userId);
	response = checkApiAccessToken(response, parameters.authorization);

	if (response.status) {
		res.send(response);
		return;
	}

	response.status = STATUS_OK;
	response.data.routines = getRoutinesData();
	res.send(response);
});

function checkApiAccessToken(response, token) {
	if (TOKEN != token) {
		response.status = STATUS_ERROR;
		response.message = "Cliente inválido";
	}
	return response;
}

function checkPassword(response, password) {
	if (password.length < 5) {
		response.status = STATUS_ERROR;
		response.message = "La contraseña debe tener al menos 5 caracteres";
	}
	return response;
}

function getRoutinesData() {
	return [{"dateFrom":"20201204000000","dateTo":"20201205000000","description":"Rutina Mariano","ejercicios":[{"descripcion":"Biceps simple con mancuerna","inclinacion":"0","kilos":"10","link":"http:\/\/galagym.com\/routines-videos\/ejercicio.mp4","minutes":0,"name":"Biceps","order":1,"potencia":"0","recuperacion":"5","repetitions":15,"rpm":"0","series":2,"type":0,"velocidad":"0"},{"descripcion":"este es un test de la descripcion del ejecicio. a ver que hace.","inclinacion":"0","kilos":"0","link":"","minutes":20,"name":"Pecho con Barra","order":2,"potencia":"2","recuperacion":"3","repetitions":0,"rpm":"0","series":0,"type":0,"velocidad":"12"}],"generica":0,"isActive":true,"key":0,"link":"http:\/\/galagym.com\/routines-videos\/rutina.mp4","professor":"Peluso, Pablo"},{"dateFrom":"20\/04\/2020","dateTo":"","description":"1- CORE - PRINCIPIANTE","ejercicios":[{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-entradaencalor.mp4","minutes":15,"name":"Entrada en calor CORE","order":1,"potencia":"0","recuperacion":"15","repetitions":0,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-crunchcorto.mp4","minutes":0,"name":"crunch corto","order":2,"potencia":"0","recuperacion":"0,3","repetitions":0,"rpm":"0","series":5,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-elevacionpiernas.mp4","minutes":0,"name":"Elevacion de piernas alternadas","order":3,"potencia":"0","recuperacion":"0,3","repetitions":0,"rpm":"0","series":5,"type":1,"velocidad":"0"}],"generica":1,"isActive":true,"key":0,"link":"https:\/\/galagym.com\/routines-videos\/core-presentacion.mp4","professor":""},{"dateFrom":"21\/04\/2020","dateTo":"","description":"2- CORE - INTERMEDIO","ejercicios":[{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-entradaencalor.mp4","minutes":0,"name":"Entrada en calor CORE","order":1,"potencia":"0","recuperacion":"0,3","repetitions":0,"rpm":"0","series":1,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-planchaisometrica.mp4","minutes":0,"name":"plancha isometrica CORE","order":2,"potencia":"0","recuperacion":"0,3","repetitions":0,"rpm":"0","series":5,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-abdbisagrapext.mp4","minutes":0,"name":"Abdominales bisagra con piernas extendidas","order":3,"potencia":"0","recuperacion":"0,3","repetitions":0,"rpm":"0","series":5,"type":1,"velocidad":"0"}],"generica":1,"isActive":true,"key":1,"link":"https:\/\/galagym.com\/routines-videos\/core-presentacion.mp4","professor":""},{"dateFrom":"21\/04\/2020","dateTo":"","description":"3. CORE -  AVANZADO","ejercicios":[{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-entradaencalor.mp4","minutes":0,"name":"Entrada en calor CORE","order":1,"potencia":"0","recuperacion":"0","repetitions":0,"rpm":"0","series":1,"type":1,"velocidad":"0"},{"descripcion":"Toco puntas de pie con piernas elevadas","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-abdpelev.mp4","minutes":0,"name":"abdominales bisagra con piernas elevadas","order":2,"potencia":"0","recuperacion":"0","repetitions":0,"rpm":"0","series":5,"type":1,"velocidad":"0"},{"descripcion":"Flexiones con rotacion","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-abdoblicuo.mp4","minutes":0,"name":"Abdominales oblicuos CORE AVA","order":3,"potencia":"0","recuperacion":"0,3","repetitions":0,"rpm":"0","series":5,"type":1,"velocidad":"0"}],"generica":1,"isActive":true,"key":2,"link":"https:\/\/galagym.com\/routines-videos\/core-presentacion.mp4","professor":""},{"dateFrom":"20\/04\/2020","dateTo":"","description":"4- HITT -  PRINCIPIANTES","ejercicios":[{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/hitt-principiante.mp4","minutes":0,"name":"Salto estrella","order":2,"potencia":"0","recuperacion":"0","repetitions":9,"rpm":"0","series":9,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/hitt-principiante.mp4","minutes":0,"name":"Skiping cortos","order":3,"potencia":"0","recuperacion":"0","repetitions":9,"rpm":"0","series":9,"type":1,"velocidad":"0"}],"generica":1,"isActive":true,"key":3,"link":"https:\/\/galagym.com\/routines-videos\/hitt-presentacion.mp4","professor":""},{"dateFrom":"21\/04\/2020","dateTo":"","description":"5- HIIT - INTERMEDIO","ejercicios":[{"descripcion":"4 ejercicios","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/hitt-entradaencalor.mp4","minutes":0,"name":"Entrada en calor HIIT","order":1,"potencia":"0","recuperacion":"0","repetitions":20,"rpm":"0","series":1,"type":1,"velocidad":"0"},{"descripcion":"apoyo de manos posicion plancha abrir y cerrar piernas con salto.","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/hitt-intermedio.mp4","minutes":0,"name":"Escalador abro y cierro","order":2,"potencia":"0","recuperacion":"0","repetitions":10,"rpm":"0","series":1,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/hitt-intermedio.mp4","minutes":0,"name":"Sentadilla con salto","order":3,"potencia":"0","recuperacion":"0","repetitions":10,"rpm":"0","series":1,"type":1,"velocidad":"0"}],"generica":1,"isActive":true,"key":4,"link":"https:\/\/galagym.com\/routines-videos\/hitt-presentacion.mp4","professor":""},{"dateFrom":"21\/04\/2020","dateTo":"","description":"6- HITT - AVANZADO","ejercicios":[{"descripcion":"4 ejercicios","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/hitt-entradaencalor.mp4","minutes":0,"name":"Entrada en calor HIIT","order":1,"potencia":"0","recuperacion":"0","repetitions":1,"rpm":"0","series":1,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/hitt-avanzado.mp4","minutes":0,"name":"Burpee","order":2,"potencia":"0","recuperacion":"0","repetitions":8,"rpm":"0","series":1,"type":2,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/hitt-avanzado.mp4","minutes":0,"name":"sentadilla con impulso de brazos","order":3,"potencia":"0","recuperacion":"0","repetitions":8,"rpm":"0","series":1,"type":1,"velocidad":"0"}],"generica":1,"isActive":true,"key":5,"link":"https:\/\/galagym.com\/routines-videos\/hitt-presentacion.mp4","professor":""},{"dateFrom":"21\/04\/2020","dateTo":"","description":"7- TONIF.- PRINCIPIANTES","ejercicios":[{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-entradaencalor.MP4","minutes":0,"name":"Entrada en calor TONIFICACION","order":1,"potencia":"0","recuperacion":"0","repetitions":0,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-sentadillatmp.MP4","minutes":0,"name":"Sentadilla TMP","order":2,"potencia":"0","recuperacion":"0,3","repetitions":15,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-estocadas.MP4","minutes":0,"name":"Estocadas","order":3,"potencia":"0","recuperacion":"0,3","repetitions":10,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-pushuptmp.MP4","minutes":0,"name":"Push Up TMP","order":4,"potencia":"0","recuperacion":"1","repetitions":10,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-tricepbotella.MP4","minutes":0,"name":"Triceps con botella","order":5,"potencia":"0","recuperacion":"1","repetitions":15,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-planchaisointer.MP4","minutes":0,"name":"Plancha isometrica TMi","order":6,"potencia":"0","recuperacion":"0,2","repetitions":0,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-abdoblicuointer.MP4","minutes":0,"name":"Abd oblicuos TMI","order":7,"potencia":"0","recuperacion":"0,3","repetitions":20,"rpm":"0","series":3,"type":1,"velocidad":"0"}],"generica":1,"isActive":true,"key":6,"link":"https:\/\/galagym.com\/routines-videos\/tm-presentacion.MP4","professor":""},{"dateFrom":"21\/04\/2020","dateTo":"","description":"8- TONIF.- INTERMEDIOS","ejercicios":[{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-entradaencalor.MP4","minutes":0,"name":"Entrada en calor TONIFICACION","order":1,"potencia":"0","recuperacion":"0","repetitions":0,"rpm":"0","series":1,"type":1,"velocidad":"0"},{"descripcion":"con brazos adelante","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-sentadillasint.MP4","minutes":0,"name":"Sentadilla con brazos adelante","order":2,"potencia":"0","recuperacion":"1","repetitions":20,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-estocadaalt.MP4","minutes":0,"name":"Estocadas alternadas hacia adelante","order":3,"potencia":"0","recuperacion":"1","repetitions":15,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"",
	"inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-pushupint.MP4",
	"minutes":0,"name":"Push INTERMEDIO","order":4,"potencia":"0","recuperacion":"1",
	"repetitions":10,"rpm":"0","series":3,"type":1,"velocidad":"0"},
	{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-tricepsillainter.MP4","minutes":0,"name":"Triceps con silla TMI","order":5,"potencia":"0","recuperacion":"1","repetitions":15,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-planchaisometrica.mp4","minutes":0,"name":"plancha isometrica CORE","order":6,"potencia":"0","recuperacion":"0,2","repetitions":0,"rpm":"0","series":3,"type":1,"velocidad":"0"},{"descripcion":"Flexiones con rotacion","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/core-abdoblicuo.mp4","minutes":0,"name":"Abdominales oblicuos CORE AVA","order":7,"potencia":"0","recuperacion":"1","repetitions":30,"rpm":"0","series":3,"type":1,"velocidad":"0"}],"generica":1,"isActive":true,"key":7,"link":"https:\/\/galagym.com\/routines-videos\/tm-presentacion.MP4","professor":""},{"dateFrom":"21\/04\/2020","dateTo":"","description":"9- TONIF. - AVANZADO","ejercicios":[{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-entradaencalor.MP4","minutes":0,"name":"Entrada en calor TONIFICACION","order":1,"potencia":"0","recuperacion":"0","repetitions":0,"rpm":"0","series":1,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-sentadillasiavan.MP4","minutes":0,"name":"Sentadilla con salto corto","order":2,"potencia":"0","recuperacion":"0,3","repetitions":15,"rpm":"0","series":4,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-estocadas.MP4","minutes":0,"name":"Estocadas","order":3,"potencia":"0","recuperacion":"30","repetitions":15,"rpm":"0","series":4,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-pushup.MP4","minutes":0,"name":"Push Up","order":4,"potencia":"0","recuperacion":"0,15","repetitions":10,"rpm":"0","series":4,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-tricepsillaav.MP4","minutes":0,"name":"Triceps con silla TMA","order":5,"potencia":"0","recuperacion":"0,3","repetitions":10,"rpm":"0","series":4,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-abdbisagrapflex.MP4","minutes":0,"name":"Abdominales bisagra con piernas flexionadas","order":6,"potencia":"0","recuperacion":"0,3","repetitions":20,"rpm":"0","series":4,"type":1,"velocidad":"0"},{"descripcion":"","inclinacion":"0","kilos":"0","link":"https:\/\/galagym.com\/routines-videos\/tm-planchaspyder.MP4","minutes":0,"name":"Plancha Spynder","order":7,"potencia":"0","recuperacion":"0,3","repetitions":0,"rpm":"0","series":4,"type":1,"velocidad":"0"}],"generica":1,"isActive":true,"key":8,"link":"https:\/\/galagym.com\/routines-videos\/tm-presentacion.MP4","professor":""}]
}

app.listen(process.env.PORT || 3000, () =>
	console.log("Example app listening on port 3000!")
);
