<?php
session_start();

$errors = [];
$name = "";
$email = "";
$course = "";

function cleanInput($data) {
    return trim($data);
}

function escapeOutput($data) {
    return htmlspecialchars($data, ENT_QUOTES, "UTF-8");
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $name = cleanInput($_POST["name"] ?? "");
    $email = cleanInput($_POST["email"] ?? "");
    $course = cleanInput($_POST["course"] ?? "");

    if ($name === "") {
        $errors[] = "Name is required.";
    }

    if ($email === "") {
        $errors[] = "Email is required.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Please enter a valid email address.";
    }

    if ($course === "") {
        $errors[] = "Please select a course.";
    }

    if (empty($errors)) {
        $_SESSION["student"] = [
            "name" => $name,
            "email" => $email,
            "course" => $course
        ];

        $_SESSION["message"] = "Registration successful!";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Registration</title>
</head>
<body>

    <h1>Student Registration Form</h1>

    <form method="POST" action="form_handler.php">

        <label>Name:</label>
        <input
            type="text"
            name="name"
            value="<?php echo escapeOutput($name); ?>"
        >

        <br><br>

        <label>Email:</label>
        <input
            type="email"
            name="email"
            value="<?php echo escapeOutput($email); ?>"
        >

        <br><br>

        <label>Course:</label>
        <select name="course">
            <option value="">Select Course</option>
            <option value="MCA">MCA</option>
            <option value="BCA">BCA</option>
            <option value="BSc">BSc</option>
        </select>

        <br><br>

        <button type="submit">Register</button>

    </form>

    <?php if (!empty($errors)): ?>
        <h3>Validation Errors</h3>

        <ul>
            <?php foreach ($errors as $error): ?>
                <li><?php echo escapeOutput($error); ?></li>
            <?php endforeach; ?>
        </ul>
    <?php endif; ?>

    <?php if (isset($_SESSION["student"])): ?>

        <h2><?php echo escapeOutput($_SESSION["message"]); ?></h2>

        <p>Name: <?php echo escapeOutput($_SESSION["student"]["name"]); ?></p>

        <p>Email: <?php echo escapeOutput($_SESSION["student"]["email"]); ?></p>

        <p>Course: <?php echo escapeOutput($_SESSION["student"]["course"]); ?></p>

    <?php endif; ?>

    <a href="index.php">Back to Home</a>

</body>
</html>