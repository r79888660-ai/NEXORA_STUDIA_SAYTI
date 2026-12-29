
<?php

header('Content-Type: application/json; charset=utf-8');

require_once 'config.php';

function response($success, $message) {
    http_response_code($success ? 200 : 400);

    echo json_encode([
        'success' => $success,
        'message' => $message
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    response(false, 'Noto‘g‘ri so‘rov.');
}

$fullname = trim($_POST['fullname'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$service = trim($_POST['service'] ?? '');
$description = trim($_POST['description'] ?? '');
$budget = trim($_POST['budget'] ?? '');
$agreement = $_POST['agreement'] ?? '';

if (
    $fullname === '' ||
    $phone === '' ||
    $service === '' ||
    $description === '' ||
    $budget === '' ||
    $agreement !== 'on'
) {
    response(false, 'Barcha maydonlarni to‘ldiring.');
}

if (
    mb_strlen($fullname) > 100 ||
    mb_strlen($phone) > 30 ||
    mb_strlen($description) > 2000
) {
    response(false, 'Kiritilgan ma’lumot juda uzun.');
}

$allowedServices = [
    'AI Video',
    'Logo va Brending',
    'Web sayt',
    'Online katalog',
    'Grafik dizayn',
    'Social Media dizayn',
    'Full Stack',
    'Python va AI'
];

$allowedBudgets = [
    '500 ming - 1 million',
    '1 - 3 million',
    '3 - 5 million',
    '5 milliondan yuqori'
];

if (
    !in_array($service, $allowedServices, true) ||
    !in_array($budget, $allowedBudgets, true)
) {
    response(false, 'Noto‘g‘ri tanlov.');
}

$message =
    "🚀 YANGI BUYURTMA\n\n" .
    "🏢 Sayt: " . SITE_NAME . "\n" .
    "👤 Ism: " . $fullname . "\n" .
    "📞 Telefon: " . $phone . "\n" .
    "🛠 Xizmat: " . $service . "\n" .
    "💰 Budjet: " . $budget . "\n" .
    "📝 Izoh: " . $description . "\n\n" .
    "📌 Holat: Yangi buyurtma";

$url = 'https://api.telegram.org/bot' . BOT_TOKEN . '/sendMessage';

$payload = [
    'chat_id' => CHAT_ID,
    'text' => $message
];

$options = [
    'http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/json\r\n",
        'content' => json_encode($payload),
        'timeout' => 15,
        'ignore_errors' => true
    ]
];

$context = stream_context_create($options);

$result = @file_get_contents($url, false, $context);

if ($result === false) {
    response(false, 'Telegram serveriga ulanib bo‘lmadi.');
}

$telegramResult = json_decode($result, true);

if (!is_array($telegramResult) || empty($telegramResult['ok'])) {
    response(false, 'Telegram xabarni qabul qilmadi.');
}

response(true, 'Buyurtma Telegramga yuborildi.');

