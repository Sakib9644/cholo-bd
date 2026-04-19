<?php

/*
|--------------------------------------------------------------------------
| Laravel Application Entry Point
|--------------------------------------------------------------------------
|
| When a request enters our application, this is the file that gets executed
| first. The bootstrap/app.php file is loaded, and if the application is not
| in maintenance mode, the request is sent to the application.
|
*/

define('LARAVEL_START', microtime(true));

// Register the auto loader files
if (file_exists($autoload = __DIR__.'/../vendor/autoload.php')) {
    require $autoload;
}

/*
|--------------------------------------------------------------------------
| Bootstrap Laravel and handle the request
|--------------------------------------------------------------------------
*/

$app = require_once __DIR__.'/../bootstrap/app.php';

$kernel = $app->make(\Illuminate\Contracts\Http\Kernel::class);

$response = $kernel->handle(
    $request = \Illuminate\Http\Request::capture()
);

$response->send();

$kernel->terminate($request, $response);
