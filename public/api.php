<?php
header('Content-Type: application/json; charset=utf-8');

$APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzq1YI7XSwl5dF3EjVDPVzsFGAR2IuMzqlthBzOEX1Tg1zAingo27CsSkjLsA2cEKKr/exec';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$ch = curl_init();

if ($method === 'POST') {
    $body = file_get_contents('php://input');
    curl_setopt($ch, CURLOPT_URL, $APPS_SCRIPT_URL);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: text/plain;charset=utf-8']);
} else {
    $qs = $_SERVER['QUERY_STRING'] ?? '';
    $url = $APPS_SCRIPT_URL . ($qs ? '?' . $qs : '');
    curl_setopt($ch, CURLOPT_URL, $url);
}

curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
curl_setopt($ch, CURLOPT_MAXREDIRS, 5);
curl_setopt($ch, CURLOPT_TIMEOUT, 20);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlErr = curl_error($ch);
curl_close($ch);

if ($curlErr) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Error de conexión con Google Sheets: ' . $curlErr]);
    exit;
}

if ($httpCode >= 400 || !$response) {
    http_response_code($httpCode ?: 502);
    echo json_encode(['ok' => false, 'error' => 'Google Sheets devolvió HTTP ' . $httpCode]);
    exit;
}

echo $response;
