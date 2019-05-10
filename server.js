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

	if (
		(userId == "12" && password == "12") ||
		(userId == "11" && password == "11")
	) {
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
	} else {
		response.status = STATUS_ERROR;
		response.message = "Usuario inválido";
	}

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
	return [
		{
			key: 1,
			description: "Rutina Principiante",
			isActive: false,
			dateFrom: "23/04/2016",
			dateTo: "23/05/2016",
			professor: "Ariel Dominguez",
			ejercicios: [
				{
					name: "Triceps",
					order: 1,
					type: 2,
					series: null,
					repetitions: null,
					minutes: 1,
					descripcion: "Torso firme y codos pegados cuerpo"
				},
				{
					name: "Biceps",
					order: 2,
					type: 1,
					series: 3,
					repetitions: 2,
					minutes: null,
					descripcion:
						"Pies paralelos y ancho de hombros. Codos pegados al cuerpo"
				}
			]
		},
		{
			key: 2,
			description: "Rutina Avanzado",
			isActive: true,
			dateFrom: "23/04/2018",
			dateTo: "23/05/2018",
			professor: "Ariel Fernandez",
			ejercicios: [
				{
					name: "Triceps",
					order: 1,
					type: 1,
					series: 7,
					repetitions: 4,
					minutes: null,
					descripcion: "Torso firme y codos pegados cuerpo"
				},
				{
					name: "Gluteos",
					order: 2,
					type: 2,
					series: null,
					repetitions: null,
					minutes: 3,
					descripcion:
						"Pies paralelos y ancho de hombros. Codos pegados al cuerpo"
				},
				{
					name: "Cinta",
					order: 3,
					type: 2,
					series: null,
					repetitions: null,
					minutes: 20,
					descripcion: "descripcion 5 descripcion 5 descripcion 5 descripcion 5"
				}
			]
		}
	];
}

app.listen(process.env.PORT || 3000, () =>
	console.log("Example app listening on port 3000!")
);
