<h1 align="center">Point of Entry<br>-API GATEWAY-</h1>

# Overview

## Introduction

Acts as the single entry point (Perimeter Defense) for all traffic. It manages routing, security, and protocol translation.

Key Responsibilities:

  Perimeter Security: Holds the Public Key to perform stateless, local verification of JWT access tokens issued by the Auth Service.

  Traffic Routing: Proxies client requests to the appropriate downstream services (Express Sales, FastAPI Inventory).

  Cookie/Header Management: Acts as the terminus for HttpOnly refresh token cookies; extracts user identity from validated tokens and injects trusted metadata (headers) before forwarding to downstream services.
...
## API Gateway

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.


## Project setup

Port: 3000.

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.
