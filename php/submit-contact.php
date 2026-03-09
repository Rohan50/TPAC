<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Configuration
$to_email = "contact@phoneappcompany.com"; // Change this to your email
$data_file = '../data/inquiries.json';

// Get form data
$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['name']) || !isset($data['email']) || !isset($data['message'])) {
    echo json_encode(['success' => false, 'message' => 'Missing required fields']);
    exit;
}

// Sanitize inputs
$name = htmlspecialchars($data['name']);
$email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
$company = htmlspecialchars($data['company'] ?? '');
$industry = htmlspecialchars($data['industry'] ?? '');
$budget = htmlspecialchars($data['budget'] ?? '');
$timeline = htmlspecialchars($data['timeline'] ?? '');
$message = htmlspecialchars($data['message']);

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Invalid email address']);
    exit;
}

// Create inquiry object
$inquiry = [
    'id' => uniqid(),
    'name' => $name,
    'email' => $email,
    'company' => $company,
    'industry' => $industry,
    'budget' => $budget,
    'timeline' => $timeline,
    'message' => $message,
    'timestamp' => date('Y-m-d H:i:s'),
    'status' => 'new'
];

// Save to JSON file
$inquiries = [];
if (file_exists($data_file)) {
    $inquiries = json_decode(file_get_contents($data_file), true);
}
$inquiries[] = $inquiry;
file_put_contents($data_file, json_encode($inquiries, JSON_PRETTY_PRINT));

// Send email
$subject = "New Enterprise Inquiry from $company";
$email_body = "
New enterprise project inquiry:

Name: $name
Email: $email
Company: $company
Industry: $industry
Budget: $budget
Timeline: $timeline

Message:
$message

Submitted: " . date('Y-m-d H:i:s') . "
";

$headers = "From: noreply@phoneappcompany.com\r\n";
$headers .= "Reply-To: $email\r\n";

mail($to_email, $subject, $email_body, $headers);

echo json_encode(['success' => true, 'message' => 'Thank you! We will contact you within 24 hours.']);
?>
