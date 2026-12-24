<h1 align="center">Point of Sales APP <br>-RESTful API-</h1>

# Overview

## Introduction

...

## Requirements

1. <a href="https://nodejs.org/en/download/">Node Js</a>
2. <a href="https://expressjs.com/en/starter/installing.html">Express JS </a>
3. <a href="https://www.getpostman.com/">Postman</a>
4. Web Server (ex. localhost)


<a href="https://expressjs.com/">![express](https://expressjs.com/images/express-facebook-share.png)</a>

### Express.js
## REDIS SETUP

1. Inside the redis.conf file, find the supervised directive. This directive allows you to declare an init system to manage Redis as a service, providing you with more control over all its operations:
   
   ```supervised systemd```

2. By default, Redis is only accessible from localhost. However, if you installed and configured Redis, you might have updated the configuration file to allow connections from anywhere.

   ```bind 0.0.0.0```

   Add or uncomment the aclfile directive:

   ```aclfile /etc/redis/users.acl```

3. To check that this change is working, run the following netstat command:

   ```$ sudo netstat -lnp | grep redis```

4. Create the SALESMAN User via redis-cli
   To create a custom user for a specific application follow the steps:
   
   Create the users.acl file if not existing:

   ```
   sudo touch /etc/redis/users.acl
   sudo chown redis:redis /etc/redis/users.acl
   sudo chmod 640 /etc/redis/users.acl
   ```
   
   use the ACL SETUSER command while on redis-cli
   
   ```
   $ redis-cli
   ACL SETUSER salesman on >salesman ~dm:* +@all -@dangerous
   ```
   
   Make Users Persistent

   ```
   ACL SAVE
   ```
