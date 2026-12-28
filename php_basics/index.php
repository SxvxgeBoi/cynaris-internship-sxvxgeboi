<?php
$pageTitle = "PHP Fundamentals";
$studentName = "Damian";
$subjects = ["PHP", "JavaScript", "HTML", "CSS"];
$marks = [85, 78, 92, 88];

function calculateAverage($numbers) {
    return array_sum($numbers) / count($numbers);
}

$average = calculateAverage($marks);

$status = $average >= 50 ? "Pass" : "Fail";

$search = isset($_GET["search"])
    ? htmlspecialchars(trim($_GET["search"]), ENT_QUOTES, "UTF-8")
    : "";
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($pageTitle); ?></title>
</head>
<body>

    <h1><?php echo htmlspecialchars($pageTitle); ?></h1>

    <h2>Variables</h2>
    <p>Student: <?php echo htmlspecialchars($studentName); ?></p>

    <h2>Arrays and Loops</h2>

    <ul>
        <?php foreach ($subjects as $index => $subject): ?>
            <li>
                <?php echo htmlspecialchars($subject); ?>:
                <?php echo $marks[$index]; ?> marks
            </li>
        <?php endforeach; ?>
    </ul>

    <h2>Conditionals</h2>
    <p>Average: <?php echo number_format($average, 2); ?></p>
    <p>Status: <?php echo $status; ?></p>

    <h2>GET Superglobal</h2>

    <form method="GET" action="">
        <input type="text" name="search" placeholder="Enter a subject">
        <button type="submit">Search</button>
    </form>

    <?php if ($search !== ""): ?>
        <p>You searched for: <?php echo $search; ?></p>
    <?php endif; ?>

    <p><a href="index.php">Reset</a></p>

    <h2>POST Form Handling</h2>
    <a href="form_handler.php">Open Student Registration Form</a>

    <h2>SESSION Demonstration</h2>
    <a href="session_demo.php">View Session Example</a>

</body>
</html>