<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title><?php page_title(); ?></title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,300..900;1,300..900&display=swap" rel="stylesheet">
        <script src="https://code.jquery.com/jquery-3.7.1.js"></script>
        <script src="https://code.jquery.com/ui/1.14.1/jquery-ui.js"></script>
        <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/kenjiefx/plunc/dist/plunc.0.8.6.min.js"></script>
        <script type="text/javascript">
            $(document).ready(function () {
                $("main [draggable]").draggable();
            });
        </script>
        <script type="text/javascript"> const blockAutoSubmit=e=>e.preventDefault(); </script>
        <?php template_assets(); ?>
    </head>
    <body>
        <?php template_content(); ?>
    </body>
</html>