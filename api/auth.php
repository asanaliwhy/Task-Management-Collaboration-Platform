<?php
require_once 'config.php';

$data = json_decode(file_get_contents("php://input"));
$action = $_GET['action'] ?? '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if ($action === 'register') {
        if (!isset($data->username) || !isset($data->password) || !isset($data->email)) {
            http_response_code(400);
            echo json_encode(["message" => "Incomplete data"]);
            exit;
        }

        $stmt = $pdo->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
        $stmt->execute([$data->username, $data->email]);
        if ($stmt->fetch()) {
            http_response_code(409);
            echo json_encode(["message" => "User already exists"]);
            exit;
        }

        $password_hash = password_hash($data->password, PASSWORD_BCRYPT);
        $stmt = $pdo->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");

        if ($stmt->execute([$data->username, $data->email, $password_hash])) {
            http_response_code(201);
            echo json_encode(["message" => "User registered"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to register user"]);
        }
    } elseif ($action === 'login') {
        if (!isset($data->email) || !isset($data->password)) {
            http_response_code(400);
            echo json_encode(["message" => "Incomplete data"]);
            exit;
        }

        $stmt = $pdo->prepare("SELECT id, username, password, avatar FROM users WHERE email = ?");
        $stmt->execute([$data->email]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user && password_verify($data->password, $user['password'])) {
            $token = generateJWT($user['id'], $user['username']);
            echo json_encode([
                "message" => "Login successful",
                "token" => $token,
                "user" => [
                    "id" => $user['id'],
                    "username" => $user['username'],
                    "avatar" => $user['avatar']
                ]
            ]);
        } else {
            http_response_code(401);
            echo json_encode(["message" => "Invalid credentials"]);
        }
    }
}
?>