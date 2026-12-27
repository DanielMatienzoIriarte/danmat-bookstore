<h1 align="center">Point of Entry<br>-API GATEWAY-</h1>

# Overview

## Introduction

Acts as the single entry point (Perimeter Defense) for all traffic. It manages routing, security, and protocol translation.

Key Responsibilities:

  Perimeter Security: Holds the Public Key to perform stateless, local verification of JWT access tokens issued by the Auth Service.

  Traffic Routing: Proxies client requests to the appropriate downstream services (Express Sales, FastAPI Inventory).

  Cookie/Header Management: Refreshes HttpOnly's token cookies; extracts user identity from validated tokens and injects trusted metadata (headers) before forwarding to downstream services.
...

## Project setup

Port: 3000.