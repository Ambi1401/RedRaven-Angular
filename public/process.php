<?php

$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= 'Access-Control-Allow-Origin: *';
$headers .= 'Access-Control-Allow-Methods: GET, POST';
$headers .= "Access-Control-Allow-Headers: X-Requested-With";

$to = "ambikeshpnd.55630@gmail.com";
$from = $_REQUEST['mail'];
$subject = "Inquiry";
$message = $_REQUEST['message'];
$name = $_REQUEST['name'];
$headers = "From: $from";

$send = mail($to, $subject, $body, $headers);