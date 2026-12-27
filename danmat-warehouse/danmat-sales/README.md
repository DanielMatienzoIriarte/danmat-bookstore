<h1 align="center">Point of Sales APP <br>-RESTful API-</h1>

# Overview

## Introduction

...

## Requirements

1. <a href="https://nodejs.org/en/download/">Node Js</a>
2. <a href="https://expressjs.com/en/starter/installing.html">Express JS </a>
3. <a href="https://www.getpostman.com/">Postman</a>
4. Web Server (ex. localhost)

## REDIS SETUP

1. Inside the redis.conf file, find the supervised directive. This directive allows you to declare an init system to manage Redis as a service, providing more control over its operations, update it if necessary.

2. Update the configuration file to allow connections from anywhere by adding or uncommenting the aclfile directive within redis.conf.

3. Create the SALESMAN User via redis-cli.