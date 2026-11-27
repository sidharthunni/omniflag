FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    jq \
    && rm -rf /var/lib/apt/lists/*

# Copy project files
COPY . /app

# Install Python requirements if any
RUN pip install --no-cache-dir requests fastapi uvicorn pydantic

EXPOSE 8080

CMD ["python3", "web/server.py"]
