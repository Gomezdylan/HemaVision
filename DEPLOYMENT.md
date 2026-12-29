# HemaVision Deployment Guide

## Prerequisites

Before deploying HemaVision, ensure that the hosting environment meets the following requirements.

### Software Requirements

- Docker Engine or Docker Desktop
- Docker Compose v2
- Git
- Python 3 (for JWT secret key generation)

Python, PyTorch, Node.js, React, FastAPI, Nginx, and other application dependencies are managed through Docker and do not require separate installation for running the application.

### Project Requirements

- Access to the HemaVision GitHub repository.
- Access to the trained model checkpoint, located at:
  `HemavisionModel/hemavision_resnet18_v1_best.pth`
- Permissions to create and modify files within the project directory.
- Internet access during the initial Docker build.

### Hardware Requirements

Based on preliminary performance testing, the following hardware configuration is reccomended for small scale deployment.

- 4 CPU cores
- 8 GB RAM
- 20 GB available disk space

A dedicated GPU is not required, as the current model implementation performs inference on the CPU.

For detailed performance measurements, testing methodology, and reccomended hardware specifications, refere to [BENCHMARK.md]

### Network Requirements

- Port 80 available for the Nginx frontend.
- Port 8000 available locally on the hosting machine for backend administration through FastAPI's Swagger interface.
- Appropriate network and firewall configuration to allow authorized users to access the application.
- HTTPS configuration for deployment.

Network configuration may need to be adjusted depending on the hosting infrastructure.

## Environment Configuration

Before starting HemaVision, a secure JWT secret key must be configured for authentication.

1. Generate a secure JWT secret key:

    ```bash
    python -c "import secrets; print(secrets.token_hex(32))"
    ```

2. Create a `.env` file in the project root directory.

3. Add the generated secret:

    ```env
    JWT_SECRET_KEY=your_generated_secret
    ```

If the key is not included, Docker Compose will provide an error and prevent the application from starting.

## Starting the Production Environment

Once the environment configuration is complete, verify that the trained model checkpoint is located in the `HemavisionModel` directory.

Build and start the production containers using:

```bash
docker compose -f docker-compose.prod.yaml up -d --build
```

Verify that both containers are running:

```bash
docker compose -f docker-compose.prod.yaml ps
```

Once the containers are running, HemaVision can be accessed locally on the hosting machine at:

```
http://localhost
```

Access from other devices will depend on the hosting machine's network and firewall configuration.

## Administrator Setup

Once the production containers are running, execute the `create_admin` script to create the initial administrator account.

```bash
docker compose -f docker-compose.prod.yaml exec app python -m backend.scripts.create_admin
```

This command requires access to the hosting environment and its Docker containers.

The script will prompt you to enter an email address and password, and then confirm the password. Once successfully completed, the administrator account will be stored in the database.

## Account Creation

Only an administrator account has access to the `/createUser` API endpoint. Currently, there is no frontend account management page. Instead, administrators can create accounts using FastAPI's Swagger interface.

Swagger is accessible locally on the hosting machine at:

```
http://localhost:8000/docs
```

### Administrator Authentication

1. Locate the `POST /auth` login endpoint in Swagger.

2. Click **Try it out** and enter the same credentials used in the administrator setup script.

3. Click **Execute**.

4. After successfully logging in, scroll down to the response body and copy the `access_token` value.

    Example response:

    ```json
    {
        "message": "Login successful",
        "access_token": "<generated_access_token>",
        "token_type": "bearer"
    }
    ```

    Copy only the access token value, without quotation marks.

5. Scroll back to the top of Swagger and click **Authorize**.

6. Paste the token into the **Value** box and click **Authorize**.

Access tokens expire after 30 minutes. If a token expires, repeat the authentication process to obtain a new one.

### Creating a New User

1. Locate the `POST /createUser` endpoint and click **Try it out**.

2. Enter the desired email address, password, and role.

    Example request:

    ```json
    {
        "email": "researcher@example.com",
        "password": "<secure_password>",
        "role": "pathologist"
    }
    ```

3. Click **Execute**.

Upon successful execution, the new user account will be stored in the users table of the database. The user can then log in to HemaVision using their assigned credentials.

### Available User Roles

**admin**

- Can create new user accounts.
- Can perform predictions and access their own prediction history and reviewer feedback.

**developer**

- Can perform predictions and access their own prediction history and reviewer feedback.

**pathologist**

- Can perform predictions and access their own prediction history and reviewer feedback.

All users, including administrators, are restricted to their own prediction records.

## Current Limitations

### Account Management

- The web application does not currently provide an interface for changing account passwords or email addresses.
- User accounts must be created by an administrator through FastAPI's Swagger interface.
- Additional account management functionality is planned for next semester.

### Authentication and Session Management

- A dedicated logout button has not yet been implemented.
- Authentication tokens are stored in memory. Refreshing or closing the webpage clears the token, requiring the user to log in again.
- Authentication tokens expire after 30 minutes, requiring users to reauthenticate.

### User Roles and Permissions

- The pathologist and developer roles currently have identical permissions.

### Deployment and Performance

- HTTPS must be configured within the hosting environment.
- Large-scale concurrent usage has not been evaluated.







## Benchmark Testing results
Name                                      NumberOfCores NumberOfLogicalProcessors
----                                      ------------- -------------------------
Intel(R) Core(TM) i7-1065G7 CPU @ 1.30GHz             4                         8


PS C:\Users\laine\HemaVision> Get-CimInstance Win32_ComputerSystem |
>> Select-Object @{Name="RAM_GB";Expression={
>>     [math]::Round($_.TotalPhysicalMemory / 1GB, 2)
>> }}

RAM_GB
------
 11.79
