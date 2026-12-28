<?php
session_start();

if (!isset($_SESSION["visits"])) {
    $_SESSION["visits"] = 0;
}

$_SESSION["visits"]++;

if (isset($_GET["reset"])) {
    session_unset();
    session_destroy();

    header("Location: session_demo.php");
    exit;
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP Sessions</title>
</head>
<body>

    <h1>PHP Session Demonstration</h1>

    <p>
        You have visited this page
        <?php echo $_SESSION["visits"]; ?>
        times during this session.
    </p>

    <a href="session_demo.php">Refresh Page</a>

    <br><br>

    <a href="session_demo.php?reset=1">Destroy Session</a>

    <br><br>

    <a href="index.php">Back to Home</a>

</body>
</html>